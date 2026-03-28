export const patients = [
  {
    // HIGH RISK → ER
    id: 'PAT-000001',
    firstName: 'Margaret',
    lastName: 'Johnson',
    dateOfBirth: '1975-03-15',
    age: 51,
    sex: 'Female',
    postalCode: 'V8V 3A1',
    bloodType: 'O+',
    healthCardNumber: '9453 449 847',
    insuranceNumber: '9453 449 847',
    primaryLanguage: 'English',
    emergencyContact: {
      name: 'Robert Johnson',
      relationship: 'Spouse',
      phone: '250-475-2341'
    },
    conditions: [
      { name: 'Hypertension', code: 'I10', status: 'active', onsetDate: '2010-05-20' },
      { name: 'Hyperlipidemia', code: 'E78.5', status: 'active', onsetDate: '2012-11-03' },
      { name: 'Type 2 Diabetes', code: 'E11', status: 'active', onsetDate: '2015-08-12' },
      { name: 'Coronary Artery Disease', code: 'I25.10', status: 'active', onsetDate: '2018-02-14' }
    ],
    medications: [
      { name: 'Metoprolol', dosage: '50mg', frequency: 'twice daily', active: true },
      { name: 'Lisinopril', dosage: '10mg', frequency: 'daily', active: true },
      { name: 'Atorvastatin', dosage: '80mg', frequency: 'daily at bedtime', active: true },
      { name: 'Aspirin', dosage: '81mg', frequency: 'daily', active: true },
      { name: 'Metformin', dosage: '1000mg', frequency: 'twice daily', active: true }
    ],
    recentEncounters: [
      {
        date: '2026-03-20',
        type: 'office visit',
        facility: 'Downtown Family Clinic',
        complaint: 'routine checkup',
        diagnosis: 'stable CAD'
      },
      {
        date: '2026-02-15',
        type: 'lab work',
        facility: 'Victoria Laboratory Services',
        complaint: 'annual physical',
        diagnosis: 'normal lipid panel'
      }
    ],
    vitals: {
      heartRate: 92,
      systolicBP: 156,
      diastolicBP: 95,
      temperature: 37.1,
      respiratoryRate: 24,
      o2Saturation: 94,
      painScale: 8
    },
    labResults: [
      {
        testName: 'Troponin I',
        value: 0.04,
        unit: 'ng/mL',
        referenceRange: '<0.04',
        abnormalFlag: 'H',
        date: '2026-03-27'
      },
      {
        testName: 'BNP',
        value: 450,
        unit: 'pg/mL',
        referenceRange: '<100',
        abnormalFlag: 'H',
        date: '2026-03-27'
      },
      {
        testName: 'Hemoglobin A1c',
        value: 7.8,
        unit: '%',
        referenceRange: '<5.7',
        abnormalFlag: 'H',
        date: '2026-03-15'
      }
    ],
    allergies: ['Penicillin (rash)', 'NSAIDs (GI upset)'],
    scenario: {
      triageLevel: 1,
      recommendedCareLevel: 'Emergency Department',
      chiefComplaint: 'Acute chest pain with shortness of breath',
      symptoms: [
        'Substernal chest pain radiating to left arm',
        'Dyspnea at rest',
        'Diaphoresis',
        'Nausea',
        'Palpitations'
      ],
      riskFactors: [
        'History of CAD',
        'Multiple cardiac risk factors',
        'Elevated troponin',
        'Elevated BNP',
        'Hypertension poorly controlled'
      ],
      urgencyScore: 95
    }
  },
  {
    // ER OVERRIDE - Patient chooses ER despite urgent care recommendation
    id: 'PAT-000016',
    firstName: 'Jose',
    lastName: 'Ramirez',
    dateOfBirth: '1999-07-22',
    age: 27,
    sex: 'Male',
    postalCode: 'V8R 2E1',
    bloodType: 'A-',
    healthCardNumber: '9453 449 863',
    insuranceNumber: '9453 449 863',
    primaryLanguage: 'Spanish',
    emergencyContact: {
      name: 'Maria Ramirez',
      relationship: 'Mother',
      phone: '250-385-6702'
    },
    conditions: [],
    medications: [],
    recentEncounters: [
      {
        date: '2026-03-15',
        type: 'sports injury',
        facility: 'Victoria General Hospital',
        complaint: 'ankle sprain from soccer',
        diagnosis: 'Grade 2 ankle sprain'
      }
    ],
    vitals: {
      heartRate: 88,
      systolicBP: 118,
      diastolicBP: 76,
      temperature: 36.8,
      respiratoryRate: 16,
      o2Saturation: 99,
      painScale: 7
    },
    labResults: [],
    allergies: [],
    scenario: {
      triageLevel: 3,
      recommendedCareLevel: 'Urgent Primary Care Centre',
      chiefComplaint: 'Ankle injury from soccer, insists on ER evaluation',
      symptoms: [
        'Severe ankle pain',
        'Swelling and bruising',
        'Difficulty bearing weight',
        'Concerns about fracture'
      ],
      riskFactors: [
        'Possible fracture',
        'Patient anxiety about severity',
        'Limited weight-bearing capability'
      ],
      urgencyScore: 65
    }
  },
  {
    // URGENT CARE
    id: 'PAT-000011',
    firstName: 'Tiffany',
    lastName: 'Liu',
    dateOfBirth: '1964-01-30',
    age: 62,
    sex: 'Female',
    postalCode: 'V8Z 1T2',
    bloodType: 'B+',
    healthCardNumber: '9453 449 854',
    insuranceNumber: '9453 449 854',
    primaryLanguage: 'Cantonese',
    emergencyContact: {
      name: 'David Liu',
      relationship: 'Son',
      phone: '250-220-4156'
    },
    conditions: [
      { name: 'Gastroesophageal Reflux Disease', code: 'K21', status: 'active', onsetDate: '2015-03-10' },
      { name: 'Osteoarthritis', code: 'M19', status: 'active', onsetDate: '2018-06-22' }
    ],
    medications: [
      { name: 'Pantoprazole', dosage: '40mg', frequency: 'daily', active: true },
      { name: 'Ibuprofen', dosage: '400mg', frequency: 'as needed', active: true }
    ],
    recentEncounters: [
      {
        date: '2026-03-10',
        type: 'office visit',
        facility: 'Westshore Family Clinic',
        complaint: 'abdominal pain',
        diagnosis: 'GERD exacerbation'
      }
    ],
    vitals: {
      heartRate: 78,
      systolicBP: 142,
      diastolicBP: 88,
      temperature: 37.3,
      respiratoryRate: 18,
      o2Saturation: 97,
      painScale: 6
    },
    labResults: [
      {
        testName: 'Amylase',
        value: 95,
        unit: 'U/L',
        referenceRange: '30-110',
        abnormalFlag: null,
        date: '2026-03-27'
      },
      {
        testName: 'Lipase',
        value: 55,
        unit: 'U/L',
        referenceRange: '13-60',
        abnormalFlag: 'H',
        date: '2026-03-27'
      }
    ],
    allergies: ['Codeine (nausea)'],
    scenario: {
      triageLevel: 3,
      recommendedCareLevel: 'Urgent Primary Care Centre',
      chiefComplaint: 'Persistent abdominal pain for 3 days',
      symptoms: [
        'Moderate epigastric and right upper quadrant pain',
        'Nausea without vomiting',
        'Loss of appetite',
        'Mild back pain'
      ],
      riskFactors: [
        'Age over 60',
        'Elevated lipase suggesting possible pancreatitis or biliary issue',
        'Persistent pain despite antacid use'
      ],
      urgencyScore: 72
    }
  },
  {
    // FAMILY DOCTOR
    id: 'PAT-000009',
    firstName: 'Peter',
    lastName: 'Callahan',
    dateOfBirth: '1982-09-05',
    age: 44,
    sex: 'Male',
    postalCode: 'V8N 1M4',
    bloodType: 'AB+',
    healthCardNumber: '9453 449 851',
    insuranceNumber: '9453 449 851',
    primaryLanguage: 'English',
    emergencyContact: {
      name: 'Sarah Callahan',
      relationship: 'Spouse',
      phone: '250-590-3214'
    },
    conditions: [
      { name: 'Tension-type headaches', code: 'G44.2', status: 'active', onsetDate: '2020-01-15' }
    ],
    medications: [
      { name: 'Acetaminophen', dosage: '500mg', frequency: 'as needed', active: true }
    ],
    recentEncounters: [
      {
        date: '2026-03-10',
        type: 'office visit',
        facility: 'Downtown Family Clinic',
        complaint: 'recurring headaches',
        diagnosis: 'tension-type headaches'
      }
    ],
    vitals: {
      heartRate: 72,
      systolicBP: 128,
      diastolicBP: 82,
      temperature: 36.9,
      respiratoryRate: 16,
      o2Saturation: 98,
      painScale: 4
    },
    labResults: [],
    allergies: [],
    scenario: {
      triageLevel: 4,
      recommendedCareLevel: 'Family Doctor Follow-up',
      chiefComplaint: 'Recurring headaches - follow-up appointment needed',
      symptoms: [
        'Mild to moderate bilateral temporal headaches',
        'Worse at end of workday',
        'Associated with neck tension',
        'Relieved by acetaminophen'
      ],
      riskFactors: [
        'Work-related stress',
        'Poor ergonomics',
        'Chronic tension pattern'
      ],
      urgencyScore: 35
    }
  },
  {
    // PHARMACIST
    id: 'PAT-000002',
    firstName: 'Anna',
    lastName: 'Hall',
    dateOfBirth: '2002-11-08',
    age: 24,
    sex: 'Female',
    postalCode: 'V8T 4R5',
    bloodType: 'O-',
    healthCardNumber: '9453 449 848',
    insuranceNumber: '9453 449 848',
    primaryLanguage: 'English',
    emergencyContact: {
      name: 'Jennifer Hall',
      relationship: 'Mother',
      phone: '250-383-7891'
    },
    conditions: [
      { name: 'Seasonal allergic rhinitis', code: 'J30.9', status: 'active', onsetDate: '2015-03-01' }
    ],
    medications: [
      { name: 'Cetirizine', dosage: '10mg', frequency: 'daily during pollen season', active: false }
    ],
    recentEncounters: [
      {
        date: '2026-03-20',
        type: 'phone consultation',
        facility: 'Island Health HealthLink',
        complaint: 'seasonal allergy symptoms',
        diagnosis: 'seasonal allergic rhinitis'
      }
    ],
    vitals: {
      heartRate: 76,
      systolicBP: 116,
      diastolicBP: 74,
      temperature: 36.8,
      respiratoryRate: 14,
      o2Saturation: 99,
      painScale: 1
    },
    labResults: [],
    allergies: ['Sulfonamides (rash)'],
    scenario: {
      triageLevel: 5,
      recommendedCareLevel: 'Community Pharmacist',
      chiefComplaint: 'Mild allergic reaction - seasonal symptoms',
      symptoms: [
        'Itchy, watery eyes',
        'Nasal congestion',
        'Sneezing',
        'Mild facial flushing'
      ],
      riskFactors: [],
      urgencyScore: 20
    }
  },
  {
    // 8-1-1 NURSE LINE
    id: 'PAT-000006',
    firstName: 'Lee',
    lastName: 'Jackson',
    dateOfBirth: '2008-05-17',
    age: 18,
    sex: 'Male',
    postalCode: 'V8P 1R2',
    bloodType: 'A+',
    healthCardNumber: '9453 449 850',
    insuranceNumber: '9453 449 850',
    primaryLanguage: 'English',
    emergencyContact: {
      name: 'Patricia Jackson',
      relationship: 'Parent',
      phone: '250-475-3891'
    },
    conditions: [],
    medications: [],
    recentEncounters: [
      {
        date: '2026-03-25',
        type: 'phone consultation',
        facility: '8-1-1 BC HealthLink',
        complaint: 'cold symptoms',
        diagnosis: 'suspected viral upper respiratory infection'
      }
    ],
    vitals: {
      heartRate: 82,
      systolicBP: 122,
      diastolicBP: 78,
      temperature: 38.2,
      respiratoryRate: 18,
      o2Saturation: 98,
      painScale: 3
    },
    labResults: [],
    allergies: [],
    scenario: {
      triageLevel: 5,
      recommendedCareLevel: '8-1-1 Nurse Line / Self-care',
      chiefComplaint: 'Cold symptoms with sore throat and low-grade fever',
      symptoms: [
        'Sore throat',
        'Cough (non-productive)',
        'Nasal congestion',
        'Low-grade fever (38.2°C)',
        'Fatigue',
        'No dyspnea'
      ],
      riskFactors: [],
      urgencyScore: 25
    }
  }
];

export default patients;
