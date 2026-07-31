import React from 'react';
import { 
  ShieldCheck, AlertTriangle, Clock, Users, Truck, Trash2, 
  Wind, Droplet, Stethoscope, QrCode, FileText, ArrowRight, CheckCircle, Zap
} from 'lucide-react';

export default function PredictionResultsCard({ prediction, onGenerateQR, onOpenSupervisor, onDownloadPDF }) {
  if (!prediction) return null;

  const {
    marketName, ward, predictedWasteKg, riskScore, surgeLevel,
    confidence, priority, estimatedResponseTime, suggestedActions, resources
  } = prediction;

  const getSurgeBadgeColor = () => {
    if (surgeLevel === 'High Surge') return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
    if (surgeLevel === 'Medium Surge') return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
    return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
  };

  const getRiskScoreColor = () => {
    if (riskScore >= 70) return 'stroke-rose-500 text-rose-500';
    if (riskScore >= 45) return 'stroke-amber-500 text-amber-500';
    return 'stroke-emerald-500 text-emerald-500';
  };

  return (
    <div className="bg-slate-900 border border-cyan-500/30 rounded-2xl p-6 shadow-2xl space-y-6 my-6 relative overflow-hidden">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`px-2.5 py-0.5 rounded-md border text-xs font-bold uppercase tracking-wider ${getSurgeBadgeColor()}`}>
              {surgeLevel}
            </span>
            <span className="text-xs text-slate-400 font-mono">Confidence: {confidence}</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white">{marketName} — AI Prepositioning Plan</h2>
          <p className="text-xs text-slate-400">{ward} • Visakhapatnam Municipal Corporation Zone</p>
        </div>

        {/* Action Buttons Header */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={onGenerateQR}
            className="px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-bold text-xs rounded-xl shadow flex items-center gap-2 transition-all transform active:scale-95"
          >
            <QrCode className="w-4 h-4" />
            Generate Supervisor QR
          </button>
          <button
            onClick={onDownloadPDF}
            className="px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/40 font-bold text-xs rounded-xl flex items-center gap-2 transition-all"
          >
            <FileText className="w-4 h-4" />
            Download Report
          </button>
          <button
            onClick={onOpenSupervisor}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow"
          >
            <span>Supervisor Portal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Risk Score Ring Card */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex items-center gap-4">
          <div className="relative w-20 h-20 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className={`transition-all duration-1000 ${getRiskScoreColor()}`}
                strokeDasharray={`${riskScore}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-xl font-extrabold text-white">{riskScore}</span>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">AI Risk Index</h4>
            <div className="text-lg font-bold text-white mt-0.5">
              {riskScore >= 70 ? 'CRITICAL RISK' : riskScore >= 45 ? 'MODERATE SURGE' : 'LOW RISK'}
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Multi-factor regression evaluation</p>
          </div>
        </div>

        {/* Waste Surge Volume */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Predicted Waste Volume</span>
            <div className="text-3xl font-extrabold text-cyan-400 mt-1">{predictedWasteKg.toLocaleString()} <span className="text-sm text-slate-400">kg</span></div>
            <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
              <Zap className="w-3 h-3" /> +{(predictedWasteKg * 0.18).toFixed(0)} kg surge volume expected
            </p>
          </div>
        </div>

        {/* Priority & Response Time */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Priority & Target Response</span>
            <div className="flex items-center gap-2 mt-1">
              <span className={`px-2.5 py-0.5 rounded text-xs font-extrabold ${
                priority === 'High' ? 'bg-rose-500 text-white' : priority === 'Medium' ? 'bg-amber-500 text-slate-950' : 'bg-emerald-500 text-white'
              }`}>
                {priority} PRIORITY
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-2 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-cyan-400" /> Target SLA: {estimatedResponseTime}
            </p>
          </div>
        </div>
      </div>

      {/* Prepositioning Resource Allocator Cards */}
      <div>
        <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-2">
          <Truck className="w-4 h-4 text-cyan-400" />
          AI Prepositioning Resource Recommendations
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {/* Workers */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
            <Users className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
            <div className="text-xl font-extrabold text-white">{resources.workers}</div>
            <div className="text-[11px] text-slate-400 font-medium mt-0.5">Sanitation Workers</div>
          </div>

          {/* Trucks */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
            <Truck className="w-5 h-5 text-blue-400 mx-auto mb-1" />
            <div className="text-xl font-extrabold text-white">{resources.trucks}</div>
            <div className="text-[11px] text-slate-400 font-medium mt-0.5">Compactor Trucks</div>
          </div>

          {/* Bins */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
            <Trash2 className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
            <div className="text-xl font-extrabold text-white">{resources.bins}</div>
            <div className="text-[11px] text-slate-400 font-medium mt-0.5">240L Extra Bins</div>
          </div>

          {/* Fogging */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
            <Wind className="w-5 h-5 text-amber-400 mx-auto mb-1" />
            <div className="text-xl font-extrabold text-white">{resources.foggingTeams}</div>
            <div className="text-[11px] text-slate-400 font-medium mt-0.5">Fogging Teams</div>
          </div>

          {/* Dewatering Pumps */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
            <Droplet className="w-5 h-5 text-blue-400 mx-auto mb-1" />
            <div className="text-xl font-extrabold text-white">{resources.dewateringPumps}</div>
            <div className="text-[11px] text-slate-400 font-medium mt-0.5">Drainage Pumps</div>
          </div>

          {/* Medical Teams */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
            <Stethoscope className="w-5 h-5 text-rose-400 mx-auto mb-1" />
            <div className="text-xl font-extrabold text-white">{resources.medicalTeams}</div>
            <div className="text-[11px] text-slate-400 font-medium mt-0.5">Medical Units</div>
          </div>

          {/* Warning Boards */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
            <AlertTriangle className="w-5 h-5 text-yellow-400 mx-auto mb-1" />
            <div className="text-xl font-extrabold text-white">{resources.warningBoards}</div>
            <div className="text-[11px] text-slate-400 font-medium mt-0.5">Caution Signboards</div>
          </div>
        </div>
      </div>

      {/* Suggested Actionable Municipal Directives */}
      <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4">
        <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <CheckCircle className="w-4 h-4 text-cyan-400" />
          Recommended Actionable Directives
        </h4>
        <ul className="space-y-1.5 text-xs text-slate-300">
          {suggestedActions.map((act, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-cyan-400 font-bold">•</span>
              <span>{act}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
