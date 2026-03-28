import React, { useMemo } from 'react'
import { MapPin, Clock, Bed, Star } from 'lucide-react'
import { facilities } from '../data/facilities'

function FacilityList({ triageLevel }) {
  // Map triage level to relevant facility types
  const getRelevantTypes = (level) => {
    switch (level) {
      case 1: return ['er', 'hospital']
      case 2: return ['er', 'hospital', 'upcc']
      case 3: return ['upcc', 'er', 'hospital']
      case 4: return ['clinic', 'upcc']
      case 5: return ['pharmacy', 'clinic', 'virtual']
      default: return ['er', 'hospital', 'upcc', 'clinic', 'pharmacy', 'virtual']
    }
  }

  const relevantTypes = getRelevantTypes(triageLevel)

  const relevantFacilities = useMemo(() => {
    return facilities
      .filter(f => relevantTypes.includes(f.type) && f.isOpen)
      .sort((a, b) => {
        // Accepting patients first, then by wait time
        if (a.acceptingPatients && !b.acceptingPatients) return -1
        if (!a.acceptingPatients && b.acceptingPatients) return 1
        return a.currentWaitMinutes - b.currentWaitMinutes
      })
  }, [triageLevel])

  const getTypeColor = (type) => {
    const colors = {
      er: { bg: 'bg-red-900/20', text: 'text-red-300', border: 'border-red-700/30', label: 'Emergency' },
      hospital: { bg: 'bg-orange-900/20', text: 'text-orange-300', border: 'border-orange-700/30', label: 'Hospital' },
      upcc: { bg: 'bg-yellow-900/20', text: 'text-yellow-300', border: 'border-yellow-700/30', label: 'UPCC' },
      clinic: { bg: 'bg-blue-900/20', text: 'text-blue-300', border: 'border-blue-700/30', label: 'Clinic' },
      pharmacy: { bg: 'bg-green-900/20', text: 'text-green-300', border: 'border-green-700/30', label: 'Pharmacy' },
      virtual: { bg: 'bg-purple-900/20', text: 'text-purple-300', border: 'border-purple-700/30', label: 'Virtual' },
    }
    return colors[type] || colors.clinic
  }

  const getCapacityPercent = (f) => {
    if (!f.bedCapacity || !f.bedsAvailable) return 0
    return Math.round(((f.bedCapacity - f.bedsAvailable) / f.bedCapacity) * 100)
  }

  const getCapacityColor = (percent) => {
    if (percent < 50) return '#10b981'
    if (percent < 75) return '#f59e0b'
    return '#ef4444'
  }

  return (
    <div className="flex flex-col h-full">
      <div className="text-sm text-slate-400 mb-4">
        Showing {relevantFacilities.length} facilities for Triage Level {triageLevel || '—'}
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2">
        {relevantFacilities.length > 0 ? (
          relevantFacilities.map((facility, index) => {
            const typeColor = getTypeColor(facility.type)
            const capacityPercent = getCapacityPercent(facility)
            const capacityColor = getCapacityColor(capacityPercent)
            const isRecommended = index === 0

            return (
              <button
                key={facility.id}
                className={`w-full text-left p-4 rounded-lg transition-all duration-200 hover:scale-[1.02] transform ${
                  isRecommended
                    ? 'border-2 border-yellow-500 bg-slate-700/50'
                    : 'border border-slate-700/50 bg-slate-800/30 hover:bg-slate-800/50'
                }`}
                style={isRecommended ? { boxShadow: '0 0 15px rgba(234, 179, 8, 0.3)' } : {}}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-semibold text-white text-sm">{facility.name}</h4>
                      {isRecommended && (
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-yellow-500/20 border border-yellow-600/40">
                          <Star size={12} className="text-yellow-400 fill-yellow-400" />
                          <span className="text-xs text-yellow-300 font-medium">Recommended</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs px-1.5 py-0.5 rounded ${typeColor.bg} ${typeColor.text}`}>
                        {typeColor.label}
                      </span>
                      {!facility.acceptingPatients && (
                        <span className="text-xs px-1.5 py-0.5 rounded bg-red-900/30 text-red-400">Not Accepting</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <Clock size={14} className="text-slate-500" />
                      <span className="text-xs text-slate-400">Wait</span>
                    </div>
                    <p className={`text-sm font-semibold ${facility.currentWaitMinutes > 60 ? 'text-red-400' : facility.currentWaitMinutes > 30 ? 'text-yellow-400' : 'text-green-400'}`}>
                      {facility.type === 'virtual' ? 'Now' : facility.currentWaitMinutes === 0 ? 'Schedule' : `${facility.currentWaitMinutes}m`}
                    </p>
                  </div>

                  {facility.bedCapacity ? (
                    <div>
                      <div className="flex items-center gap-1 mb-1">
                        <Bed size={14} className="text-slate-500" />
                        <span className="text-xs text-slate-400">Available</span>
                      </div>
                      <p className={`text-sm font-semibold ${facility.bedsAvailable < 3 ? 'text-red-400' : 'text-green-400'}`}>
                        {facility.bedsAvailable}/{facility.bedCapacity}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <span className="text-xs text-slate-400 block mb-1">Type</span>
                      <span className="text-sm font-semibold text-slate-300">{typeColor.label}</span>
                    </div>
                  )}

                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <MapPin size={14} className="text-slate-500" />
                      <span className="text-xs text-slate-400">Phone</span>
                    </div>
                    <p className="text-xs font-medium text-slate-300">{facility.phone || '—'}</p>
                  </div>
                </div>

                {facility.bedCapacity > 0 && (
                  <div className="w-full h-1.5 bg-slate-700/30 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${capacityPercent}%`,
                        backgroundColor: capacityColor,
                        boxShadow: `0 0 8px ${capacityColor}80`,
                      }}
                    />
                  </div>
                )}
              </button>
            )
          })
        ) : (
          <div className="flex items-center justify-center h-32 text-slate-500 text-sm">
            <p>No facilities match this triage level</p>
          </div>
        )}
      </div>

      <div className="border-t border-slate-700/50 mt-4 pt-4">
        <p className="text-xs text-slate-500">Wait times updated every 5 minutes. Availability varies.</p>
      </div>
    </div>
  )
}

export default FacilityList
