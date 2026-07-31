import React, { useState } from 'react';
import { X, Bell, MapPin, Camera, Send, CheckCircle2 } from 'lucide-react';

export default function CitizenReportModal({ isOpen, onClose, markets, onSubmitReport }) {
  const [marketId, setMarketId] = useState(markets[0]?.id || '');
  const [citizenName, setCitizenName] = useState('');
  const [contact, setContact] = useState('');
  const [issueType, setIssueType] = useState('Overflowing Bin');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const selMarket = markets.find(m => m.id === marketId) || markets[0];
    onSubmitReport({
      marketName: selMarket.name,
      citizenName: citizenName || 'Anonymous Citizen',
      issueType,
      description,
      time: new Date().toLocaleTimeString()
    });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-md w-full p-6 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800 rounded-full hover:bg-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-rose-400">
            <Bell className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">GVMC Citizen Waste Surge Reporter</h3>
            <p className="text-xs text-slate-400">Report overflowing bins or uncollected waste directly to GVMC Task Force</p>
          </div>
        </div>

        {submitted ? (
          <div className="text-center py-8 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
            <h4 className="text-base font-bold text-white">Report Logged Successfully!</h4>
            <p className="text-xs text-slate-400">GVMC Rapid Sanitation Team notified for immediate prepositioning.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Select Market Location *</label>
              <select
                value={marketId}
                onChange={(e) => setMarketId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              >
                {markets.map(m => (
                  <option key={m.id} value={m.id}>{m.name} ({m.ward})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Issue Type</label>
              <select
                value={issueType}
                onChange={(e) => setIssueType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="Overflowing Bin">Overflowing Garbage Bins</option>
                <option value="Clogged Market Drain">Clogged Drain / Waterlogging</option>
                <option value="Mosquito Outbreak">Mosquito / Pest Breeding Spot</option>
                <option value="Uncollected Vendor Waste">Uncollected Vendor Waste</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Your Name (Optional)</label>
              <input
                type="text"
                value={citizenName}
                onChange={(e) => setCitizenName(e.target.value)}
                placeholder="e.g. Visakha Resident"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Mobile Contact</label>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Description / Location Details</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe exact bin location or landmark..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-cyan-500 h-20"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-400 hover:to-red-500 text-white font-extrabold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Submit Live Citizen Emergency Alert
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
