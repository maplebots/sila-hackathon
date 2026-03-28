import React, { useState, useEffect } from 'react'
import { Phone, PhoneOff, Clock } from 'lucide-react'

function CallCard({ call, onClick, triageColor }) {
  const [duration, setDuration] = useState(call.duration)
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    if (call.status === 'assessing' || call.status === 'connected' || call.status === 'verifying') {
      setIsActive(true)
    } else {
      setIsActive(false)
    }
  }, [call.status])

  useEffect(() => {
    if (!isActive) return

    const interval = setInterval(() => {
      setDuration(d => d + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [isActive])

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${String(secs).padStart(2, '0')}`
  }

  const getStatusBadge = (status) => {
    const statusMap = {
      ringing: { label: 'Ringing', color: 'bg-blue-900/40 text-blue-300', icon: '◉' },
      connected: { label: 'Connected', color: 'bg-cyan-900/40 text-cyan-300', icon: '✓' },
      verifying: { label: 'Verifying', color: 'bg-purple-900/40 text-purple-300', icon: '◬' },
      assessing: { label: 'Assessing', color: 'bg-orange-900/40 text-orange-300', icon: '⧗' },
      'triage-complete': { label: 'Complete', color: 'bg-green-900/40 text-green-300', icon: '✓' },
    }
    return statusMap[status] || statusMap.ringing
  }

  const status = getStatusBadge(call.status)

  const getTriageLevelLabel = (level) => {
    const labels = {
      1: 'Resuscitation',
      2: 'Emergent',
      3: 'Urgent',
      4: 'Semi-Urgent',
      5: 'Non-Urgent',
    }
    return labels[level] || 'Unknown'
  }

  return (
    <div
      onClick={onClick}
      className={`group relative card card-hover cursor-pointer overflow-hidden transition-all duration-300 ${
        isActive ? 'pulse-glow' : ''
      }`}
      style={
        isActive
          ? {
              boxShadow: `0 0 20px ${triageColor}40, inset 0 0 0 1px ${triageColor}20`,
            }
          : {}
      }
    >
      {/* Background gradient based on triage level */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundColor: triageColor }}></div>

      <div className="relative p-6">
        {/* Header with avatar and name */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold shadow-lg border-2"
              style={{
                backgroundColor: triageColor,
                borderColor: `${triageColor}60`,
              }}
            >
              {call.avatar}
            </div>

            {/* Patient info */}
            <div>
              <h3 className="font-semibold text-white text-lg">{call.patientName}</h3>
              <p className="text-xs text-slate-400">
                {call.age} y/o • {call.sex}
              </p>
            </div>
          </div>

          {/* Status badge */}
          <div className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.color}`}>
            {status.label}
          </div>
        </div>

        {/* Chief complaint */}
        <p className="text-sm text-slate-300 mb-4 line-clamp-2">{call.chiefComplaint}</p>

        {/* Triage score gauge and info */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          {/* Score gauge */}
          <div className="col-span-1 flex flex-col items-center">
            <div className="relative w-16 h-16 mb-2">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="3"
                  opacity="0.3"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke={triageColor}
                  strokeWidth="3"
                  strokeDasharray={`${(call.triageScore / 100) * 283} 283`}
                  strokeLinecap="round"
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold text-white">{call.triageScore}</span>
              </div>
            </div>
            <p className="text-xs text-slate-400">Score</p>
          </div>

          {/* Duration */}
          <div className="col-span-1 flex flex-col items-center">
            <div className="flex items-center justify-center w-16 h-16 rounded-lg bg-slate-700/30 mb-2">
              <Clock size={24} className="text-slate-400" />
            </div>
            <p className="text-xs text-slate-400">{formatDuration(duration)}</p>
          </div>

          {/* Level */}
          <div className="col-span-1 flex flex-col items-center">
            <div
              className="flex items-center justify-center w-16 h-16 rounded-lg mb-2 font-bold text-white text-lg"
              style={{ backgroundColor: `${triageColor}40` }}
            >
              {call.triageLevel}
            </div>
            <p className="text-xs text-slate-400">Level</p>
          </div>
        </div>

        {/* Triage level label */}
        <div className="px-3 py-2 rounded-lg bg-slate-700/40 border border-slate-600/30 text-center mb-4">
          <p className="text-xs font-medium text-slate-300">{getTriageLevelLabel(call.triageLevel)}</p>
        </div>

        {/* Health card verification */}
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Health Card</span>
          <span className={call.verified ? 'text-green-400 font-medium' : 'text-yellow-400 font-medium'}>
            {call.verified ? '✓ Verified' : '⚠ Pending'}
          </span>
        </div>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-4">
        <div className="w-full flex items-center justify-center gap-2 text-white font-medium text-sm">
          <Phone size={16} />
          Click to view details
        </div>
      </div>
    </div>
  )
}

export default CallCard
