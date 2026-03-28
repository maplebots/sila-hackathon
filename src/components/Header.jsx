import React, { useState, useEffect } from 'react'
import { Clock } from 'lucide-react'

function Header() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formattedTime = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  })

  return (
    <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 relative">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m0 0h6m-6-6h-6m0 0H6"
                />
              </svg>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full border border-slate-900"></div>
            </div>

            <div>
              <h1 className="text-xl font-bold text-white leading-tight">BC HealthTriage AI</h1>
              <p className="text-xs text-slate-400">Live Triage Dashboard</p>
            </div>
          </div>

          {/* Center title */}
          <div className="hidden md:block text-center">
            <p className="text-lg font-semibold text-white">Live Call Dashboard</p>
            <p className="text-xs text-slate-400">Real-time Patient Routing</p>
          </div>

          {/* Status and Time */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-slate-300">Connected</span>
            </div>

            <div className="flex items-center gap-2 text-slate-400 bg-slate-800/50 px-3 py-2 rounded-lg border border-slate-700/30">
              <Clock size={16} />
              <span className="text-sm font-mono">{formattedTime}</span>
            </div>
          </div>
        </div>

        {/* Bottom gradient border */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"></div>
      </div>
    </header>
  )
}

export default Header
