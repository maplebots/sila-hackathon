import React, { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { facilities } from '../data/facilities'

// Fix default marker icons for Leaflet + Vite
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const createCustomIcon = (color, isRecommended = false) => {
  const size = isRecommended ? 16 : 12
  const border = isRecommended ? 3 : 2
  const glow = isRecommended ? `0 0 12px ${color}80, 0 0 24px ${color}40` : `0 0 6px ${color}60`

  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border: ${border}px solid white;
      border-radius: 50%;
      box-shadow: ${glow};
      ${isRecommended ? 'animation: pulse 2s infinite;' : ''}
    "></div>`,
    iconSize: [size + border * 2, size + border * 2],
    iconAnchor: [(size + border * 2) / 2, (size + border * 2) / 2],
    popupAnchor: [0, -(size + border * 2) / 2],
  })
}

const facilityColors = {
  er: '#ef4444',
  hospital: '#f97316',
  upcc: '#eab308',
  clinic: '#3b82f6',
  pharmacy: '#10b981',
  virtual: '#8b5cf6',
}

function MapUpdater({ center }) {
  const map = useMap()
  useEffect(() => {
    if (center) {
      map.setView(center, 13, { animate: true })
    }
  }, [center, map])
  return null
}

function FacilityMap({ call, recommendedFacilityType }) {
  const mapRef = useRef(null)

  // Victoria, BC center
  const victoriaCenter = [48.4284, -123.3656]

  // Filter facilities based on triage level
  const getRelevantTypes = (triageLevel) => {
    switch (triageLevel) {
      case 1: return ['er', 'hospital']
      case 2: return ['er', 'hospital', 'upcc']
      case 3: return ['upcc', 'er', 'hospital']
      case 4: return ['clinic', 'upcc']
      case 5: return ['pharmacy', 'clinic', 'virtual']
      default: return ['er', 'hospital', 'upcc', 'clinic', 'pharmacy']
    }
  }

  const relevantTypes = call?.triageLevel ? getRelevantTypes(call.triageLevel) : Object.keys(facilityColors)
  const visibleFacilities = facilities.filter(f => relevantTypes.includes(f.type))
  const recommendedFacility = visibleFacilities.find(f => f.acceptingPatients && f.isOpen) || visibleFacilities[0]

  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden border border-slate-700/50">
      <MapContainer
        center={victoriaCenter}
        zoom={12}
        style={{ height: '100%', width: '100%', background: '#1e293b' }}
        zoomControl={false}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <MapUpdater center={victoriaCenter} />

        {visibleFacilities.map((facility) => {
          const isRec = recommendedFacility && facility.id === recommendedFacility.id
          const color = facilityColors[facility.type] || '#94a3b8'
          return (
            <Marker
              key={facility.id}
              position={[facility.lat, facility.lng]}
              icon={createCustomIcon(color, isRec)}
            >
              <Popup>
                <div style={{ color: '#e2e8f0', background: '#1e293b', padding: '8px', borderRadius: '8px', minWidth: '180px', margin: '-14px -20px' }}>
                  <div style={{ fontWeight: 700, fontSize: '13px', marginBottom: '4px' }}>
                    {isRec && <span style={{ color: '#eab308' }}>★ </span>}
                    {facility.name}
                  </div>
                  <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '6px' }}>{facility.address}</div>
                  <div style={{ display: 'flex', gap: '12px', fontSize: '11px' }}>
                    <span style={{ color: facility.currentWaitMinutes > 60 ? '#ef4444' : facility.currentWaitMinutes > 30 ? '#eab308' : '#22c55e' }}>
                      Wait: {facility.currentWaitMinutes} min
                    </span>
                    {facility.bedsAvailable != null && (
                      <span style={{ color: facility.bedsAvailable < 3 ? '#ef4444' : '#22c55e' }}>
                        Beds: {facility.bedsAvailable}/{facility.bedCapacity}
                      </span>
                    )}
                  </div>
                  {!facility.isOpen && <div style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>Currently Closed</div>}
                  {isRec && <div style={{ color: '#eab308', fontSize: '11px', marginTop: '4px', fontWeight: 600 }}>Recommended Facility</div>}
                </div>
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>

      {/* Legend overlay */}
      <div className="absolute bottom-3 left-3 z-[1000] bg-slate-900/90 border border-slate-700 rounded-lg p-2.5 text-xs space-y-1.5">
        {Object.entries(facilityColors)
          .filter(([type]) => relevantTypes.includes(type))
          .map(([type, color]) => (
            <div key={type} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
              <span className="text-slate-300 capitalize">
                {type === 'er' ? 'Emergency' : type === 'upcc' ? 'UPCC' : type}
              </span>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default FacilityMap
