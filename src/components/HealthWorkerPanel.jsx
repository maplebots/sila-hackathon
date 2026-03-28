import React, { useState } from 'react'
import { ChevronDown, Check } from 'lucide-react'
import ConversationTranscript from './ConversationTranscript'
import PatientInfo from './PatientInfo'
import TriageScore from './TriageScore'
import FacilityMap from './FacilityMap'
import FacilityList from './FacilityList'

function HealthWorkerPanel({ call }) {
  const [expandedChecklistItems, setExpandedChecklistItems] = useState({
    identity: true,
    healthCard: true,
    symptoms: true,
    history: true,
    decision: true,
  })

  const vc = call.verificationChecks || {}
  const checklistItems = [
    {
      id: 'identity',
      label: 'Identity Verified',
      completed: vc.identity || false,
      description: 'Patient identity confirmed via health card number',
    },
    {
      id: 'healthCard',
      label: 'Health Card Validated',
      completed: vc.healthCard || false,
      description: `Card Number: ${call.healthCardNumber || 'N/A'}`,
    },
    {
      id: 'symptoms',
      label: 'Symptoms Collected',
      completed: vc.symptoms || false,
      description: `Chief Complaint: ${call.chiefComplaint || 'Not yet collected'}`,
    },
    {
      id: 'history',
      label: 'History Reviewed',
      completed: vc.history || false,
      description: `${call.conditions?.length || 0} conditions, ${call.medications?.length || 0} medications on file`,
    },
    {
      id: 'decision',
      label: 'Triage Decision',
      completed: vc.triage || false,
      description: call.triageLevel ? `Level ${call.triageLevel} - ${['Resuscitation', 'Emergent', 'Urgent', 'Semi-Urgent', 'Non-Urgent'][(call.triageLevel - 1)]}` : 'Pending...',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Patient Info Bar */}
      <div className="card p-6 bg-slate-800/60">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-slate-400 mb-1">Patient Name</p>
            <p className="font-semibold text-white">{call.patientName}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400 mb-1">Age / Sex</p>
            <p className="font-semibold text-white">
              {call.age} / {call.sex}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400 mb-1">Health Card</p>
            <p className="font-mono text-sm text-slate-300">{call.healthCardNumber}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400 mb-1">Status</p>
            <div className="flex items-center gap-2">
              {call.verified ? (
                <>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="font-semibold text-green-400">Verified</span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                  <span className="font-semibold text-yellow-400">Pending</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Verification Checklist */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Verification Checklist</h3>
        <div className="space-y-3">
          {checklistItems.map((item, index) => (
            <div key={item.id}>
              <button
                onClick={() =>
                  setExpandedChecklistItems(prev => ({
                    ...prev,
                    [item.id]: !prev[item.id],
                  }))
                }
                className="w-full flex items-center gap-3 p-3 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-colors duration-200"
              >
                <div
                  className={`w-5 h-5 rounded flex items-center justify-center font-bold transition-all duration-300 ${
                    item.completed
                      ? 'bg-green-500/80 text-white'
                      : 'bg-slate-600 text-slate-400'
                  }`}
                  style={{
                    animation: item.completed ? `bounce-in 0.5s ease-out ${index * 0.1}s` : 'none',
                  }}
                >
                  {item.completed ? '✓' : '◯'}
                </div>

                <span
                  className={`flex-1 text-left font-medium transition-colors duration-200 ${
                    item.completed ? 'text-green-300' : 'text-slate-300'
                  }`}
                >
                  {item.label}
                </span>

                <ChevronDown
                  size={18}
                  className={`transition-transform duration-200 text-slate-500 ${
                    expandedChecklistItems[item.id] ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {expandedChecklistItems[item.id] && (
                <div className="px-4 py-3 ml-2 border-l-2 border-slate-600 text-slate-400 text-sm fade-in">
                  {item.description}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Two-column section for transcript and patient info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Conversation Transcript */}
        <div className="card p-6 flex flex-col h-96">
          <h3 className="text-lg font-semibold text-white mb-4">Conversation</h3>
          <ConversationTranscript transcript={call.transcript} />
        </div>

        {/* Right: Patient Info */}
        <div className="card p-6 flex flex-col h-96 overflow-y-auto">
          <h3 className="text-lg font-semibold text-white mb-4">Patient History</h3>
          <PatientInfo call={call} />
        </div>
      </div>

      {/* Triage Score and Facility Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Triage Score */}
        <div className="card p-6">
          <TriageScore call={call} />
        </div>

        {/* Right: Quick Facility Info */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Routing Recommendation</h3>
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-gradient-to-br from-amber-900/30 to-orange-900/20 border border-amber-700/40">
              <p className="text-sm text-amber-300 font-medium">{call.recommendedCareLevel || 'Assessing...'}</p>
              <p className="text-xs text-slate-400 mt-1">{call.chiefComplaint}</p>
              {call.scenario && (
                <div className="mt-3 space-y-2">
                  {call.scenario.symptoms && call.scenario.symptoms.slice(0, 3).map((s, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      <span className="text-blue-400">•</span>
                      <span className="text-slate-300">{s}</span>
                    </div>
                  ))}
                  {call.scenario.riskFactors && call.scenario.riskFactors.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-slate-700/50">
                      <p className="text-xs text-red-400 font-medium mb-1">Risk Factors:</p>
                      {call.scenario.riskFactors.slice(0, 2).map((r, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs">
                          <span className="text-red-400">⚠</span>
                          <span className="text-slate-300">{r}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <button className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-colors duration-200">
              Complete Triage & Route Patient
            </button>
          </div>
        </div>
      </div>

      {/* Map and Full Facility List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map - 2 cols */}
        <div className="lg:col-span-2 card p-4 overflow-hidden" style={{ minHeight: '350px' }}>
          <h3 className="text-lg font-semibold text-white mb-4 px-2">Nearby Facilities</h3>
          <FacilityMap call={call} />
        </div>

        {/* Facility List - 1 col */}
        <div className="card p-6 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-4">All Facilities</h3>
          <FacilityList triageLevel={call.triageLevel} />
        </div>
      </div>
    </div>
  )
}

export default HealthWorkerPanel
