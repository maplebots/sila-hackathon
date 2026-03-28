import React, { useContext, useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { CallContext } from '../App'
import CallCard from './CallCard'
import HealthWorkerPanel from './HealthWorkerPanel'
import PatientPhonePanel from './PatientPhonePanel'

function LiveCallDashboard() {
  const { calls, selectedCallId, selectCall, deselectCall } = useContext(CallContext)

  // Simulate call durations
  useEffect(() => {
    const interval = setInterval(() => {
      // Duration updates would happen here
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const selectedCall = selectedCallId ? calls.find(c => c.id === selectedCallId) : null

  const getTriageColor = (level) => {
    switch (level) {
      case 1:
        return '#ef4444'
      case 2:
        return '#f59e0b'
      case 3:
        return '#eab308'
      case 4:
        return '#10b981'
      default:
        return '#94a3b8'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-primary pt-6 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!selectedCall ? (
          // Grid view - all calls
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Active Calls</h2>
              <p className="text-slate-400">Monitoring 6 concurrent patient interactions</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {calls.map((call) => (
                <CallCard
                  key={call.id}
                  call={call}
                  onClick={() => selectCall(call.id)}
                  triageColor={getTriageColor(call.triageLevel)}
                />
              ))}
            </div>
          </>
        ) : (
          // Split view - selected call
          <div className="mb-8">
            <button
              onClick={deselectCall}
              className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-all duration-200"
            >
              <ArrowLeft size={18} />
              Back to Overview
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Health Worker Panel - 2/3 */}
              <div className="lg:col-span-2">
                <HealthWorkerPanel call={selectedCall} />
              </div>

              {/* Patient Phone Panel - 1/3 */}
              <div className="lg:col-span-1">
                <PatientPhonePanel call={selectedCall} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom call indicators bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-md border-t border-slate-700/50 px-4 py-3">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs text-slate-500 mb-3 ml-2">All Calls</p>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {calls.map((call) => (
              <button
                key={call.id}
                onClick={() => {
                  if (selectedCallId === call.id) {
                    deselectCall()
                  } else {
                    selectCall(call.id)
                  }
                }}
                className={`flex-shrink-0 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 border ${
                  selectedCallId === call.id
                    ? 'bg-blue-600 border-blue-500 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{
                      backgroundColor: getTriageColor(call.triageLevel),
                      boxShadow:
                        call.status === 'assessing' || call.status === 'connected'
                          ? `0 0 8px ${getTriageColor(call.triageLevel)}`
                          : 'none',
                    }}
                  ></div>
                  <span>{call.patientName.split(' ')[0]}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LiveCallDashboard
