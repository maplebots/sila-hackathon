import React, { createContext, useState, useCallback, useEffect, useRef } from 'react'
import Header from './components/Header'
import DemoLaunchScreen from './components/DemoLaunchScreen'
import LiveCallDashboard from './components/LiveCallDashboard'
import PostTriageScreen from './components/PostTriageScreen'
import { patients } from './data/patients'

export const CallContext = createContext()

// Map Synthea patients to call data format with conversations
const callScenarios = [
  {
    patient: patients[0], // Margaret Johnson — ER (high risk)
    avatarColor: '#ef4444',
    conversation: [
      { speaker: 'assistant', text: 'Hello, this is the BC Health Line. My name is Sarah. How can I help you today?' },
      { speaker: 'patient', text: "Hi... I'm having really bad chest pain. It started about 30 minutes ago and it's getting worse." },
      { speaker: 'assistant', text: "I'm sorry to hear that. I need to ask you some important questions. Can you describe the pain — is it sharp, dull, or pressure-like?" },
      { speaker: 'patient', text: "It's like a heavy pressure in the center of my chest, and it's radiating down my left arm. I'm also sweating a lot." },
      { speaker: 'assistant', text: "Those are important symptoms. Can I have your name and BC health card number so I can pull up your records?" },
      { speaker: 'patient', text: "Margaret Johnson. My health card is 9453 449 847." },
      { speaker: 'assistant', text: "Thank you, Margaret. I can see you have a history of coronary artery disease, hypertension, and type 2 diabetes. Are you currently taking your medications — metoprolol, lisinopril, atorvastatin?" },
      { speaker: 'patient', text: "Yes, I take them all. I also feel nauseous and short of breath. This feels different from my usual angina." },
      { speaker: 'assistant', text: "Margaret, given your cardiac history, your current symptoms of chest pain radiating to the left arm, shortness of breath, diaphoresis, and nausea — I need to route you immediately. Have you taken any aspirin today?" },
      { speaker: 'patient', text: "No, I haven't taken anything extra today." },
      { speaker: 'assistant', text: "If you have aspirin at home, please chew one 325mg tablet right now. I'm routing you to the Royal Jubilee Hospital Emergency Department immediately. They have cardiac catheterization capabilities." },
      { speaker: 'patient', text: "Okay, I have aspirin. Should I call an ambulance?" },
      { speaker: 'assistant', text: "Yes, please call 9-1-1 or have someone drive you immediately. Do NOT drive yourself. The ER team at Royal Jubilee will be expecting you. Your triage level is Level 1 — Resuscitation. Is there someone with you?" },
      { speaker: 'patient', text: "Yes, my husband Robert is here. We'll go right away. Thank you." },
    ],
    verificationSteps: [1, 4, 5, 6, 8],
  },
  {
    patient: patients[1], // Jose Ramirez — ER override
    avatarColor: '#f59e0b',
    conversation: [
      { speaker: 'assistant', text: "BC Health Line, this is Sarah. How can I help you?" },
      { speaker: 'patient', text: "Hi, I hurt my ankle badly playing soccer about an hour ago. It's really swollen and I can't walk on it." },
      { speaker: 'assistant', text: "I see. Can I get your name and health card number?" },
      { speaker: 'patient', text: "Jose Ramirez. Card number is 9453 449 863." },
      { speaker: 'assistant', text: "Thank you, Jose. I see you had a similar ankle sprain two weeks ago at Victoria General. Can you tell me more about the current injury?" },
      { speaker: 'patient', text: "Yeah, it's the same ankle. I heard a pop this time though. It's way more swollen than last time and turning purple." },
      { speaker: 'assistant', text: "Can you move your toes? Any numbness or tingling in your foot?" },
      { speaker: 'patient', text: "I can wiggle my toes but it really hurts. No numbness." },
      { speaker: 'assistant', text: "Based on your symptoms, this needs same-day assessment but doesn't require emergency care. I'd recommend the Island Health UPCC — they have X-ray capability and the current wait time is about 25 minutes." },
      { speaker: 'patient', text: "No, I want to go to the ER. Last time they said if it happens again I should get it properly checked. I think it might be broken this time." },
      { speaker: 'assistant', text: "I understand your concern, Jose. You can certainly go to the ER. Victoria General Hospital currently has a wait time of about 2 hours for non-emergency cases. The UPCC can do the same X-ray with a much shorter wait." },
      { speaker: 'patient', text: "I'd rather go to the ER. Can you send me there?" },
      { speaker: 'assistant', text: "Absolutely, that's your choice. I'm routing you to Victoria General Hospital ER. Please note the estimated wait is 120 minutes. If a closer facility with shorter wait becomes available, we'll notify you. Take care, Jose." },
    ],
    verificationSteps: [1, 3, 4, 6, 8],
  },
  {
    patient: patients[2], // Tiffany Liu — Urgent Care
    avatarColor: '#a855f7',
    conversation: [
      { speaker: 'assistant', text: "Hello, BC Health Line. I'm Sarah. What can I help you with today?" },
      { speaker: 'patient', text: "你好... sorry, hello. I've had stomach pain for three days and it's getting worse. My son told me to call." },
      { speaker: 'assistant', text: "Of course. I can also connect you with a Cantonese interpreter if you'd prefer. Can I start with your name and health card?" },
      { speaker: 'patient', text: "Tiffany Liu. The number is 9453 449 854. English is okay, thank you." },
      { speaker: 'assistant', text: "Thank you, Tiffany. I see you have a history of GERD and were seen for abdominal pain recently. Where exactly is the pain?" },
      { speaker: 'patient', text: "It's in the upper part of my stomach, and sometimes it goes to my back. It's worse after eating." },
      { speaker: 'assistant', text: "On a scale of 1 to 10, how severe is the pain right now? Any vomiting, fever, or changes in stool color?" },
      { speaker: 'patient', text: "About a 6. No vomiting, but I feel nauseous and I haven't been eating much. I think I might have a slight fever." },
      { speaker: 'assistant', text: "I see your lipase levels were slightly elevated at your last visit. Have you been taking ibuprofen for your arthritis? NSAIDs can worsen these symptoms." },
      { speaker: 'patient', text: "Yes, I take ibuprofen most days for my joint pain. Could that be causing this?" },
      { speaker: 'assistant', text: "It's possible. Given your persistent pain, elevated lipase, and NSAID use, I'd like you to be seen today at an Urgent Primary Care Centre. The Westshore UPCC has availability and the wait is about 30 minutes." },
      { speaker: 'patient', text: "Okay, my son can drive me. Is it serious?" },
      { speaker: 'assistant', text: "It needs assessment to rule out a biliary issue or gastritis flare-up, but your vitals are stable. Stop the ibuprofen for now. Your triage level is 3 — Urgent. The UPCC team will take good care of you." },
    ],
    verificationSteps: [1, 3, 4, 6, 8],
  },
  {
    patient: patients[3], // Peter Callahan — Family Doctor
    avatarColor: '#3b82f6',
    conversation: [
      { speaker: 'assistant', text: "BC Health Line, I'm Sarah. How can I assist you?" },
      { speaker: 'patient', text: "Hi, I've been getting these recurring headaches and my doctor told me to call if they changed. They've been a bit different lately." },
      { speaker: 'assistant', text: "I'd be happy to help. Can I get your name and health card number?" },
      { speaker: 'patient', text: "Peter Callahan. Health card 9453 449 851." },
      { speaker: 'assistant', text: "Thank you, Peter. I see you have a history of tension-type headaches. How have they changed?" },
      { speaker: 'patient', text: "They've been more frequent — almost daily now. Usually they come at the end of the workday but now I'm waking up with them too." },
      { speaker: 'assistant', text: "Any visual changes, weakness, numbness, or neck stiffness with the headaches?" },
      { speaker: 'patient', text: "No, nothing like that. Just the throbbing pain in my temples and the back of my head. Tylenol helps but wears off quickly." },
      { speaker: 'assistant', text: "Is there anything new — increased stress, screen time, or changes in sleep?" },
      { speaker: 'patient', text: "Work has been crazy. I've been on the computer 10+ hours a day and probably not sleeping enough." },
      { speaker: 'assistant', text: "This sounds like an escalation of your tension-type headache pattern. Since there are no red flags, I'd recommend booking a follow-up with your family doctor within the next week." },
      { speaker: 'patient', text: "That makes sense. My doctor is at the Downtown Family Clinic." },
      { speaker: 'assistant', text: "Perfect. I'd recommend keeping a headache diary and trying to improve your ergonomics. Your triage level is 4 — Less Urgent. If you develop sudden severe headache, vision changes, or weakness, call us back or go to the ER immediately." },
    ],
    verificationSteps: [1, 3, 4, 6, 10],
  },
  {
    patient: patients[4], // Anna Hall — Pharmacist
    avatarColor: '#10b981',
    conversation: [
      { speaker: 'assistant', text: "Hello, BC Health Line. I'm Sarah. What brings you in today?" },
      { speaker: 'patient', text: "Hi! I've been having terrible seasonal allergy symptoms and my usual medication isn't working anymore. My eyes are so itchy I can barely see." },
      { speaker: 'assistant', text: "That sounds uncomfortable. Can I get your name and health card number?" },
      { speaker: 'patient', text: "Anna Hall. Card number 9453 449 848." },
      { speaker: 'assistant', text: "Thank you, Anna. I see you have seasonal allergic rhinitis. You were on cetirizine — when did it stop being effective?" },
      { speaker: 'patient', text: "A few days ago. The pollen count has been really high. I've been sneezing constantly and my face feels puffy." },
      { speaker: 'assistant', text: "Any difficulty breathing, throat swelling, or hives? I want to make sure this isn't a more serious reaction." },
      { speaker: 'patient', text: "No, nothing like that. Just the usual — itchy eyes, runny nose, sneezing. It's just way worse than usual." },
      { speaker: 'assistant', text: "Good to hear it's localized. Since cetirizine alone isn't sufficient, a pharmacist can help you find a better combination — perhaps adding a nasal corticosteroid spray or switching antihistamines." },
      { speaker: 'patient', text: "Oh, I didn't know a pharmacist could help with that. I thought I needed a doctor's appointment." },
      { speaker: 'assistant', text: "BC pharmacists can assess and recommend OTC allergy treatments. I note your sulfonamide allergy — the pharmacist will take that into account. Parkside Pharmacy on Fort Street is nearby and open now." },
      { speaker: 'patient', text: "Great, I'll head there. Thanks so much!" },
      { speaker: 'assistant', text: "You're welcome, Anna. Your triage level is 5 — Non-Urgent. The pharmacist can get you feeling much better. If symptoms worsen or you develop breathing difficulty, call us back right away." },
    ],
    verificationSteps: [1, 3, 4, 6, 8],
  },
  {
    patient: patients[5], // Lee Jackson — 8-1-1 Nurse Line
    avatarColor: '#06b6d4',
    conversation: [
      { speaker: 'assistant', text: "BC Health Line, this is Sarah. How can I help?" },
      { speaker: 'patient', text: "Hey, I've had a sore throat and cold for a couple days. My mom said I should call to see if I need to see a doctor." },
      { speaker: 'assistant', text: "Sure, let's check. What's your name and health card number?" },
      { speaker: 'patient', text: "Lee Jackson. Card is 9453 449 850." },
      { speaker: 'assistant', text: "Thanks, Lee. You called about similar symptoms two days ago. How have things changed since then?" },
      { speaker: 'patient', text: "The sore throat is about the same. I have a bit of a cough now and I feel kind of tired. I checked my temperature and it's 38.2." },
      { speaker: 'assistant', text: "Any difficulty breathing, chest pain, or severe headache?" },
      { speaker: 'patient', text: "No, nothing like that. Just the sore throat, stuffed up nose, cough, and feeling blah." },
      { speaker: 'assistant', text: "Have you been able to eat and drink normally?" },
      { speaker: 'patient', text: "Yeah, I've been drinking lots of water and tea. Eating a bit less but I can swallow fine." },
      { speaker: 'assistant', text: "That's good. This sounds consistent with a viral upper respiratory infection. Given your age, no chronic conditions, and mild symptoms, you can manage this at home." },
      { speaker: 'patient', text: "So I don't need to see anyone?" },
      { speaker: 'assistant', text: "Not right now. Stay hydrated, rest, and you can take acetaminophen for fever and pain. Your triage level is 5 — Non-Urgent, suitable for self-care with nurse line guidance. Call back if your fever goes above 39°C, you develop difficulty breathing, or symptoms worsen after 5 days." },
    ],
    verificationSteps: [1, 3, 4, 6, 10],
  },
]

// Build initial call state from patients
const buildInitialCalls = () =>
  callScenarios.map((scenario, index) => {
    const p = scenario.patient
    return {
      id: `call-${String(index + 1).padStart(3, '0')}`,
      patientId: p.id,
      patientName: `${p.firstName} ${p.lastName}`,
      age: p.age,
      sex: p.sex[0],
      healthCardNumber: p.healthCardNumber,
      chiefComplaint: p.scenario.chiefComplaint,
      status: 'ringing',
      triageScore: 0,
      triageLevel: null,
      finalTriageLevel: p.scenario.triageLevel,
      finalTriageScore: p.scenario.urgencyScore,
      recommendedCareLevel: p.scenario.recommendedCareLevel,
      duration: 0,
      avatar: `${p.firstName[0]}${p.lastName[0]}`,
      avatarColor: scenario.avatarColor,
      verified: false,
      transcript: [],
      demographics: {
        bloodType: p.bloodType,
        language: p.primaryLanguage,
        postalCode: p.postalCode,
        dateOfBirth: p.dateOfBirth,
      },
      conditions: p.conditions,
      medications: p.medications,
      allergies: p.allergies,
      labResults: p.labResults || [],
      recentEncounters: p.recentEncounters || [],
      vitals: p.vitals,
      emergencyContact: p.emergencyContact,
      scenario: p.scenario,
      conversationScript: scenario.conversation,
      verificationSteps: scenario.verificationSteps,
      verificationChecks: {
        identity: false,
        healthCard: false,
        symptoms: false,
        history: false,
        triage: false,
      },
      currentScriptIndex: 0,
      isSpeaking: null, // 'assistant' | 'patient' | null
    }
  })

function App() {
  const [view, setView] = useState('launch')
  const [calls, setCalls] = useState(buildInitialCalls)
  const [selectedCallId, setSelectedCallId] = useState(null)
  const [postTriageData, setPostTriageData] = useState(null)
  const [isSimulationRunning, setIsSimulationRunning] = useState(false)
  const simulationRef = useRef(null)

  const updateCall = useCallback((callId, updates) => {
    setCalls(prev =>
      prev.map(call =>
        call.id === callId ? { ...call, ...updates } : call
      )
    )
  }, [])

  const addTranscriptMessage = useCallback((callId, speaker, text) => {
    const now = new Date()
    const timestamp = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`
    setCalls(prev =>
      prev.map(call =>
        call.id === callId
          ? { ...call, transcript: [...call.transcript, { speaker, text, timestamp }], isSpeaking: speaker }
          : call
      )
    )
  }, [])

  // Simulation engine
  const runSimulation = useCallback(() => {
    if (simulationRef.current) return

    // Stagger call starts
    const staggerDelays = [0, 1500, 3000, 2000, 4500, 5500]

    // Start ringing → connected transitions
    staggerDelays.forEach((delay, idx) => {
      const callId = `call-${String(idx + 1).padStart(3, '0')}`
      setTimeout(() => {
        updateCall(callId, { status: 'connected' })
      }, delay + 1000)
    })

    // Main simulation loop
    simulationRef.current = setInterval(() => {
      setCalls(prevCalls => {
        return prevCalls.map(call => {
          if (call.status === 'triage-complete' || call.status === 'ringing') return call

          const scriptIndex = call.currentScriptIndex
          const script = call.conversationScript

          if (scriptIndex >= script.length) {
            // Conversation complete
            if (call.status !== 'triage-complete') {
              return {
                ...call,
                status: 'triage-complete',
                triageScore: call.finalTriageScore,
                triageLevel: call.finalTriageLevel,
                isSpeaking: null,
                verificationChecks: {
                  identity: true,
                  healthCard: true,
                  symptoms: true,
                  history: true,
                  triage: true,
                },
              }
            }
            return call
          }

          // Only advance on some ticks (simulate natural pacing)
          // Each call advances at different rates
          const advanceChance = 0.3 + (Math.random() * 0.2)
          if (Math.random() > advanceChance) {
            return { ...call, duration: call.duration + 1 }
          }

          const nextLine = script[scriptIndex]
          const now = new Date()
          const timestamp = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`

          // Progress verification checks based on conversation progress
          const progress = scriptIndex / script.length
          const newVerificationChecks = { ...call.verificationChecks }
          if (progress > 0.1) newVerificationChecks.identity = true
          if (progress > 0.25) newVerificationChecks.healthCard = true
          if (progress > 0.5) newVerificationChecks.symptoms = true
          if (progress > 0.7) newVerificationChecks.history = true
          if (progress > 0.9) newVerificationChecks.triage = true

          // Update triage score progressively
          const triageProgress = Math.min(progress * 1.2, 1)
          const newTriageScore = Math.round(call.finalTriageScore * triageProgress)

          // Determine status based on progress
          let newStatus = call.status
          if (progress < 0.25) newStatus = 'connected'
          else if (progress < 0.5) newStatus = 'verifying'
          else newStatus = 'assessing'

          return {
            ...call,
            transcript: [...call.transcript, { speaker: nextLine.speaker, text: nextLine.text, timestamp }],
            currentScriptIndex: scriptIndex + 1,
            duration: call.duration + 1,
            status: newStatus,
            triageScore: newTriageScore,
            triageLevel: newTriageScore >= 90 ? 1 : newTriageScore >= 70 ? 2 : newTriageScore >= 50 ? 3 : newTriageScore >= 25 ? 4 : 5,
            verified: progress > 0.3,
            verificationChecks: newVerificationChecks,
            isSpeaking: nextLine.speaker,
          }
        })
      })
    }, 3000) // Every 3 seconds
  }, [updateCall])

  // Clean up simulation
  useEffect(() => {
    return () => {
      if (simulationRef.current) {
        clearInterval(simulationRef.current)
      }
    }
  }, [])

  // Duration timer
  useEffect(() => {
    if (!isSimulationRunning) return
    const timer = setInterval(() => {
      setCalls(prev =>
        prev.map(call =>
          call.status !== 'ringing' && call.status !== 'triage-complete'
            ? { ...call, duration: call.duration + 1 }
            : call
        )
      )
    }, 1000)
    return () => clearInterval(timer)
  }, [isSimulationRunning])

  const startDemo = useCallback(() => {
    setView('dashboard')
    setIsSimulationRunning(true)
    runSimulation()
  }, [runSimulation])

  const selectCall = useCallback((callId) => {
    setSelectedCallId(callId)
  }, [])

  const deselectCall = useCallback(() => {
    setSelectedCallId(null)
  }, [])

  const completeTriageAndNavigate = useCallback((callId, triageData) => {
    setPostTriageData({ callId, ...triageData })
    setView('post-triage')
  }, [])

  const returnToDashboard = useCallback(() => {
    setView('dashboard')
    setSelectedCallId(null)
  }, [])

  const value = {
    calls,
    updateCall,
    addTranscriptMessage,
    selectedCallId,
    selectCall,
    deselectCall,
    completeTriageAndNavigate,
    returnToDashboard,
    isSimulationRunning,
  }

  return (
    <CallContext.Provider value={value}>
      <div className="min-h-screen bg-gradient-primary overflow-hidden">
        {view !== 'launch' && <Header />}
        {view === 'launch' && <DemoLaunchScreen onStart={startDemo} />}
        {view === 'dashboard' && <LiveCallDashboard />}
        {view === 'post-triage' && <PostTriageScreen data={postTriageData} onBack={returnToDashboard} />}
      </div>
    </CallContext.Provider>
  )
}

export default App
