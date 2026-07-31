import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, QrCode, Smartphone, Copy, Check, ExternalLink, ShieldCheck, Download } from 'lucide-react';

export default function QRCodeModal({ isOpen, onClose, prediction, market, onOpenSupervisor }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !prediction) return null;

  const taskId = `GVMC-TASK-${Math.floor(100000 + Math.random() * 900000)}`;
  const timestamp = new Date().toLocaleString();

  const qrPayload = JSON.stringify({
    system: "GVMC Rapid Response Waste System",
    taskId,
    marketName: prediction.marketName,
    ward: prediction.ward || market?.ward,
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
    riskLevel: prediction.surgeLevel,
    aiPredictionKg: prediction.predictedWasteKg,
    assignedTeam: market?.assignedTeam || "GVMC Rapid Response Unit",
    supervisorName: market?.supervisor?.name || "K. Ramakrishna",
    emergencyContact: market?.supervisor?.phone || "+91 98480 12345",
    latitude: market?.lat || 17.7200,
    longitude: market?.lng || 83.3000,
    responseStatus: "Prepositioning Assigned",
    workersRequired: prediction.resources.workers,
    equipmentRequired: `${prediction.resources.trucks} Compactor Trucks, ${prediction.resources.bins} Bins, ${prediction.resources.foggingTeams} Fogging Units`,
    timestamp
  }, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(qrPayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800 rounded-full hover:bg-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-amber-400">
            <QrCode className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Dynamic GVMC Supervisor QR Pass</h3>
            <p className="text-xs text-slate-400">Scannable by Android & iOS cameras for immediate field deployment</p>
          </div>
        </div>

        {/* QR Code Container */}
        <div className="bg-white p-6 rounded-2xl flex flex-col items-center justify-center shadow-inner my-4 border border-slate-200">
          <QRCodeSVG
            value={qrPayload}
            size={220}
            level="H"
            includeMargin={true}
            imageSettings={{
              src: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Emblem_of_Andhra_Pradesh.svg",
              x: undefined,
              y: undefined,
              height: 32,
              width: 32,
              excavate: true,
            }}
          />
          <span className="text-[11px] font-mono font-bold text-slate-700 mt-3 tracking-widest uppercase">
            {taskId}
          </span>
        </div>

        {/* Details Summary */}
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1.5 font-mono mb-4 text-slate-300">
          <div className="flex justify-between">
            <span className="text-slate-500">MARKET:</span>
            <span className="font-bold text-cyan-300">{prediction.marketName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">SURGE LEVEL:</span>
            <span className={`font-bold ${prediction.surgeLevel === 'High Surge' ? 'text-rose-400' : 'text-amber-400'}`}>
              {prediction.surgeLevel} ({prediction.predictedWasteKg} kg)
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">SUPERVISOR:</span>
            <span>{market?.supervisor?.name || "K. Ramakrishna"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">WORKERS / TRUCKS:</span>
            <span>{prediction.resources.workers} Workers / {prediction.resources.trucks} Trucks</span>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 border border-slate-700 transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Payload Copied!' : 'Copy QR Data'}
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenSupervisor(taskId);
            }}
            className="flex-1 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 text-xs font-extrabold rounded-xl flex items-center justify-center gap-1.5 shadow transition-all"
          >
            <Smartphone className="w-4 h-4" />
            Open Supervisor Portal
          </button>
        </div>
      </div>
    </div>
  );
}
