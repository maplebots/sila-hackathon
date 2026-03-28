import { useEffect, useRef, useState, useCallback } from 'react';
import io from 'socket.io-client';
import { CallSimulator } from '../utils/callSimulator.js';

/**
 * Custom hook for managing call simulation
 * Connects to Socket.IO server and falls back to client-side simulator
 */
export function useCallSimulation() {
  const [calls, setCalls] = useState({});
  const [activeCallId, setActiveCallId] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const socketRef = useRef(null);
  const simulatorRef = useRef(null);
  const isConnectedRef = useRef(false);

  // Initialize socket connection and fallback simulator
  useEffect(() => {
    // Try to connect to Socket.IO server
    const connectSocket = () => {
      try {
        socketRef.current = io('http://localhost:3001', {
          reconnection: true,
          reconnectionDelay: 1000,
          reconnectionDelayMax: 5000,
          reconnectionAttempts: 5,
        });

        socketRef.current.on('connect', () => {
          isConnectedRef.current = true;
          console.log('Connected to server');
        });

        socketRef.current.on('disconnect', () => {
          isConnectedRef.current = false;
          console.log('Disconnected from server');
        });

        socketRef.current.on('call-update', (data) => {
          setCalls((prevCalls) => ({
            ...prevCalls,
            [data.callId]: {
              ...prevCalls[data.callId],
              ...data,
            },
          }));
        });

        socketRef.current.on('transcript-update', (data) => {
          setCalls((prevCalls) => ({
            ...prevCalls,
            [data.callId]: {
              ...prevCalls[data.callId],
              transcript: data.transcript,
              phase: data.phase,
            },
          }));
        });

        socketRef.current.on('triage-complete', (data) => {
          setCalls((prevCalls) => ({
            ...prevCalls,
            [data.callId]: {
              ...prevCalls[data.callId],
              status: 'completed',
              currentTriageScore: data.score,
              triageLevel: data.level,
              triageReasoning: data.reasoning,
              recommendedFacilities: data.facilities,
              verificationChecks: data.verificationChecks,
            },
          }));
        });

        socketRef.current.on('facility-update', (data) => {
          setCalls((prevCalls) => ({
            ...prevCalls,
            [data.callId]: {
              ...prevCalls[data.callId],
              recommendedFacilities: data.facilities,
            },
          }));
        });

        socketRef.current.on('reroute-notification', (data) => {
          console.log('Reroute notification:', data);
        });
      } catch (error) {
        console.log('Socket connection failed, using client-side simulator');
        isConnectedRef.current = false;
      }
    };

    connectSocket();

    // Initialize client-side simulator as fallback
    simulatorRef.current = new CallSimulator();

    simulatorRef.current.on('transcriptUpdate', (data) => {
      setCalls((prevCalls) => ({
        ...prevCalls,
        [data.callId]: {
          ...prevCalls[data.callId],
          transcript: data.transcript,
          phase: data.phase,
        },
      }));
    });

    simulatorRef.current.on('triageUpdate', (data) => {
      setCalls((prevCalls) => ({
        ...prevCalls,
        [data.callId]: {
          ...prevCalls[data.callId],
          currentTriageScore: data.score,
          phase: data.phase,
        },
      }));
    });

    simulatorRef.current.on('callComplete', (data) => {
      setCalls((prevCalls) => ({
        ...prevCalls,
        [data.callId]: data,
      }));
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
      if (simulatorRef.current) {
        simulatorRef.current.stopAllCalls();
      }
    };
  }, []);

  // Start demo function
  const startDemo = useCallback(() => {
    if (isConnectedRef.current && socketRef.current) {
      // Use server-side simulation
      socketRef.current.emit('start-demo');
    } else {
      // Use client-side simulator
      if (simulatorRef.current) {
        simulatorRef.current.startAllCalls();
      }
    }

    setIsRunning(true);

    // Initialize call states
    setCalls(
      {
        'call-001': {
          id: 'call-001',
          status: 'ringing',
          transcript: [],
          currentTriageScore: 0,
          phase: 'ringing',
          duration: 0,
          verificationChecks: {
            identity: false,
            healthCard: false,
            symptoms: false,
            history: false,
            triage: false,
          },
        },
        'call-002': {
          id: 'call-002',
          status: 'ringing',
          transcript: [],
          currentTriageScore: 0,
          phase: 'ringing',
          duration: 0,
          verificationChecks: {
            identity: false,
            healthCard: false,
            symptoms: false,
            history: false,
            triage: false,
          },
        },
        'call-003': {
          id: 'call-003',
          status: 'ringing',
          transcript: [],
          currentTriageScore: 0,
          phase: 'ringing',
          duration: 0,
          verificationChecks: {
            identity: false,
            healthCard: false,
            symptoms: false,
            history: false,
            triage: false,
          },
        },
        'call-004': {
          id: 'call-004',
          status: 'ringing',
          transcript: [],
          currentTriageScore: 0,
          phase: 'ringing',
          duration: 0,
          verificationChecks: {
            identity: false,
            healthCard: false,
            symptoms: false,
            history: false,
            triage: false,
          },
        },
        'call-005': {
          id: 'call-005',
          status: 'ringing',
          transcript: [],
          currentTriageScore: 0,
          phase: 'ringing',
          duration: 0,
          verificationChecks: {
            identity: false,
            healthCard: false,
            symptoms: false,
            history: false,
            triage: false,
          },
        },
        'call-006': {
          id: 'call-006',
          status: 'ringing',
          transcript: [],
          currentTriageScore: 0,
          phase: 'ringing',
          duration: 0,
          verificationChecks: {
            identity: false,
            healthCard: false,
            symptoms: false,
            history: false,
            triage: false,
          },
        },
      }
    );
  }, []);

  return {
    calls,
    activeCallId,
    setActiveCallId,
    startDemo,
    isRunning,
    isConnected: isConnectedRef.current,
  };
}
