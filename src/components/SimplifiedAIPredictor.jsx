import React, { useState } from 'react';
import { gvmcWards } from '../data/gvmcOfficialData';
import { 
  Building2, Users, Trash2, Calendar, ShoppingBag, School, Stethoscope, 
  Palmtree, AlertTriangle, CheckCircle2, Truck, Sparkles, RefreshCw, BarChart3
} from 'lucide-react';

export default function SimplifiedAIPredictor() {
  const [ward, setWard] = useState(gvmcWards[0].name);
  const [areaType, setAreaType] = useState('Market');
  const [populationLevel, setPopulationLevel] = useState('High');
  const [footfall, setFootfall] = useState('High');
  const [garbageType, setGarbageType] = useState('Mixed');
  const [isFestival, setIsFestival] = useState('Yes');
  const [nearMarket, setNearMarket] = useState('Yes');
  const [nearSchool, setNearSchool] = useState('Yes');
  const [nearHospital, setNearHospital] = useState('No');
  const [nearTourist, setNearTourist] = useState('No');
  const [complaintLevel, setComplaintLevel] = useState('High');

  const [prediction, setPrediction] = useState(null);
  const [calculating, setCalculating] = useState(false);

  const handlePredict = (e) => {
    e.preventDefault();
    setCalculating(true);

    setTimeout(() => {
      // Calculate waste metrics based on simple inputs
      let baseWasteTons = areaType === 'Market' ? 2.8 : 1.2;
      if (populationLevel === 'High') baseWasteTons *= 1.4;
      if (footfall === 'High') baseWasteTons *= 1.3;
      if (isFestival === 'Yes') baseWasteTons *= 1.5;
      if (nearMarket === 'Yes') baseWasteTons *= 1.2;
      if (nearSchool === 'Yes') baseWasteTons *= 1.1;
      if (nearTourist === 'Yes') baseWasteTons *= 1.25;

      const wasteTons = baseWasteTons.toFixed(1);
      const wasteKg = Math.round(baseWasteTons * 1000);

      let wasteLevel = 'Medium';
      let riskLevel = 'Medium Risk';
      let riskPercentage = 55;

      if (baseWasteTons >= 3.5) {
        wasteLevel = 'Very High';
        riskLevel = 'Very High Risk';
        riskPercentage = 92;
      } else if (baseWasteTons >= 2.2) {
        wasteLevel = 'High';
        riskLevel = 'High Risk';
        riskPercentage = 75;
      } else if (baseWasteTons <= 1.2) {
        wasteLevel = 'Low';
        riskLevel = 'Low Risk';
        riskPercentage = 25;
      }

      const workers = Math.max(4, Math.round(wasteKg / 250));
      const vehicles = Math.max(1, Math.ceil(wasteKg / 1200));
      const binCapacity = `${Math.ceil(wasteKg / 300)} Bins of 1100L Capacity`;
      const cleaningFrequency = baseWasteTons >= 2.5 ? "3 Rounds Per Day (Every 4 Hours)" : "2 Rounds Per Day";

      setPrediction({
        ward,
        wasteTons,
        wasteKg,
        wasteLevel,
        riskLevel,
        riskPercentage,
        workers,
        vehicles,
        binCapacity,
        cleaningFrequency
      });
      setCalculating(false);
    }, 400);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="p-3 bg-gvmc-navy/10 text-gvmc-navy rounded-xl">
          <BarChart3 className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">GVMC Smart Waste Generation Forecast</h2>
          <p className="text-xs text-slate-500">Non-technical municipal estimation form for ward resource planning</p>
        </div>
      </div>

      <form onSubmit={handlePredict} className="space-y-4 text-xs">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          
          {/* Ward */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Select Area / Ward *</label>
            <select
              value={ward}
              onChange={(e) => setWard(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
            >
              {gvmcWards.map(w => (
                <option key={w.id} value={w.name}>{w.name} ({w.zone})</option>
              ))}
            </select>
          </div>

          {/* Area Type */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Area Type</label>
            <select
              value={areaType}
              onChange={(e) => setAreaType(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
            >
              <option value="Market">Market / Commercial Zone</option>
              <option value="Residential">Residential Colony</option>
              <option value="Industrial">Industrial Zone</option>
              <option value="Coastal">Coastal / Tourist Spot</option>
            </select>
          </div>

          {/* Population Level */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Population Level</label>
            <select
              value={populationLevel}
              onChange={(e) => setPopulationLevel(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
            >
              <option value="Low">Low Population</option>
              <option value="Medium">Medium Density</option>
              <option value="High">High Population Density</option>
            </select>
          </div>

          {/* Footfall */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Daily Footfall</label>
            <select
              value={footfall}
              onChange={(e) => setFootfall(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
            >
              <option value="Low">Low Footfall</option>
              <option value="Medium">Moderate Footfall</option>
              <option value="High">Heavy Crowd Surge</option>
            </select>
          </div>

          {/* Garbage Type */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Primary Garbage Type</label>
            <select
              value={garbageType}
              onChange={(e) => setGarbageType(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
            >
              <option value="Wet">Wet / Organic Food Waste</option>
              <option value="Dry">Dry / Packaging Waste</option>
              <option value="Mixed">Mixed Waste</option>
            </select>
          </div>

          {/* Festival */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Festival / Market Day?</label>
            <select
              value={isFestival}
              onChange={(e) => setIsFestival(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
            >
              <option value="Yes">Yes (Festival / Special Event)</option>
              <option value="No">No (Regular Day)</option>
            </select>
          </div>

          {/* Nearby Market */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Nearby Market?</label>
            <select
              value={nearMarket}
              onChange={(e) => setNearMarket(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          {/* Nearby School */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Nearby School / College?</label>
            <select
              value={nearSchool}
              onChange={(e) => setNearSchool(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          {/* Recent Complaint Count */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Recent Citizen Complaints</label>
            <select
              value={complaintLevel}
              onChange={(e) => setComplaintLevel(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
            >
              <option value="Low">Low Complaints</option>
              <option value="Medium">Moderate Complaints</option>
              <option value="High">Frequent Complaints</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={calculating}
          className="w-full py-3 bg-gvmc-navy hover:bg-gvmc-darkblue text-white font-extrabold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 uppercase tracking-wider"
        >
          <Sparkles className="w-4 h-4 text-gvmc-gold" />
          {calculating ? 'Calculating Estimation...' : 'Calculate Waste Generation & Resource Allocation'}
        </button>
      </form>

      {/* Prediction Output Card */}
      {prediction && (
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <span className="text-xs font-bold text-gvmc-navy uppercase">{prediction.ward}</span>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Municipal Resource Allocation Result</h3>
            </div>

            <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase ${
              prediction.wasteLevel === 'Very High' ? 'bg-rose-100 text-rose-800 border border-rose-300' :
              prediction.wasteLevel === 'High' ? 'bg-amber-100 text-amber-800 border border-amber-300' : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
            }`}>
              {prediction.wasteLevel} Waste Surge
            </span>
          </div>

          {/* Simple Progress Bar */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span>Risk Level Index</span>
              <span>{prediction.riskPercentage}% ({prediction.riskLevel})</span>
            </div>
            <div className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-700 ${
                  prediction.riskPercentage >= 75 ? 'bg-rose-600' : prediction.riskPercentage >= 50 ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${prediction.riskPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
            <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 block">ESTIMATED WASTE</span>
              <span className="text-lg font-extrabold text-gvmc-navy dark:text-cyan-400">{prediction.wasteTons} Tons</span>
              <span className="text-[10px] text-slate-400 block">({prediction.wasteKg} kg)</span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 block">SUGGESTED WORKERS</span>
              <span className="text-lg font-extrabold text-slate-900 dark:text-white">{prediction.workers} Staff</span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 block">COLLECTION VEHICLES</span>
              <span className="text-lg font-extrabold text-slate-900 dark:text-white">{prediction.vehicles} Trucks</span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 block">CLEANING FREQUENCY</span>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{prediction.cleaningFrequency}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
