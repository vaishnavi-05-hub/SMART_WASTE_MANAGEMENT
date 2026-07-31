import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Navigation, AlertTriangle, ShieldCheck, Users, RefreshCw, Send } from 'lucide-react';

// Custom Leaflet Icons for Low (Green), Medium (Orange), High (Red)
const createCustomIcon = (surgeLevel) => {
  let colorClass = '#2A9D8F'; // Green
  let shadowClass = 'rgba(42, 157, 143, 0.4)';
  if (surgeLevel === 'High Surge') {
    colorClass = '#E63946'; // Red
    shadowClass = 'rgba(230, 57, 70, 0.6)';
  } else if (surgeLevel === 'Medium Surge') {
    colorClass = '#F4A261'; // Orange
    shadowClass = 'rgba(244, 162, 97, 0.5)';
  }

  const svgIcon = `
    <svg width="36" height="46" viewBox="0 0 36 46" fill="none" xmlns="http://www.w3.org/2000/svg">
      <filter id="shadow" x="0" y="0" width="36" height="46" filterUnits="userSpaceOnUse">
        <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="${shadowClass}"/>
      </filter>
      <g filter="url(#shadow)">
        <path d="M18 2C9.71573 2 3 8.71573 3 17C3 27.25 18 42 18 42C18 42 33 27.25 33 17C33 8.71573 26.2843 2 18 2Z" fill="${colorClass}" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="18" cy="17" r="7" fill="#0F172A"/>
        <circle cx="18" cy="17" r="4" fill="${colorClass}"/>
      </g>
    </svg>
  `;

  return L.divIcon({
    html: svgIcon,
    className: 'custom-map-marker',
    iconSize: [36, 46],
    iconAnchor: [18, 46],
    popupAnchor: [0, -42]
  });
};

function ChangeMapView({ center }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, 12, { duration: 1.5 });
  }, [center, map]);
  return null;
}

export default function HotspotMap({ markets, onSelectMarketForPrediction, onOpenSupervisorForMarket }) {
  const [filterSurge, setFilterSurge] = useState('All');
  const vizagCenter = [17.7200, 83.3000];
  const [mapCenter, setMapCenter] = useState(vizagCenter);

  const filteredMarkets = markets.filter(m => {
    if (filterSurge === 'All') return true;
    return m.surgeStatus === filterSurge;
  });

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl p-4 my-6">
      {/* Map Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">GVMC Visakhapatnam Surge Hotspot Map</h2>
              <p className="text-xs text-slate-400">Real-time color-coded waste risk markers across all 15 wards</p>
            </div>
          </div>
        </div>

        {/* Surge Level Filters */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setFilterSurge('All')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              filterSurge === 'All'
                ? 'bg-cyan-600 text-white border-cyan-500 shadow'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            All Markets ({markets.length})
          </button>
          <button
            onClick={() => setFilterSurge('High Surge')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 ${
              filterSurge === 'High Surge'
                ? 'bg-rose-600 text-white border-rose-500 shadow'
                : 'bg-slate-950 text-rose-400 border-slate-800 hover:bg-rose-950/40'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            High Surge ({markets.filter(m => m.surgeStatus === 'High Surge').length})
          </button>
          <button
            onClick={() => setFilterSurge('Medium Surge')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 ${
              filterSurge === 'Medium Surge'
                ? 'bg-amber-600 text-white border-amber-500 shadow'
                : 'bg-slate-950 text-amber-400 border-slate-800 hover:bg-amber-950/40'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            Medium Surge ({markets.filter(m => m.surgeStatus === 'Medium Surge').length})
          </button>
          <button
            onClick={() => setFilterSurge('Low Surge')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 ${
              filterSurge === 'Low Surge'
                ? 'bg-emerald-600 text-white border-emerald-500 shadow'
                : 'bg-slate-950 text-emerald-400 border-slate-800 hover:bg-emerald-950/40'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Low Surge ({markets.filter(m => m.surgeStatus === 'Low Surge').length})
          </button>
          <button
            onClick={() => setMapCenter([17.7200, 83.3000])}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:text-white border border-slate-700 flex items-center gap-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Focus
          </button>
        </div>
      </div>

      {/* Leaflet Map Canvas */}
      <div className="h-[520px] rounded-xl overflow-hidden border border-slate-800 relative z-0 shadow-inner">
        <MapContainer
          center={vizagCenter}
          zoom={12}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%', backgroundColor: '#0f172a' }}
        >
          <ChangeMapView center={mapCenter} />
          {/* Dark modern OSM TileLayer */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {filteredMarkets.map((market) => (
            <Marker
              key={market.id}
              position={[market.lat, market.lng]}
              icon={createCustomIcon(market.surgeStatus)}
            >
              <Popup className="custom-leaflet-popup">
                <div className="p-3 max-w-xs text-slate-950">
                  {/* Badge & Title */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider bg-slate-900 text-cyan-300">
                      {market.ward} • {market.zone}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full text-white ${
                      market.surgeStatus === 'High Surge' ? 'bg-rose-600' :
                      market.surgeStatus === 'Medium Surge' ? 'bg-amber-600' : 'bg-emerald-600'
                    }`}>
                      {market.surgeStatus}
                    </span>
                  </div>

                  <h4 className="font-extrabold text-base text-slate-900 leading-tight mb-1">{market.name}</h4>
                  <p className="text-xs text-slate-600 mb-3 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500 inline" /> {market.location}
                  </p>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-2 bg-slate-100 p-2 rounded-lg text-xs mb-3 border border-slate-200">
                    <div>
                      <span className="text-slate-500 text-[10px] block font-semibold">VENDORS</span>
                      <span className="font-bold text-slate-800">{market.vendors} Units</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block font-semibold">DAILY WASTE</span>
                      <span className="font-bold text-slate-800">{market.avgDailyWasteKg} kg</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block font-semibold">DRAIN CONDITION</span>
                      <span className={`font-bold ${market.drainageCondition === 'Blocked' ? 'text-rose-600' : 'text-slate-800'}`}>
                        {market.drainageCondition}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-[10px] block font-semibold">SUPERVISOR</span>
                      <span className="font-bold text-slate-800">{market.supervisor.name}</span>
                    </div>
                  </div>

                  {/* Lat/Lng & Action Buttons */}
                  <div className="text-[10px] text-slate-500 mb-3 font-mono flex justify-between">
                    <span>Lat: {market.lat.toFixed(4)}</span>
                    <span>Lng: {market.lng.toFixed(4)}</span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <button
                      onClick={() => onSelectMarketForPrediction(market)}
                      className="w-full py-1.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 shadow"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Run AI Surge Prepositioning
                    </button>
                    <button
                      onClick={() => onOpenSupervisorForMarket(market)}
                      className="w-full py-1.5 bg-slate-900 hover:bg-slate-800 text-cyan-300 rounded-lg font-semibold text-xs flex items-center justify-center gap-1"
                    >
                      Open Supervisor Dashboard
                    </button>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Map Legend */}
      <div className="mt-4 flex flex-wrap items-center justify-between text-xs text-slate-400 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="font-semibold text-slate-300">Surge Legend:</span>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block shadow-sm"></span>
            <span>Low Surge (&lt; 1,200 kg)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-amber-500 inline-block shadow-sm"></span>
            <span>Medium Surge (1,200 - 2,200 kg)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500 inline-block shadow-sm"></span>
            <span>High Surge (&gt; 2,200 kg)</span>
          </div>
        </div>
        <div className="text-[11px] text-slate-500 font-mono">
          Interactive GVMC OpenStreetMap GIS Engine
        </div>
      </div>
    </div>
  );
}
