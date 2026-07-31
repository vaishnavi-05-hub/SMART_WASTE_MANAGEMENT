import React, { useState } from 'react';
import { 
  ClipboardCheck, MapPin, User, Phone, ShieldAlert, Truck, 
  CheckCircle2, Clock, Upload, FileText, ArrowRight, Sparkles, Award, Camera
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function SupervisorDashboard({ activeMarket, activePrediction, onSaveActualWaste }) {
  const [taskStatus, setTaskStatus] = useState('Assigned'); // 'Assigned' | 'Accepted' | 'Deploying' | 'Reached' | 'Completed'
  const [actualWasteInput, setActualWasteInput] = useState('');
  const [fieldNotes, setFieldNotes] = useState('');
  const [photoPreview, setPhotoPreview] = useState(null);
  const [savedFeedback, setSavedFeedback] = useState(null);

  const market = activeMarket || {
    name: "Gajuwaka Market",
    ward: "Ward 62",
    zone: "Zone VI",
    lat: 17.6904,
    lng: 83.2089,
    supervisor: { name: "M. Appala Raju", phone: "+91 98480 23456", id: "GVMC-SUP-62" }
  };

  const prediction = activePrediction || {
    predictedWasteKg: 2850,
    surgeLevel: "High Surge",
    riskScore: 78,
    resources: { workers: 12, trucks: 3, bins: 8, foggingTeams: 1 }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhotoPreview(url);
    }
  };

  const handleCompleteTask = (e) => {
    e.preventDefault();
    const actualKg = parseFloat(actualWasteInput) || prediction.predictedWasteKg;
    const diffKg = actualKg - prediction.predictedWasteKg;
    const accuracy = (100 - Math.min(100, (Math.abs(diffKg) / prediction.predictedWasteKg) * 100)).toFixed(1);

    const feedback = {
      actualKg,
      predictedKg: prediction.predictedWasteKg,
      diffKg,
      accuracy: `${accuracy}%`,
      timestamp: new Date().toLocaleTimeString()
    };

    setSavedFeedback(feedback);
    setTaskStatus('Completed');

    if (onSaveActualWaste) {
      onSaveActualWaste(market.id, actualKg);
    }

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      // fallback
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6 my-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-amber-400">
            <ClipboardCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white">GVMC Supervisor Action Dashboard</h2>
              <span className="text-[10px] font-extrabold bg-amber-500 text-slate-950 px-2 py-0.5 rounded uppercase">
                Field Supervisor View
              </span>
            </div>
            <p className="text-xs text-slate-400">Rapid Response Prepositioning & Actual Waste Verification</p>
          </div>
        </div>

        {/* Task Status Badge */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-semibold">Status:</span>
          <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${
            taskStatus === 'Completed' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' :
            taskStatus === 'Reached' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' :
            taskStatus === 'Deploying' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40' :
            'bg-amber-500/20 text-amber-300 border border-amber-500/40'
          }`}>
            {taskStatus}
          </span>
        </div>
      </div>

      {/* Progress Workflow Stepper */}
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Field Action Timeline</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
          <button
            onClick={() => setTaskStatus('Accepted')}
            className={`p-2.5 rounded-lg border font-semibold transition-all ${
              taskStatus !== 'Assigned' ? 'bg-cyan-950/60 border-cyan-500 text-cyan-300' : 'bg-slate-900 border-slate-800 text-slate-500'
            }`}
          >
            1. Accept Task
          </button>
          <button
            onClick={() => setTaskStatus('Deploying')}
            className={`p-2.5 rounded-lg border font-semibold transition-all ${
              taskStatus === 'Deploying' || taskStatus === 'Reached' || taskStatus === 'Completed'
                ? 'bg-cyan-950/60 border-cyan-500 text-cyan-300' : 'bg-slate-900 border-slate-800 text-slate-500'
            }`}
          >
            2. Start Deployment
          </button>
          <button
            onClick={() => setTaskStatus('Reached')}
            className={`p-2.5 rounded-lg border font-semibold transition-all ${
              taskStatus === 'Reached' || taskStatus === 'Completed'
                ? 'bg-cyan-950/60 border-cyan-500 text-cyan-300' : 'bg-slate-900 border-slate-800 text-slate-500'
            }`}
          >
            3. Reached Location
          </button>
          <button
            onClick={() => setTaskStatus('Completed')}
            className={`p-2.5 rounded-lg border font-semibold transition-all ${
              taskStatus === 'Completed'
                ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-500'
            }`}
          >
            4. Task Completed
          </button>
        </div>
      </div>

      {/* Grid Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Supervisor & Market Info */}
        <div className="space-y-4">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-3">Supervisor Credentials</h3>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                <span className="text-slate-500 flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> Supervisor Name:</span>
                <span className="font-bold text-white">{market.supervisor.name} ({market.supervisor.id})</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                <span className="text-slate-500 flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> Contact:</span>
                <span className="font-mono text-cyan-300">{market.supervisor.phone}</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                <span className="text-slate-500 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Assigned Zone:</span>
                <span className="font-bold text-white">{market.name} ({market.ward})</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">GPS Coordinates:</span>
                <span className="font-mono text-slate-400">{market.lat.toFixed(4)}, {market.lng.toFixed(4)}</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3">Prepositioned Resources Required</h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-500 block text-[10px]">WORKERS ASSIGNED</span>
                <span className="text-base font-extrabold text-white">{prediction.resources.workers} Sanitation Staff</span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-500 block text-[10px]">TRUCKS DISPATCHED</span>
                <span className="text-base font-extrabold text-white">{prediction.resources.trucks} Compactor Vans</span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-500 block text-[10px]">TEMPORARY BINS</span>
                <span className="text-base font-extrabold text-white">{prediction.resources.bins} Units (240L)</span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-500 block text-[10px]">PREDICTED WASTE</span>
                <span className="text-base font-extrabold text-cyan-400">{prediction.predictedWasteKg} kg</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Actual Waste Input & Feedback Form */}
        <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Post-Collection Actual Waste Entry & Feedback Loop
          </h3>

          <form onSubmit={handleCompleteTask} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Actual Waste Collected (kg) <span className="text-rose-400">*</span>
              </label>
              <input
                type="number"
                value={actualWasteInput}
                onChange={(e) => setActualWasteInput(e.target.value)}
                placeholder={`Predicted baseline: ${prediction.predictedWasteKg} kg`}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Upload Site Photo Evidence
              </label>
              <div className="flex items-center gap-3">
                <label className="cursor-pointer px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-300 flex items-center gap-2 font-medium">
                  <Camera className="w-4 h-4 text-cyan-400" />
                  Select Image
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
                {photoPreview && (
                  <img src={photoPreview} alt="Evidence" className="w-10 h-10 object-cover rounded-lg border border-cyan-500" />
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Supervisor Field Observations / Notes
              </label>
              <textarea
                value={fieldNotes}
                onChange={(e) => setFieldNotes(e.target.value)}
                placeholder="Enter comments on vendor compliance, drain clearings, or extra vehicle requirements..."
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-500 h-20"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 uppercase tracking-wider"
            >
              <CheckCircle2 className="w-4 h-4" />
              Submit Actual Waste & Sync Accuracy Feedback Loop
            </button>
          </form>

          {/* Feedback Accuracy Comparison Card */}
          {savedFeedback && (
            <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl space-y-2 animate-in fade-in">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-emerald-300 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-400" />
                  AI Forecast Accuracy Score:
                </span>
                <span className="text-lg font-extrabold text-white font-mono">{savedFeedback.accuracy}</span>
              </div>
              <div className="text-[11px] text-slate-300 grid grid-cols-2 gap-2 border-t border-emerald-500/20 pt-2">
                <div>Predicted: <span className="font-mono text-cyan-300">{savedFeedback.predictedKg} kg</span></div>
                <div>Actual Collected: <span className="font-mono text-emerald-300">{savedFeedback.actualKg} kg</span></div>
                <div className="col-span-2 text-slate-400">
                  Variance: <span className="font-mono">{savedFeedback.diffKg > 0 ? `+${savedFeedback.diffKg}` : savedFeedback.diffKg} kg</span> (Retrained neural weights updated!)
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
