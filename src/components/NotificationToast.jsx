import React from 'react';
import { AlertCircle, CloudRain, Bug, Trash2, X } from 'lucide-react';

export default function NotificationToast({ notifications, onDismiss }) {
  if (!notifications || notifications.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full">
      {notifications.map((n) => (
        <div
          key={n.id}
          className="bg-slate-900 border border-slate-700 rounded-xl p-4 shadow-2xl flex items-start gap-3 relative animate-in slide-in-from-right duration-300 backdrop-blur-lg bg-opacity-95"
        >
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30 shrink-0">
            {n.type === 'rain' ? <CloudRain className="w-5 h-5" /> :
             n.type === 'mosquito' ? <Bug className="w-5 h-5" /> : <AlertCircle className="w-5 h-5 text-rose-400" />}
          </div>
          <div className="flex-1 pr-4">
            <h4 className="text-xs font-bold text-white leading-tight">{n.title}</h4>
            <p className="text-[11px] text-slate-300 mt-0.5">{n.message}</p>
            <span className="text-[9px] text-slate-500 mt-1 block font-mono">{n.time}</span>
          </div>
          <button
            onClick={() => onDismiss(n.id)}
            className="absolute top-2 right-2 text-slate-500 hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
