import React, { useState, useEffect, useContext } from 'react'
import { Check, MapPin, Clock, AlertCircle, ArrowRight } from 'lucide-react'
import { CallContext } from '../App'
import NotificationBanner from './NotificationBanner'

function PostTriageScreen({ data }) {
  const { returnToDashboard } = useContext(CallContext)
  const [showNotification, setShowNotification] = useState(true)
  const [notificationCountdown, setNotificationCountdown] = useState(30)

  useEffect(() => {
    if (!showNotification || notificationCountdown <= 0) return

    const interval = setInterval(() => {
      setNotificationCountdown(c => c - 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [showNotification, notificationCountdown])

  useEffect(() => {
    if (notificationCountdown === 0) {
      setShowNotification(false)
    }
  }, [notificationCountdown])

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl">Loading triage results...</p>
        </div>
      </div>
    )
  }

  const call = data // Contains patient and triage info
  const recommendedFacility = {
    name: 'Royal Jubilee Hospital',
    type: 'Emergency Department',
    distance: 2.3,
    travelTime: 8,
    estimatedWait: 12,
  }

  return (
    <div className="min-h-screen bg-gradient-primary pt-6 pb-20">
      {/* Notification Banner */}
      {showNotification && (
        <NotificationBanner
          facility={recommendedFacility}
          countdown={notificationCountdown}
          onAccept={() => {
            setShowNotification(false)
            // Handle acceptance
          }}
          onDecline={() => setShowNotification(false)}
        />
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header section */}
        <div className="mb-8">
          <button
            onClick={returnToDashboard}
            className="mb-6 px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-all duration-200"
          >
            ← Back to Dashboard
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Triage Summary Card */}
            <div className="card p-8 bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">Triage Complete</h1>
                  <p className="text-slate-400">Assessment Summary</p>
                </div>
                <div className="w-14 h-14 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center">
                  <Check size={28} className="text-green-400" />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs text-slate-400 mb-1">Patient</p>
                  <p className="text-lg font-semibold text-white">{call.patientName}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Age</p>
                    <p className="font-medium text-white">{call.age} years</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Chief Complaint</p>
                    <p className="font-medium text-white text-sm">{call.chiefComplaint}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-700">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Triage Level</span>
                    <div className="flex items-center gap-3">
                      <span
                        className="text-3xl font-bold"
                        style={{
                          color: [
                            '#ef4444',
                            '#f59e0b',
                            '#eab308',
                            '#06b6d4',
                            '#10b981',
                          ][call.triageLevel - 1],
                        }}
                      >
                        {call.triageLevel}
                      </span>
                      <span className="text-white font-semibold">
                        {
                          [
                            'Resuscitation',
                            'Emergent',
                            'Urgent',
                            'Semi-Urgent',
                            'Non-Urgent',
                          ][call.triageLevel - 1]
                        }
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommended Care Card */}
            <div className="card p-8 bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border-amber-700/50">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-yellow-300 mb-1">Recommended Care</h2>
                  <p className="text-slate-400">Optimal routing for your condition</p>
                </div>
              </div>

              <div className="space-y-5">
                <div className="p-4 rounded-lg bg-slate-900/50 border border-amber-700/40">
                  <p className="text-xs text-amber-300 font-semibold uppercase tracking-wide mb-2">
                    Healthcare Facility
                  </p>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {recommendedFacility.name}
                  </h3>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <AlertCircle size={18} className="text-amber-400 flex-shrink-0" />
                      <span>{recommendedFacility.type}</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <MapPin size={18} className="text-amber-400 flex-shrink-0" />
                      <span>{recommendedFacility.distance} km away</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <Clock size={18} className="text-amber-400 flex-shrink-0" />
                      <span>Est. {recommendedFacility.travelTime} min travel time</span>
                    </div>
                  </div>

                  <div className="mt-4 p-3 rounded-lg bg-blue-900/30 border border-blue-700/30">
                    <p className="text-sm text-blue-300 font-medium">
                      Estimated wait: {recommendedFacility.estimatedWait} minutes
                    </p>
                  </div>
                </div>

                <button className="w-full px-4 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-slate-900 font-bold rounded-lg transition-all duration-200 flex items-center justify-center gap-2">
                  <span>Accept Recommendation</span>
                  <ArrowRight size={18} />
                </button>

                <button className="w-full px-4 py-3 bg-slate-700/50 hover:bg-slate-700 text-white font-semibold rounded-lg transition-all duration-200">
                  View Other Facilities
                </button>
              </div>
            </div>
          </div>

          {/* Detailed Information Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Assessment Details */}
            <div className="card p-6">
              <h3 className="text-xl font-bold text-white mb-4">Assessment Details</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-700/30">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">Identity Verified</p>
                    <p className="text-xs text-slate-400 mt-1">
                      Health card {call.healthCardNumber} validated
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-700/30">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">Symptoms Documented</p>
                    <p className="text-xs text-slate-400 mt-1">{call.chiefComplaint}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-700/30">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">
                      Medical History Reviewed
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {call.conditions.length} condition
                      {call.conditions.length !== 1 ? 's' : ''},{' '}
                      {call.medications.length} medication
                      {call.medications.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-700/30">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">Triage Decision Made</p>
                    <p className="text-xs text-slate-400 mt-1">
                      Level {call.triageLevel} - Appropriate routing determined
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="card p-6">
              <h3 className="text-xl font-bold text-white mb-4">Next Steps</h3>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">
                      Accept Recommended Facility
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Confirm your acceptance of the recommended care facility
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">Receive Confirmation</p>
                    <p className="text-xs text-slate-400 mt-1">
                      Get appointment time and travel directions
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">Travel to Facility</p>
                    <p className="text-xs text-slate-400 mt-1">
                      Proceed to the healthcare facility with your health card
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                    4
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">Check In</p>
                    <p className="text-xs text-slate-400 mt-1">
                      Present your health card at the reception desk
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Alternative Facilities */}
          <div className="card p-6">
            <h3 className="text-xl font-bold text-white mb-4">Alternative Facilities</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  name: 'Victoria General Hospital',
                  type: 'Emergency Department',
                  distance: 3.1,
                  wait: 18,
                },
                {
                  name: 'Beacon Hill Urgent Care',
                  type: 'Urgent Care Center',
                  distance: 1.8,
                  wait: 8,
                },
              ].map((facility, index) => (
                <button
                  key={index}
                  className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-slate-600 hover:bg-slate-800/80 transition-all duration-200 text-left"
                >
                  <p className="font-semibold text-white">{facility.name}</p>
                  <p className="text-xs text-slate-400 mt-1">{facility.type}</p>
                  <div className="flex justify-between mt-3 text-xs">
                    <span className="text-slate-400">{facility.distance} km</span>
                    <span className="text-amber-300 font-medium">{facility.wait} min wait</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostTriageScreen
