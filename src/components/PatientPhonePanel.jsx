import React, { useState, useEffect } from 'react'
import { Volume2, Mic, Phone, Maximize2 } from 'lucide-react'

function PatientPhonePanel({ call }) {
  const [duration, setDuration] = useState(0)
  const [waveformHeights, setWaveformHeights] = useState(Array(8).fill(0))
  const [isSpeaking, setIsSpeaking] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setDuration(d => d + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  // Animate waveform
  useEffect(() => {
    const interval = setInterval(() => {
      if (isSpeaking) {
        setWaveformHeights(Array(8).fill(0).map(() => Math.random() * 100))
      } else {
        setWaveformHeights(Array(8).fill(0))
      }
    }, 100)
    return () => clearInterval(interval)
  }, [isSpeaking])

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    if (hours > 0) {
      return `${hours}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
    }
    return `${mins}:${String(secs).padStart(2, '0')}`
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Phone Frame */}
      <div className="w-full aspect-[9/19] rounded-3xl bg-black shadow-2xl overflow-hidden border-8 border-slate-950 flex flex-col relative">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-6 bg-black rounded-b-2xl z-10"></div>

        {/* Screen Content */}
        <div className="flex-1 bg-gradient-to-b from-slate-900 to-slate-950 flex flex-col pt-8 px-4">
          {/* Status bar */}
          <div className="flex justify-between items-center text-xs text-white mb-6 font-medium">
            <span>BC Health</span>
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-white rounded-full"></div>
              <div className="w-1 h-1 bg-white rounded-full"></div>
              <div className="w-1 h-1 bg-white rounded-full"></div>
            </div>
          </div>

          {/* Caller info */}
          <div className="flex flex-col items-center flex-1 justify-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center mb-4 shadow-lg">
              <span className="text-white text-2xl font-bold">✓</span>
            </div>

            <h2 className="text-xl font-bold text-white text-center mb-1">BC Health Line</h2>
            <p className="text-sm text-slate-400 mb-6">On call with AI Health Assistant</p>

            {/* Duration timer */}
            <div className="font-mono text-3xl font-bold text-white mb-6">{formatDuration(duration)}</div>

            {/* Waveform visualization */}
            <div className="flex items-end justify-center gap-1 h-16 mb-6">
              {waveformHeights.map((height, i) => (
                <div
                  key={i}
                  className="waveform-bar"
                  style={{
                    height: `${Math.max(20, height)}%`,
                  }}
                ></div>
              ))}
            </div>

            {/* Speaking indicator */}
            <div className="flex items-center justify-center gap-2 mb-8">
              <div
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: '#3b82f6' }}
              ></div>
              <p className="text-xs text-slate-300 font-medium">
                {isSpeaking ? 'Assistant speaking' : 'Listening'}
              </p>
            </div>
          </div>

          {/* Controls at bottom */}
          <div className="flex justify-center gap-4 mb-4">
            <button className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors duration-200">
              <Mic size={20} className="text-slate-300" />
            </button>
            <button className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors duration-200">
              <Volume2 size={20} className="text-slate-300" />
            </button>
            <button className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-500 transition-colors duration-200">
              <Phone size={20} className="text-white" />
            </button>
          </div>

          {/* Bottom info */}
          <p className="text-xs text-slate-500 text-center py-2">Tap to dismiss</p>
        </div>

        {/* Bottom home indicator */}
        <div className="h-5 bg-black flex items-center justify-center">
          <div className="w-32 h-1 bg-white rounded-full opacity-50"></div>
        </div>
      </div>

      {/* Info cards below phone */}
      <div className="w-full space-y-3">
        {/* Status card */}
        <div className="card p-4 bg-slate-800/40">
          <p className="text-xs text-slate-400 mb-2">Call Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <p className="font-semibold text-white capitalize">{call.status}</p>
          </div>
        </div>

        {/* Info card */}
        <div className="card p-4 bg-slate-800/40">
          <p className="text-xs text-slate-400 mb-2">Conversation Length</p>
          <p className="font-semibold text-white">{call.transcript.length} exchanges</p>
        </div>

        {/* Toggle speaking */}
        <button
          onClick={() => setIsSpeaking(!isSpeaking)}
          className="w-full card p-4 bg-slate-800/40 hover:bg-slate-800/60 transition-colors duration-200 text-left"
        >
          <p className="text-xs text-slate-400 mb-2">Simulation</p>
          <p className="font-semibold text-white text-sm">
            {isSpeaking ? 'Pause Audio' : 'Resume Audio'}
          </p>
        </button>
      </div>
    </div>
  )
}

export default PatientPhonePanel
