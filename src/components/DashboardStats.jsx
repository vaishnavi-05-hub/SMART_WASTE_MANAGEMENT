import React from 'react';
import { 
  Store, AlertTriangle, AlertCircle, CheckCircle2, 
  Users, BellRing, FileCheck
} from 'lucide-react';

export default function DashboardStats({ markets, activeAlertsCount, reportsCount }) {
  const totalMarkets = markets.length;
  const highRiskCount = markets.filter(m => m.surgeStatus === 'High Surge').length;
  const mediumRiskCount = markets.filter(m => m.surgeStatus === 'Medium Surge').length;
  const lowRiskCount = markets.filter(m => m.surgeStatus === 'Low Surge').length;

  const stats = [
    {
      id: 'total',
      title: 'Total Markets',
      value: totalMarkets,
      subtitle: 'Visakhapatnam GVMC Wards',
      icon: Store,
      color: 'from-blue-600/20 to-indigo-600/20',
      borderColor: 'border-blue-500/30',
      textColor: 'text-blue-400',
      badge: '15 Wards'
    },
    {
      id: 'high',
      title: 'High Risk Markets',
      value: highRiskCount,
      subtitle: 'Immediate prepositioning needed',
      icon: AlertTriangle,
      color: 'from-rose-600/20 to-red-600/20',
      borderColor: 'border-rose-500/40',
      textColor: 'text-rose-400',
      badge: 'Action Required',
      pulse: true
    },
    {
      id: 'medium',
      title: 'Medium Risk Markets',
      value: mediumRiskCount,
      subtitle: 'Elevated waste & crowd density',
      icon: AlertCircle,
      color: 'from-amber-600/20 to-orange-600/20',
      borderColor: 'border-amber-500/30',
      textColor: 'text-amber-400',
      badge: 'Monitored'
    },
    {
      id: 'low',
      title: 'Low Risk Markets',
      value: lowRiskCount,
      subtitle: 'Normal baseline operations',
      icon: CheckCircle2,
      color: 'from-emerald-600/20 to-teal-600/20',
      borderColor: 'border-emerald-500/30',
      textColor: 'text-emerald-400',
      badge: 'Optimal'
    },
    {
      id: 'teams',
      title: 'Available Response Teams',
      value: '18 Units',
      subtitle: 'Sanitation & Fogging squads',
      icon: Users,
      color: 'from-cyan-600/20 to-teal-600/20',
      borderColor: 'border-cyan-500/30',
      textColor: 'text-cyan-400',
      badge: 'Ready'
    },
    {
      id: 'alerts',
      title: 'Active Surge Alerts',
      value: activeAlertsCount || 5,
      subtitle: 'Monsoon & Bin Overflows',
      icon: BellRing,
      color: 'from-yellow-600/20 to-amber-600/20',
      borderColor: 'border-yellow-500/30',
      textColor: 'text-yellow-400',
      badge: 'Live Feed'
    },
    {
      id: 'reports',
      title: "Today's Reports",
      value: reportsCount || 12,
      subtitle: 'Generated PDF audit records',
      icon: FileCheck,
      color: 'from-purple-600/20 to-pink-600/20',
      borderColor: 'border-purple-500/30',
      textColor: 'text-purple-400',
      badge: 'Audited'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4 my-6">
      {stats.map((item) => {
        const IconComponent = item.icon;
        return (
          <div
            key={item.id}
            className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${item.color} border ${item.borderColor} p-4 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-cyan-900/20`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 ${item.textColor}`}>
                <IconComponent className="w-5 h-5" />
              </div>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-950/70 border border-slate-800 ${item.textColor}`}>
                {item.badge}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <h3 className="text-2xl font-extrabold text-white tracking-tight">{item.value}</h3>
              {item.pulse && (
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
                </span>
              )}
            </div>

            <p className="text-xs font-semibold text-slate-200 mt-1">{item.title}</p>
            <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{item.subtitle}</p>
          </div>
        );
      })}
    </div>
  );
}
