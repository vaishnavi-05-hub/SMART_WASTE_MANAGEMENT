import React, { useState, useEffect } from 'react';
import { Search, Cpu, Sparkles, CloudRain, Thermometer, Droplets, Users, Trash2, ShieldAlert, Waves, Bug, MessageSquareWarning, Calendar } from 'lucide-react';

export default function PredictionForm({ markets, selectedMarket, onSelectMarket, onSubmitPrediction, isPredicting }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Form Fields State
  const [formData, setFormData] = useState({
    marketName: '',
    rainfall: '14.5',
    temp: '29.5',
    humidity: '78',
    crowdDensity: 'High',
    wasteGenerated: '1800',
    diseaseReports: '2',
    waterLogging: 'No',
    drainageCondition: 'Fair',
    mosquitoCount: '35',
    complaints: '4',
    isFestival: 'Yes'
  });

  // Sync form when selected market changes
  useEffect(() => {
    if (selectedMarket) {
      setFormData(prev => ({
        ...prev,
        marketName: selectedMarket.name,
        wasteGenerated: selectedMarket.avgDailyWasteKg.toString(),
        drainageCondition: selectedMarket.drainageCondition,
        waterLogging: selectedMarket.waterLoggingRisk === 'High' ? 'Yes' : 'No'
      }));
      setSearchTerm(selectedMarket.name);
    } else if (markets && markets.length > 0) {
      onSelectMarket(markets[0]);
    }
  }, [selectedMarket, markets]);

  const filteredMarkets = markets.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.ward.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectMarketOption = (market) => {
    onSelectMarket(market);
    setSearchTerm(market.name);
    setDropdownOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitPrediction(formData);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
      {/* Glow highlight header */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 text-cyan-400">
          <Cpu className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white tracking-wide">GVMC AI Waste Surge & Resource Predictor</h2>
          <p className="text-xs text-slate-400">Select market and enter live environmental/crowd factors for prepositioning analysis</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Market Searchable Dropdown */}
        <div className="relative">
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            Select GVMC Market Location <span className="text-rose-400">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setDropdownOpen(true);
              }}
              onFocus={() => setDropdownOpen(true)}
              placeholder="Search MVP Colony, Gajuwaka, Maddilapalem..."
              className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 shadow-inner"
              required
            />
            <div className="absolute right-3 top-3.5 text-xs text-slate-400 font-semibold pointer-events-none">
              15 Markets
            </div>
          </div>

          {/* Search Dropdown list */}
          {dropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-slate-950 border border-slate-700 rounded-xl max-h-60 overflow-y-auto z-50 shadow-2xl divide-y divide-slate-800">
              {filteredMarkets.length > 0 ? (
                filteredMarkets.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => handleSelectMarketOption(m)}
                    className="p-3 hover:bg-slate-800/80 cursor-pointer transition-colors flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-sm text-slate-200">{m.name}</div>
                      <div className="text-xs text-slate-400">{m.ward} • {m.zone}</div>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full text-white ${
                      m.surgeStatus === 'High Surge' ? 'bg-rose-600' :
                      m.surgeStatus === 'Medium Surge' ? 'bg-amber-600' : 'bg-emerald-600'
                    }`}>
                      {m.surgeStatus}
                    </span>
                  </div>
                ))
              ) : (
                <div className="p-3 text-xs text-slate-400 text-center">No matching markets found</div>
              )}
            </div>
          )}
        </div>

        {/* 10 Manual Environmental & Crowd Input Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
          
          {/* Rainfall */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
              <CloudRain className="w-3.5 h-3.5 text-blue-400" />
              Rainfall (mm)
            </label>
            <input
              type="number"
              step="0.1"
              name="rainfall"
              value={formData.rainfall}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
              required
            />
          </div>

          {/* Temp */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
              <Thermometer className="w-3.5 h-3.5 text-amber-400" />
              Temperature (°C)
            </label>
            <input
              type="number"
              step="0.1"
              name="temp"
              value={formData.temp}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
              required
            />
          </div>

          {/* Humidity */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
              <Droplets className="w-3.5 h-3.5 text-cyan-400" />
              Humidity (%)
            </label>
            <input
              type="number"
              name="humidity"
              value={formData.humidity}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
              required
            />
          </div>

          {/* Crowd Density */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-purple-400" />
              Crowd Density
            </label>
            <select
              name="crowdDensity"
              value={formData.crowdDensity}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500 cursor-pointer"
            >
              <option value="Low">Low Density</option>
              <option value="Medium">Medium Density</option>
              <option value="High">High Crowd Surge</option>
              <option value="Extreme">Extreme Peak Festivity</option>
            </select>
          </div>

          {/* Waste Generated Baseline */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
              <Trash2 className="w-3.5 h-3.5 text-emerald-400" />
              Waste Baseline (kg)
            </label>
            <input
              type="number"
              name="wasteGenerated"
              value={formData.wasteGenerated}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
              required
            />
          </div>

          {/* Disease Reports */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
              Disease/Epidemic Reports
            </label>
            <input
              type="number"
              name="diseaseReports"
              value={formData.diseaseReports}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
              required
            />
          </div>

          {/* Water Logging */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
              <Waves className="w-3.5 h-3.5 text-blue-400" />
              Water Logging Status
            </label>
            <select
              name="waterLogging"
              value={formData.waterLogging}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500 cursor-pointer"
            >
              <option value="No">No Logging</option>
              <option value="Yes">Moderate Logging</option>
              <option value="Severe">Severe Submersion</option>
            </select>
          </div>

          {/* Drainage Condition */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
              <Waves className="w-3.5 h-3.5 text-yellow-400" />
              Drainage Condition
            </label>
            <select
              name="drainageCondition"
              value={formData.drainageCondition}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500 cursor-pointer"
            >
              <option value="Good">Good Drains</option>
              <option value="Fair">Fair Flow</option>
              <option value="Blocked">Blocked / Clogged</option>
            </select>
          </div>

          {/* Mosquito Count */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
              <Bug className="w-3.5 h-3.5 text-amber-500" />
              Mosquito Vector Index
            </label>
            <input
              type="number"
              name="mosquitoCount"
              value={formData.mosquitoCount}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
              required
            />
          </div>

          {/* Recent Complaints */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
              <MessageSquareWarning className="w-3.5 h-3.5 text-pink-400" />
              Citizen Complaints Logged
            </label>
            <input
              type="number"
              name="complaints"
              value={formData.complaints}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
              required
            />
          </div>

          {/* Festival Status */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              Weekly Festival / Event
            </label>
            <select
              name="isFestival"
              value={formData.isFestival}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500 cursor-pointer"
            >
              <option value="Yes">Yes (Festival / Weekly Market Day)</option>
              <option value="No">No (Regular Day)</option>
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isPredicting}
          className="w-full py-4 px-6 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold text-base rounded-xl shadow-xl shadow-cyan-900/30 transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-[0.99]"
        >
          <Sparkles className={`w-5 h-5 ${isPredicting ? 'animate-spin' : ''}`} />
          {isPredicting ? 'Running Neural Regression Model...' : 'Calculate AI Surge Risk & Preposition Resources'}
        </button>
      </form>
    </div>
  );
}
