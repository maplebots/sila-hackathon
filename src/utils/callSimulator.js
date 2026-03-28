import { CALL_SCENARIOS, FACILITIES } from '../data/scenarios.js';
import { calculateTriageScore, getCareLevelInfo, matchFacilities } from './triageLogic.js';

/**
 * Client-side call simulator for fallback when server is unavailable
 */
export class CallSimulator {
  constructor() {
    this.calls = {};
    this.timers = new Map();
    this.eventHandlers = {
      onTranscriptUpdate: null,
      onTriageUpdate: null,
      onCallComplete: null,
      onFacilityUpdate: null,
    };
  }

  /**
   * Register event handlers
   */
  on(event, handler) {
    if (event === 'transcript-update' || event === 'transcriptUpdate') {
      this.eventHandlers.onTranscriptUpdate = handler;
    } else if (event === 'triage-update' || event === 'triageUpdate') {
      this.eventHandlers.onTriageUpdate = handler;
    } else if (event === 'call-complete' || event === 'callComplete') {
      this.eventHandlers.onCallComplete = handler;
    } else if (event === 'facility-update' || event === 'facilityUpdate') {
      this.eventHandlers.onFacilityUpdate = handler;
    }
  }

  /**
   * Start all 6 simulated calls with staggered timing
   */
  startAllCalls() {
    CALL_SCENARIOS.forEach((scenario, index) => {
      // Stagger call starts by 2 seconds each
      setTimeout(() => {
        this.startCall(scenario);
      }, index * 2000);
    });
  }

  /**
   * Start a single call simulation
   */
  startCall(scenario) {
    const callId = scenario.id;

    // Initialize call state
    this.calls[callId] = {
      id: callId,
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

    // Simulate call phases
    let transcriptIndex = 0;
    let phase = 0;

    const phases = [
      { name: 'ringing', duration: 2000 },
      { name: 'connected', duration: 3000, startTranscript: 0 },
      { name: 'verifying', duration: 8000, startTranscript: 2 },
      { name: 'assessing', duration: 15000, startTranscript: 6 },
      { name: 'triaging', duration: 5000, startTranscript: 12 },
      { name: 'complete', duration: 0 },
    ];

    let currentTime = 0;

    const runPhase = () => {
      if (phase >= phases.length) return;

      const currentPhase = phases[phase];
      this.calls[callId].phase = currentPhase.name;

      if (currentPhase.name === 'ringing') {
        this.calls[callId].status = 'ringing';
      } else if (currentPhase.name === 'connected') {
        this.calls[callId].status = 'in_progress';
      } else if (currentPhase.name === 'complete') {
        this.calls[callId].status = 'completed';
        this.calls[callId].duration = (Date.now() - this.calls[callId].startTime) / 1000;

        // Calculate final triage score
        const triageResult = calculateTriageScore(
          {
            age: scenario.age,
            medicalHistory: scenario.medicalHistory,
          },
          scenario.initialSymptoms,
          scenario.vitals
        );

        this.calls[callId].currentTriageScore = triageResult.score;
        this.calls[callId].triageLevel = triageResult.level;
        this.calls[callId].triageReasoning = triageResult.reasoning;

        // Get recommended facilities
        this.calls[callId].recommendedFacilities = matchFacilities(
          triageResult.level,
          scenario.location,
          FACILITIES
        );

        // Emit completion event
        if (this.eventHandlers.onCallComplete) {
          this.eventHandlers.onCallComplete({
            callId,
            ...this.calls[callId],
          });
        }

        return;
      }

      // Emit transcript updates during call
      if (currentPhase.startTranscript !== undefined) {
        const transcriptStart = currentPhase.startTranscript;
        const transcriptEnd = Math.min(
          transcriptStart + Math.ceil(currentPhase.duration / 3500),
          scenario.transcript.length
        );

        let lineIndex = transcriptStart;
        const emitTranscriptLine = () => {
          if (lineIndex < transcriptEnd && lineIndex < scenario.transcript.length) {
            const line = scenario.transcript[lineIndex];
            this.calls[callId].transcript.push(line);

            // Update verification checks based on transcript content
            if (lineIndex >= 2 && !this.calls[callId].verificationChecks.identity) {
              this.calls[callId].verificationChecks.identity = true;
            }
            if (lineIndex >= 4 && !this.calls[callId].verificationChecks.healthCard) {
              this.calls[callId].verificationChecks.healthCard = true;
            }
            if (lineIndex >= 6 && !this.calls[callId].verificationChecks.symptoms) {
              this.calls[callId].verificationChecks.symptoms = true;
            }
            if (lineIndex >= 8 && !this.calls[callId].verificationChecks.history) {
              this.calls[callId].verificationChecks.history = true;
            }

            // Emit transcript update
            if (this.eventHandlers.onTranscriptUpdate) {
              this.eventHandlers.onTranscriptUpdate({
                callId,
                transcript: [...this.calls[callId].transcript],
                phase: this.calls[callId].phase,
              });
            }

            lineIndex++;
            setTimeout(emitTranscriptLine, 3500 + Math.random() * 1500);
          }
        };

        emitTranscriptLine();
      }

      // Update triage score during assessing and triaging phases
      if (currentPhase.name === 'assessing' || currentPhase.name === 'triaging') {
        const triageResult = calculateTriageScore(
          {
            age: scenario.age,
            medicalHistory: scenario.medicalHistory,
          },
          scenario.initialSymptoms,
          scenario.vitals
        );

        const updateTriageScore = () => {
          const progress = (Date.now() - (currentTime + currentPhase.duration)) / currentPhase.duration;
          if (progress < 1) {
            this.calls[callId].currentTriageScore = Math.round(triageResult.score * progress);

            if (this.eventHandlers.onTriageUpdate) {
              this.eventHandlers.onTriageUpdate({
                callId,
                score: this.calls[callId].currentTriageScore,
                phase: this.calls[callId].phase,
              });
            }

            setTimeout(updateTriageScore, 500);
          }
        };

        setTimeout(updateTriageScore, 1000);
      }

      // Move to next phase
      phase++;
      currentTime += currentPhase.duration;
      const nextPhase = phases[phase];

      if (nextPhase) {
        setTimeout(runPhase, currentPhase.duration);
      }
    };

    // Start the call simulation
    runPhase();
  }

  /**
   * Get current state of a specific call
   */
  getCallState(callId) {
    return this.calls[callId] || null;
  }

  /**
   * Get all call states
   */
  getAllCalls() {
    return { ...this.calls };
  }

  /**
   * Stop a specific call
   */
  stopCall(callId) {
    if (this.timers.has(callId)) {
      clearTimeout(this.timers.get(callId));
      this.timers.delete(callId);
    }

    if (this.calls[callId]) {
      this.calls[callId].status = 'ended';
    }
  }

  /**
   * Stop all calls
   */
  stopAllCalls() {
    this.timers.forEach((timer) => clearTimeout(timer));
    this.timers.clear();

    Object.keys(this.calls).forEach((callId) => {
      this.calls[callId].status = 'ended';
    });
  }

  /**
   * Reset simulator
   */
  reset() {
    this.stopAllCalls();
    this.calls = {};
  }
}

// Singleton instance
export const callSimulator = new CallSimulator();
