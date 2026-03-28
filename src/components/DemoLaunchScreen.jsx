import React, { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'

function DemoLaunchScreen({ onStart }) {
  const [particles, setParticles] = useState([])
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    // Generate floating medical icons
    const generatedParticles = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 2,
      opacity: 0.1 + Math.random() * 0.15,
      size: 20 + Math.random() * 30,
    }))
    setParticles(generatedParticles)
  }, [])

  const medicalIcons = ['♦', '✚', '♦', '+', '✚', '♦', '+', '✚', '♦', '+', '✚', '♦']

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-primary">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute text-blue-500/20 font-bold float"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              fontSize: `${particle.size}px`,
              opacity: particle.opacity,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
            }}
          >
            {medicalIcons[particle.id % medicalIcons.length]}
          </div>
        ))}
      </div>

      {/* Gradient orbs */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-blue-600/10 rounded-full filter blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-600/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl mx-auto px-6">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 opacity-30 blur-xl animate-pulse"></div>
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-2xl border border-blue-400/30">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m0 0h6m-6-6h-6m0 0H6"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Branding */}
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 tracking-tight">
          BC HealthTriage <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">AI</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-slate-300 mb-12 font-light tracking-wide">
          Intelligent Patient Routing for British Columbia
        </p>

        {/* Description */}
        <div className="mb-12 p-6 glass rounded-xl border border-slate-700/50">
          <p className="text-slate-300 text-lg leading-relaxed">
            This demo simulates 6 patients calling the BC health line simultaneously. Watch in real-time as our AI-powered system:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-blue-900/40 text-blue-300 flex items-center justify-center mb-2 font-semibold">✓</div>
              <p className="text-sm text-slate-400">Verifies identity</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-cyan-900/40 text-cyan-300 flex items-center justify-center mb-2 font-semibold">✓</div>
              <p className="text-sm text-slate-400">Assesses symptoms</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-green-900/40 text-green-300 flex items-center justify-center mb-2 font-semibold">✓</div>
              <p className="text-sm text-slate-400">Determines urgency</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-purple-900/40 text-purple-300 flex items-center justify-center mb-2 font-semibold">✓</div>
              <p className="text-sm text-slate-400">Routes intelligently</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-orange-900/40 text-orange-300 flex items-center justify-center mb-2 font-semibold">✓</div>
              <p className="text-sm text-slate-400">Finds closest care</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-red-900/40 text-red-300 flex items-center justify-center mb-2 font-semibold">✓</div>
              <p className="text-sm text-slate-400">Improves outcomes</p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={onStart}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          className="group relative inline-flex items-center gap-3 px-8 py-4 font-semibold text-slate-900 bg-yellow-500 rounded-lg transition-all duration-300 hover:bg-yellow-400 active:scale-95 shadow-lg hover:shadow-2xl hover:shadow-yellow-500/30 text-lg"
        >
          <span>Start Demo</span>
          <ChevronRight size={20} className={`transition-transform duration-300 ${isHovering ? 'translate-x-1' : ''}`} />
          <div className="absolute inset-0 rounded-lg bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
        </button>

        {/* Footer text */}
        <p className="mt-12 text-slate-500 text-sm">
          Powered by advanced AI health assessment and BC Health database integration
        </p>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"></div>
    </div>
  )
}

export default DemoLaunchScreen
