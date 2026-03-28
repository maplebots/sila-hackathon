import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { CALL_SCENARIOS, FACILITIES } from '../src/data/scenarios.js';
import { calculateTriageScore, matchFacilities } from '../src/utils/triageLogic.js';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
});

// Middleware
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// In-memory call state storage
const callStates = {};
let isSimulationRunning = false;
const simulationTimers = new Map();

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Get all current call states
app.get('/api/calls', (req, res) => {
  res.json({
    calls: callStates,
    isRunning: isSimulationRunning,
    timestamp: new Date().toISOString(),
  });
});

// Get facilities with live capacity
app.get('/api/facilities', (req, res) => {
  const facilitiesWithCapacity = FACILITIES.map((facility) => ({
    ...facility,
    currentCapacity: Math.round(facility.capacity * 100),
    availableBeds: Math.floor((1 - facility.capacity) * 10),
  }));

  res.json({
    facilities: facilitiesWithCapacity,
    timestamp: new Date().toISOString(),
  });
});

// Start demo simulation
app.post('/api/demo/start', (req, res) => {
  if (isSimulationRunning) {
    return res.status(400).json({ error: 'Simulation already running' });
  }

  isSimulationRunning = true;

  // Initialize call states
  CALL_SCENARIOS.forEach((scenario) => {
    callStates[scenario.id] = {
      id: scenario.id,
      patientId: scenario.patientId,
      patientName: scenario.name,
      patientAge: scenario.age,
      patientLocation: scenario.location,
      status: 'ringing',
      phase: 'ringing',
      transcript: [],
      currentTriageScore: 0,
      expectedTriageScore: scenario.expectedScore,
      expectedTriageLevel: scenario.expectedTriageLevel,
      startTime: Date.now(),
      duration: 0,
      verificationChecks: {
        identity: false,
        healthCard: false,
        symptoms: false,
        history: false,
        triage: false,
      },
      symptoms: scenario.initialSymptoms,
      vitals: scenario.vitals,
      medicalHistory: scenario.medicalHistory,
      recommendedFacilities: [],
    };
  });

  // Start simulating calls with staggered timing
  CALL_SCENARIOS.forEach((scenario, index) => {
    setTimeout(() => {
      simulateCall(scenario);
    }, index * 2000);
  });

  res.json({
    message: 'Simulation started',
    callsCount: CALL_SCENARIOS.length,
    timestamp: new Date().toISOString(),
  });
});

/**
 * Simulate a single call with realistic conversation flow
 */
function simulateCall(scenario) {
  const callId = scenario.id;
  let transcriptIndex = 0;

  // Define call phases with timings
  const phases = [
    { name: 'ringing', duration: 2000 },
    { name: 'connected', duration: 3000, startTranscript: 0 },
    { name: 'verifying', duration: 8000, startTranscript: 2 },
    { name: 'assessing', duration: 15000, startTranscript: 6 },
    { name: 'triaging', duration: 5000, startTranscript: 12 },
    { name: 'complete', duration: 0 },
  ];

  let phaseIndex = 0;

  const processPhase = () => {
    if (phaseIndex >= phases.length) {
      return;
    }

    const phase = phases[phaseIndex];
    callStates[callId].phase = phase.name;

    if (phase.name === 'ringing') {
      callStates[callId].status = 'ringing';
      io.emit('call-update', {
        callId,
        status: 'ringing',
        phase: 'ringing',
      });
    } else if (phase.name === 'connected') {
      callStates[callId].status = 'in_progress';
      io.emit('call-update', {
        callId,
        status: 'in_progress',
        phase: 'connected',
      });
    } else if (phase.name === 'complete') {
      callStates[callId].status = 'completed';
      callStates[callId].duration = (Date.now() - callStates[callId].startTime) / 1000;

      // Calculate final triage score
      const triageResult = calculateTriageScore(
        {
          age: scenario.age,
          medicalHistory: scenario.medicalHistory,
        },
        scenario.initialSymptoms,
        scenario.vitals
      );

      callStates[callId].currentTriageScore = triageResult.score;
      callStates[callId].triageLevel = triageResult.level;
      callStates[callId].triageReasoning = triageResult.reasoning;

      // Get recommended facilities
      callStates[callId].recommendedFacilities = matchFacilities(
        triageResult.level,
        scenario.location,
        FACILITIES
      );

      // Mark verification as complete
      callStates[callId].verificationChecks = {
        identity: true,
        healthCard: true,
        symptoms: true,
        history: true,
        triage: true,
      };

      // Emit triage completion
      io.emit('triage-complete', {
        callId,
        score: triageResult.score,
        level: triageResult.level,
        reasoning: triageResult.reasoning,
        facilities: callStates[callId].recommendedFacilities,
        verificationChecks: callStates[callId].verificationChecks,
      });

      io.emit('call-update', {
        callId,
        status: 'completed',
        phase: 'complete',
        duration: callStates[callId].duration,
      });

      return;
    }

    // Emit transcript updates during active phases
    if (phase.startTranscript !== undefined && phase.duration > 0) {
      const linesPerPhase = Math.ceil(phase.duration / 3500);
      let lineIndex = phase.startTranscript;

      const emitTranscriptLine = () => {
        if (
          lineIndex < phase.startTranscript + linesPerPhase &&
          lineIndex < scenario.transcript.length
        ) {
          const line = scenario.transcript[lineIndex];
          callStates[callId].transcript.push(line);

          // Update verification checks based on position in transcript
          if (lineIndex >= 2) callStates[callId].verificationChecks.identity = true;
          if (lineIndex >= 4) callStates[callId].verificationChecks.healthCard = true;
          if (lineIndex >= 6) callStates[callId].verificationChecks.symptoms = true;
          if (lineIndex >= 8) callStates[callId].verificationChecks.history = true;
          if (lineIndex >= 11) callStates[callId].verificationChecks.triage = true;

          // Emit transcript update
          io.emit('transcript-update', {
            callId,
            transcript: [...callStates[callId].transcript],
            phase: callStates[callId].phase,
          });

          lineIndex++;
          setTimeout(emitTranscriptLine, 3500 + Math.random() * 1500);
        }
      };

      emitTranscriptLine();
    }

    // Update triage score during assessing and triaging phases
    if (phase.name === 'assessing' || phase.name === 'triaging') {
      const triageResult = calculateTriageScore(
        {
          age: scenario.age,
          medicalHistory: scenario.medicalHistory,
        },
        scenario.initialSymptoms,
        scenario.vitals
      );

      let startTime = Date.now();
      const updateTriageScore = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / phase.duration, 1);
        callStates[callId].currentTriageScore = Math.round(triageResult.score * progress);

        io.emit('call-update', {
          callId,
          currentTriageScore: callStates[callId].currentTriageScore,
          phase: callStates[callId].phase,
        });

        if (progress < 1) {
          setTimeout(updateTriageScore, 500);
        }
      };

      setTimeout(updateTriageScore, 1000);
    }

    // Schedule next phase
    phaseIndex++;
    if (phaseIndex < phases.length) {
      const timer = setTimeout(processPhase, phase.duration);
      simulationTimers.set(`${callId}-phase-${phaseIndex}`, timer);
    }
  };

  // Start processing phases
  processPhase();
}

// Socket.IO event handlers
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Handle start-demo event
  socket.on('start-demo', () => {
    if (!isSimulationRunning) {
      isSimulationRunning = true;

      // Initialize call states
      CALL_SCENARIOS.forEach((scenario) => {
        callStates[scenario.id] = {
          id: scenario.id,
          patientId: scenario.patientId,
          patientName: scenario.name,
          patientAge: scenario.age,
          patientLocation: scenario.location,
          status: 'ringing',
          phase: 'ringing',
          transcript: [],
          currentTriageScore: 0,
          startTime: Date.now(),
          duration: 0,
          verificationChecks: {
            identity: false,
            healthCard: false,
            symptoms: false,
            history: false,
            triage: false,
          },
          symptoms: scenario.initialSymptoms,
          vitals: scenario.vitals,
          medicalHistory: scenario.medicalHistory,
          recommendedFacilities: [],
        };
      });

      // Start simulating calls
      CALL_SCENARIOS.forEach((scenario, index) => {
        setTimeout(() => {
          simulateCall(scenario);
        }, index * 2000);
      });

      io.emit('demo-started', {
        message: 'Simulation started',
        callsCount: CALL_SCENARIOS.length,
      });
    }
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`BC Health Triage Server running on port ${PORT}`);
  console.log(`Socket.IO listening on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...');
  httpServer.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});
