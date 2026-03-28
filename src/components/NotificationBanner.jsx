import React from 'react'
import { Bell, Check, X } from 'lucide-react'

function NotificationBanner({ facility, countdown, onAccept, onDecline }) {
  const isUrgent = countdown <= 10

  return (
    <div className="fixed top-16 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8">
      <div
        className={`max-w-4xl mx-auto rounded-lg overflow-hidden shadow-2xl slide-in-top border-l-4 ${
          isUrgent
            ? 'border-l-red-500 bg-gradient-to-r from-red-900/40 to-red-900/20'
            : 'border-l-green-500 bg-gradient-to-r from-green-900/40 to-green-900/20'
        }`}
        style={{
          animation: isUrgent ? 'pulse-soft 1s ease-in-out infinite' : 'none',
        }}
      >
        <div className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-4">
            {/* Left: Icon and main content */}
            <div className="flex items-start gap-4 flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  isUrgent
                    ? 'bg-red-500/30 text-red-400'
                    : 'bg-green-500/30 text-green-400'
                }`}
              >
                <Bell size={20} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <h3
                    className={`text-lg font-bold ${
                      isUrgent ? 'text-red-300' : 'text-green-300'
                    }`}
                  >
                    Good news!
                  </h3>
                  <span
                    className={`text-sm font-semibold px-2 py-1 rounded-full ${
                      isUrgent
                        ? 'bg-red-500/30 text-red-300'
                        : 'bg-green-500/30 text-green-300'
                    }`}
                  >
                    {countdown}s
                  </span>
                </div>

                <p className="text-white font-semibold mb-1 text-sm sm:text-base">
                  A nearby provider at <span className="text-yellow-300">{facility.name}</span>{' '}
                  can see you now!
                </p>

                <p className="text-slate-300 text-xs sm:text-sm">
                  Accept this offer within {countdown} seconds to confirm your appointment.{' '}
                  <span className="text-slate-400">
                    {facility.distance} km away • Est. {facility.travelTime} min travel time
                  </span>
                </p>
              </div>
            </div>

            {/* Right: Action buttons */}
            <div className="flex gap-3 flex-shrink-0">
              <button
                onClick={onAccept}
                className="flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-lg transition-all duration-200 active:scale-95 shadow-lg hover:shadow-green-500/30 whitespace-nowrap text-sm sm:text-base"
              >
                <Check size={18} />
                <span className="hidden sm:inline">Accept</span>
              </button>

              <button
                onClick={onDecline}
                className="flex items-center gap-2 px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-all duration-200 active:scale-95 whitespace-nowrap text-sm sm:text-base"
              >
                <X size={18} />
                <span className="hidden sm:inline">Decline</span>
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4 w-full h-1.5 bg-slate-700/30 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${
                isUrgent
                  ? 'bg-red-500'
                  : 'bg-green-500'
              }`}
              style={{
                width: `${(countdown / 30) * 100}%`,
                boxShadow: isUrgent
                  ? '0 0 10px rgba(239, 68, 68, 0.5)'
                  : '0 0 10px rgba(34, 197, 94, 0.5)',
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotificationBanner
