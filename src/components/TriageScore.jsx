import React, { useState, useEffect } from 'react'

function TriageScore({ call }) {
  const [displayScore, setDisplayScore] = useState(0)

  useEffect(() => {
    let timeout
    if (displayScore < call.triageScore) {
      timeout = setTimeout(() => {
        setDisplayScore(prev => Math.min(prev + 2, call.triageScore))
      }, 20)
    }
    return () => clearTimeout(timeout)
  }, [displayScore, call.triageScore])

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981'
    if (score >= 60) return '#f59e0b'
    if (score >= 40) return '#ef4444'
    return '#8b5cf6'
  }

  const getTriageLevelInfo = (level) => {
    const info = {
      1: {
        label: 'Resuscitation',
        description: 'Immediate life-threatening emergency',
        color: '#ef4444',
      },
      2: {
        label: 'Emergent',
        description: 'Serious condition requiring urgent evaluation',
        color: '#f59e0b',
      },
      3: {
        label: 'Urgent',
        description: 'Acute condition requiring prompt evaluation',
        color: '#eab308',
      },
      4: {
        label: 'Semi-Urgent',
        description: 'Condition requiring evaluation within hours',
        color: '#06b6d4',
      },
      5: {
        label: 'Non-Urgent',
        description: 'Minor condition, routine evaluation',
        color: '#10b981',
      },
    }
    return info[level] || info[5]
  }

  const levelInfo = getTriageLevelInfo(call.triageLevel)
  const scoreColor = getScoreColor(displayScore)

  return (
    <div className="space-y-6">
      {/* Large circular gauge */}
      <div className="flex flex-col items-center">
        <div className="relative w-40 h-40 mb-6">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
            {/* Background circle */}
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="#334155"
              strokeWidth="4"
              opacity="0.2"
            />

            {/* Score arc */}
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke={scoreColor}
              strokeWidth="8"
              strokeDasharray={`${(displayScore / 100) * 565} 565`}
              strokeLinecap="round"
              className="transition-all duration-300"
              style={{
                filter: `drop-shadow(0 0 10px ${scoreColor}40)`,
              }}
            />

            {/* Center text background */}
            <circle cx="100" cy="100" r="60" fill="#0f172a" opacity="0.8" />
          </svg>

          {/* Center number */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-5xl font-bold text-white">{displayScore}</p>
            <p className="text-xs text-slate-400 mt-1">Score</p>
          </div>
        </div>

        {/* Score interpretation */}
        <div className="text-center">
          <p className="text-xs text-slate-400 mb-1">Assessment Progress</p>
          <div className="w-32 h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${displayScore}%`,
                backgroundColor: scoreColor,
                boxShadow: `0 0 8px ${scoreColor}80`,
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Triage level badge */}
      <div
        className="p-4 rounded-lg border-2 text-center"
        style={{
          borderColor: levelInfo.color,
          backgroundColor: `${levelInfo.color}15`,
        }}
      >
        <p className="text-xs text-slate-400 mb-2">TRIAGE LEVEL</p>
        <p
          className="text-3xl font-bold mb-2"
          style={{ color: levelInfo.color }}
        >
          {call.triageLevel}
        </p>
        <p
          className="font-semibold text-sm mb-2"
          style={{ color: levelInfo.color }}
        >
          {levelInfo.label}
        </p>
        <p className="text-xs text-slate-400">{levelInfo.description}</p>
      </div>

      {/* Care routing recommendation */}
      <div className="p-4 rounded-lg bg-slate-700/20 border border-slate-600/30">
        <p className="text-xs text-slate-400 mb-2 uppercase tracking-wide font-semibold">
          Care Routing
        </p>
        {call.triageLevel === 1 && (
          <p className="text-sm text-red-300">
            <span className="font-bold">Emergency Department</span> - Immediate transport required
          </p>
        )}
        {call.triageLevel === 2 && (
          <p className="text-sm text-orange-300">
            <span className="font-bold">Emergency Department</span> - Urgent evaluation needed
          </p>
        )}
        {call.triageLevel === 3 && (
          <p className="text-sm text-yellow-300">
            <span className="font-bold">Urgent Care Clinic</span> - Evaluation within 1 hour
          </p>
        )}
        {call.triageLevel === 4 && (
          <p className="text-sm text-cyan-300">
            <span className="font-bold">Walk-in Clinic</span> - Evaluation within 2-4 hours
          </p>
        )}
        {call.triageLevel === 5 && (
          <p className="text-sm text-green-300">
            <span className="font-bold">Primary Care</span> - Routine appointment scheduling
          </p>
        )}
      </div>

      {/* Assessment reasoning */}
      <div className="p-4 rounded-lg bg-blue-900/15 border border-blue-700/30">
        <p className="text-xs text-blue-300 font-semibold mb-2">ASSESSMENT REASONING</p>
        <p className="text-sm text-slate-300 leading-relaxed">
          Based on reported symptoms, vital signs, medical history, and current medications,
          patient has been assigned a Level {call.triageLevel} triage status. {call.chiefComplaint} requires {
            call.triageLevel <= 2 ? 'immediate' : call.triageLevel <= 3 ? 'urgent' : 'timely'
          } evaluation.
        </p>
      </div>
    </div>
  )
}

export default TriageScore
