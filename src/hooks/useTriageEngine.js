import { useEffect, useState, useCallback } from 'react';
import { calculateTriageScore, getCareLevelInfo, matchFacilities } from '../utils/triageLogic.js';
import { FACILITIES } from '../data/scenarios.js';

/**
 * Custom hook for triage engine
 * Takes patient and call state and returns real-time triage assessment
 */
export function useTriageEngine(patient, callState) {
  const [triageScore, setTriageScore] = useState(0);
  const [triageLevel, setTriageLevel] = useState(5);
  const [careLevelInfo, setCareLevelInfo] = useState(null);
  const [recommendedFacilities, setRecommendedFacilities] = useState([]);
  const [reasoning, setReasoning] = useState('');

  // Update triage assessment when patient or call state changes
  useEffect(() => {
    if (!patient || !callState) {
      return;
    }

    // Extract patient data
    const patientData = {
      age: patient.age || patient.patientAge || 0,
      medicalHistory: patient.medicalHistory || [],
    };

    // Extract symptoms and vitals from call state
    const symptoms = callState.symptoms || [];
    const vitals = callState.vitals || {
      heartRate: 80,
      bloodPressure: '120/80',
      temperature: 98.6,
      respiratoryRate: 16,
      oxygenSaturation: 98,
    };

    // Calculate triage score
    const result = calculateTriageScore(patientData, symptoms, vitals);

    setTriageScore(result.score);
    setTriageLevel(result.level);
    setReasoning(result.reasoning);

    // Get care level info
    const levelInfo = getCareLevelInfo(result.level);
    setCareLevelInfo(levelInfo);

    // Match facilities based on triage level and location
    const patientLocation = callState.patientLocation || {
      lat: 49.2827,
      lng: -123.1207,
    };

    const facilities = matchFacilities(result.level, patientLocation, FACILITIES);
    setRecommendedFacilities(facilities);
  }, [patient, callState]);

  return {
    triageScore,
    triageLevel,
    careLevelInfo,
    recommendedFacilities,
    reasoning,
  };
}
