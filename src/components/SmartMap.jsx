import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { gvmcWards } from '../data/gvmcOfficialData';
import { MapPin, Navigation, RefreshCw, ExternalLink } from 'lucide-react';

const createMapMarkerIcon = (riskLevel) => {
  let color = '#107C41'; // Green (Low)
  if (riskLevel === 'Very High') color = '#D9381E'; // Red
  else if (riskLevel === 'High') color = '#F4A261'; // Orange
  else if (riskLevel === 'Medium') color = '#E5A600'; // Yellow

  const svg = `
    <svg width="34" height="42" viewBox="0 0 34 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17 0C7.61116 0 0 7.61116 0 17C0 29.75 17 42 17 42C17 42 34 29.75 34 17C34 7.61116 26.3888 0 17 0Z" fill="${color}" stroke="#FFFFFF" stroke-width="2"/>
      <circle cx="17" cy="17" r="6" fill="#FFFFFF"/>
    </svg>
  `;

  return L.divIcon({
    html: svg,
    className: 'custom-map-pin',
    iconSize: [34, 42],
    iconAnchor: [17, 42],
    popupAnchor: [0, -38]
  });
};

function MapViewChanger({ center }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, 12, { duration: 1.2 });
  }, [center, map]);
  return null;
}

export default function SmartMap({ complaints }) {
  const vizagCenter = [17.7200, 83.3000];
  const [mapCenter, setMapCenter] = useState(vizagCenter);
  const [filterLevel, setFilterLevel] = useState('All');

  // Map Wards with Risk Levels
  const mappedLocations = gvmcWards.map((w, idx) => {
    let risk = 'Low';
    if (idx % 3 === 0) risk = 'Very High';
    else if (idx % 2 === 0) risk = 'High';
    else if (idx % 5 === 0) risk = 'Medium';

    return {
      ...w,
      riskLevel: risk,
      garbageAccumulation: risk === 'Very High' ? '88%' : risk === 'High' ? '72%' : risk === 'Medium' ? '54%' : '28%'
    };
  });

  const filtered = mappedLocations.filter(m => {
    if (filterLevel === 'All') return true;
    return m.riskLevel === filterLevel;
  });

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Navigation className="w-5 h-5 text-gvmc-navy" />
            GVMC Visakhapatnam Smart Waste Hotspots & Complaint Map
          </h2>
          <p className="text-xs text-slate-500">Color-coded garbage accumulation markers across municipal ward divisions</p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <button
            onClick={() => setFilterLevel('All')}
            className={`px-3 py-1.5 rounded-lg font-semibold border ${filterLevel === 'All' ? 'bg-gvmc-navy text-white' : 'bg-slate-100 text-slate-700'}`}
          >
            All Wards ({mappedLocations.length})
          </button>
          <button
            onClick={() => setFilterLevel('Very High')}
            className={`px-3 py-1.5 rounded-lg font-semibold border flex items-center gap-1 ${filterLevel === 'Very High' ? 'bg-rose-600 text-white' : 'bg-rose-50 text-rose-700'}`}
          >
            🔴 Very High (&gt;80%)
          </button>
          <button
            onClick={() => setFilterLevel('High')}
            className={`px-3 py-1.5 rounded-lg font-semibold border flex items-center gap-1 ${filterLevel === 'High' ? 'bg-amber-600 text-white' : 'bg-amber-50 text-amber-700'}`}
          >
            🟠 High (60-80%)
          </button>
          <button
            onClick={() => setFilterLevel('Medium')}
            className={`px-3 py-1.5 rounded-lg font-semibold border flex items-center gap-1 ${filterLevel === 'Medium' ? 'bg-yellow-500 text-slate-950' : 'bg-yellow-50 text-yellow-800'}`}
          >
            🟡 Medium (40-60%)
          </button>
          <button
            onClick={() => setFilterLevel('Low')}
            className={`px-3 py-1.5 rounded-lg font-semibold border flex items-center gap-1 ${filterLevel === 'Low' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700'}`}
          >
            🟢 Low (&lt;40%)
          </button>
        </div>
      </div>

      {/* Map Canvas */}
      <div className="h-[480px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 relative z-0">
        <MapContainer
          center={vizagCenter}
          zoom={12}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          <MapViewChanger center={mapCenter} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {filtered.map(loc => (
            <Marker
              key={loc.id}
              position={[loc.lat, loc.lng]}
              icon={createMapMarkerIcon(loc.riskLevel)}
            >
              <Popup>
                <div className="p-2 max-w-xs text-xs space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-slate-900">{loc.name}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold text-white ${
                      loc.riskLevel === 'Very High' ? 'bg-rose-600' :
                      loc.riskLevel === 'High' ? 'bg-amber-600' : 'bg-emerald-600'
                    }`}>
                      {loc.riskLevel}
                    </span>
                  </div>

                  <div className="text-slate-600">Garbage Accumulation: <strong>{loc.garbageAccumulation}</strong></div>
                  <div className="text-slate-600">Inspector: <strong>{loc.inspector}</strong> ({loc.phone})</div>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${loc.lat},${loc.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-gvmc-navy hover:underline pt-1"
                  >
                    Open Google Maps Directions <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
