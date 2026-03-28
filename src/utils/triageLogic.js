import { TRIAGE_LEVELS } from '../data/scenarios.js';

/**
 * Calculate triage score based on patient information
 * @param {Object} patient - Patient data
 * @param {Array} symptoms - Patient symptoms
 * @param {Object} vitals - Patient vital signs
 * @returns {Object} { score: 0-100, level: 1-5, reasoning: string }
 */
export function calculateTriageScore(patient, symptoms, vitals) {
  let score = 0;
  const reasons = [];

  // Start with base score
  let baseScore = 20;

  // Vital signs assessment
  const { heartRate, bloodPressure, temperature, respiratoryRate, oxygenSaturation } = vitals;

  // Heart rate assessment
  if (heartRate > 120 || heartRate < 40) {
    score += 20;
    reasons.push('Abnormal heart rate');
  } else if (heartRate > 100 || heartRate < 60) {
    score += 10;
    reasons.push('Elevated heart rate');
  }

  // Blood pressure assessment
  const [systolic] = bloodPressure.split('/').map(Number);
  if (systolic > 180 || systolic < 80) {
    score += 15;
    reasons.push('Abnormal blood pressure');
  } else if (systolic > 160 || systolic < 90) {
    score += 8;
    reasons.push('Elevated blood pressure');
  }

  // Temperature assessment
  if (temperature > 103 || temperature < 95) {
    score += 12;
    reasons.push('Critical temperature');
  } else if (temperature > 101 || temperature < 96) {
    score += 6;
    reasons.push('Abnormal temperature');
  }

  // Respiratory rate assessment
  if (respiratoryRate > 30 || respiratoryRate < 10) {
    score += 18;
    reasons.push('Critical respiratory rate');
  } else if (respiratoryRate > 24 || respiratoryRate < 12) {
    score += 10;
    reasons.push('Abnormal respiratory rate');
  }

  // Oxygen saturation assessment
  if (oxygenSaturation < 90) {
    score += 25;
    reasons.push('Critical oxygen saturation');
  } else if (oxygenSaturation < 94) {
    score += 15;
    reasons.push('Low oxygen saturation');
  }

  // Symptom assessment
  const criticalSymptoms = ['chest pain', 'severe chest pain', 'difficulty breathing', 'shortness of breath', 'unconscious', 'unresponsive', 'severe bleeding'];
  const seriousSymptoms = ['confusion', 'confusion', 'severe headache', 'vision changes', 'severe abdominal pain', 'inability to speak', 'stroke symptoms'];
  const moderateSymptoms = ['moderate pain', 'abdominal pain', 'high fever', 'persistent vomiting', 'significant swelling', 'dizziness'];

  symptoms.forEach((symptom) => {
    const lowerSymptom = symptom.toLowerCase();
    if (criticalSymptoms.some((s) => lowerSymptom.includes(s))) {
      score += 20;
      reasons.push(`Critical symptom: ${symptom}`);
    } else if (seriousSymptoms.some((s) => lowerSymptom.includes(s))) {
      score += 15;
      reasons.push(`Serious symptom: ${symptom}`);
    } else if (moderateSymptoms.some((s) => lowerSymptom.includes(s))) {
      score += 8;
      reasons.push(`Moderate symptom: ${symptom}`);
    } else {
      score += 3;
    }
  });

  // Medical history assessment
  if (patient.medicalHistory) {
    const riskFactors = ['heart disease', 'hypertension', 'diabetes', 'stroke', 'asthma', 'copd'];
    patient.medicalHistory.forEach((condition) => {
      if (riskFactors.some((factor) => condition.toLowerCase().includes(factor))) {
        score += 5;
        reasons.push(`Risk factor: ${condition}`);
      }
    });
  }

  // Age assessment
  if (patient.age > 65) {
    score += 5;
    reasons.push('Advanced age');
  }

  // Cap score at 100
  score = Math.min(Math.max(score, 0), 100);

  // Determine triage level
  let level;
  if (score >= 90) {
    level = 1; // Resuscitation
  } else if (score >= 70) {
    level = 2; // Emergent
  } else if (score >= 50) {
    level = 3; // Urgent
  } else if (score >= 25) {
    level = 4; // Less Urgent
  } else {
    level = 5; // Non-Urgent
  }

  return {
    score,
    level,
    reasoning: reasons.join('; '),
  };
}

/**
 * Get care level information
 * @param {number} level - Triage level (1-5)
 * @returns {Object} { name, color, description, icon }
 */
export function getCareLevelInfo(level) {
  const levelData = TRIAGE_LEVELS[level] || TRIAGE_LEVELS[5];

  const descriptions = {
    1: 'Life-threatening condition. Immediate resuscitation and emergency intervention required.',
    2: 'Serious condition. Emergency care required within minutes.',
    3: 'Needs urgent care. Should be evaluated and treated within an hour.',
    4: 'Less urgent condition. Can wait for care but should be seen today.',
    5: 'Minor concern. Can be managed by primary care provider or self-care.',
  };

  return {
    name: levelData.name,
    color: levelData.color,
    icon: levelData.icon,
    description: descriptions[level],
    responseTime: ['Immediate', '< 15 min', '< 1 hour', '< 4 hours', '< 24 hours'][level - 1],
  };
}

/**
 * Match and prioritize facilities based on triage level and location
 * @param {number} triageLevel - Triage level (1-5)
 * @param {Object} patientLocation - Patient location {lat, lng}
 * @param {Array} facilities - Available facilities
 * @returns {Array} Sorted facilities
 */
export function matchFacilities(triageLevel, patientLocation, facilities) {
  if (!facilities || facilities.length === 0) {
    return [];
  }

  // Calculate distance for each facility
  const facilitiesWithDistance = facilities.map((facility) => {
    const distance = calculateDistance(patientLocation, facility.location);
    return { ...facility, distance };
  });

  // Filter and sort based on triage level
  let filtered = facilitiesWithDistance;

  if (triageLevel === 1 || triageLevel === 2) {
    // Emergent: Need ED with trauma/resuscitation capability
    filtered = facilitiesWithDistance.filter(
      (f) => f.type === 'Emergency Department' && f.specialties.includes('Emergency')
    );
    // Sort by capacity (less full), then by distance
    filtered.sort((a, b) => {
      const capacityDiff = a.capacity - b.capacity;
      if (Math.abs(capacityDiff) > 0.1) return capacityDiff;
      return a.distance - b.distance;
    });
  } else if (triageLevel === 3) {
    // Urgent: Can use ED or urgent care
    // Sort by distance and capacity
    filtered.sort((a, b) => {
      // Prefer ED for urgent cases
      const aIsED = a.type === 'Emergency Department' ? 0 : 1;
      const bIsED = b.type === 'Emergency Department' ? 0 : 1;
      if (aIsED !== bIsED) return aIsED - bIsED;

      const capacityDiff = a.capacity - b.capacity;
      if (Math.abs(capacityDiff) > 0.1) return capacityDiff;
      return a.distance - b.distance;
    });
  } else {
    // Less urgent or non-urgent: Urgent care preferred
    filtered.sort((a, b) => {
      // Prefer urgent care for non-emergency
      const aIsUrgent = a.type === 'Urgent Care' ? 0 : 1;
      const bIsUrgent = b.type === 'Urgent Care' ? 0 : 1;
      if (aIsUrgent !== bIsUrgent) return aIsUrgent - bIsUrgent;

      return a.distance - b.distance;
    });
  }

  return filtered.slice(0, 3);
}

/**
 * Calculate distance between two coordinates using Haversine formula
 * @param {Object} loc1 - {lat, lng}
 * @param {Object} loc2 - {lat, lng}
 * @returns {number} Distance in kilometers
 */
function calculateDistance(loc1, loc2) {
  const R = 6371; // Earth's radius in km
  const dLat = ((loc2.lat - loc1.lat) * Math.PI) / 180;
  const dLng = ((loc2.lng - loc1.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((loc1.lat * Math.PI) / 180) *
      Math.cos((loc2.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
