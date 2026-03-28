import React, { useState } from 'react'
import { ChevronDown, AlertCircle } from 'lucide-react'

function PatientInfo({ call }) {
  const [expanded, setExpanded] = useState({
    demographics: true,
    conditions: false,
    medications: false,
    allergies: false,
  })

  const toggleSection = (section) => {
    setExpanded(prev => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const sections = [
    {
      id: 'demographics',
      title: 'Demographics',
      icon: '👤',
      content: (
        <div className="space-y-3">
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-400">Age</span>
            <span className="text-white font-medium">{call.age} years</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-400">Sex</span>
            <span className="text-white font-medium">{call.sex === 'M' ? 'Male' : 'Female'}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-400">Blood Type</span>
            <span className="text-white font-medium">{call.demographics?.bloodType || 'N/A'}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-400">Language</span>
            <span className="text-white font-medium">{call.demographics?.language || 'N/A'}</span>
          </div>
        </div>
      ),
    },
    {
      id: 'conditions',
      title: 'Active Conditions',
      icon: '⚠',
      count: call.conditions?.length || 0,
      content: (
        <div className="space-y-2">
          {call.conditions && call.conditions.length > 0 ? (
            call.conditions.map((condition, index) => (
              <div
                key={index}
                className="p-2 rounded-lg bg-slate-700/30 border border-slate-600/30"
              >
                <p className="text-sm text-white font-medium">{condition.name}</p>
                <p className="text-xs text-slate-400 mt-1">ICD Code: {condition.code}</p>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-500">No active conditions on file</p>
          )}
        </div>
      ),
    },
    {
      id: 'medications',
      title: 'Medications',
      icon: '💊',
      count: call.medications?.length || 0,
      content: (
        <div className="space-y-2">
          {call.medications && call.medications.length > 0 ? (
            call.medications.map((med, index) => (
              <div
                key={index}
                className="p-2 rounded-lg bg-blue-900/20 border border-blue-700/30"
              >
                <p className="text-sm text-blue-200 font-medium">{med.name}</p>
                <p className="text-xs text-slate-400 mt-1">{med.dose || med.dosage || 'As prescribed'}</p>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-500">No medications on file</p>
          )}
        </div>
      ),
    },
    {
      id: 'allergies',
      title: 'Allergies',
      icon: '⚡',
      count: call.allergies?.length || 0,
      content: (
        <div className="space-y-2">
          {call.allergies && call.allergies.length > 0 ? (
            call.allergies.map((allergy, index) => (
              <div
                key={index}
                className={`p-2 rounded-lg border ${
                  allergy.severity === 'severe'
                    ? 'bg-red-900/20 border-red-700/30'
                    : 'bg-orange-900/20 border-orange-700/30'
                }`}
              >
                <div className="flex items-start gap-2">
                  <AlertCircle
                    size={16}
                    className={
                      allergy.severity === 'severe'
                        ? 'text-red-400 mt-0.5 flex-shrink-0'
                        : 'text-orange-400 mt-0.5 flex-shrink-0'
                    }
                  />
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        allergy.severity === 'severe'
                          ? 'text-red-200'
                          : 'text-orange-200'
                      }`}
                    >
                      {typeof allergy === 'string' ? allergy : allergy.name}
                    </p>
                    {typeof allergy !== 'string' && (
                      <p className="text-xs text-slate-400 mt-1 capitalize">
                        Severity: {allergy.severity || 'unknown'}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-500">No known allergies</p>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="flex-1 space-y-3 overflow-y-auto pr-2">
      {sections.map((section) => (
        <div key={section.id}>
          <button
            onClick={() => toggleSection(section.id)}
            className="w-full flex items-center gap-3 p-3 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-colors duration-200"
          >
            <span className="text-lg">{section.icon}</span>
            <span className="flex-1 text-left font-medium text-white">
              {section.title}
              {section.count !== undefined && (
                <span className="ml-2 text-sm text-slate-400">
                  ({section.count})
                </span>
              )}
            </span>
            <ChevronDown
              size={18}
              className={`transition-transform duration-200 text-slate-500 ${
                expanded[section.id] ? 'rotate-180' : ''
              }`}
            />
          </button>

          {expanded[section.id] && (
            <div className="px-4 py-3 ml-2 border-l-2 border-slate-600 fade-in">
              {section.content}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default PatientInfo
