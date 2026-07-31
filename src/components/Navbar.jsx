import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Building2, User, LogOut, ShieldCheck, HardHat, FileText, 
  MapPin, BarChart3, Moon, Sun, AlertCircle, Phone, Lock
} from 'lucide-react';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  onOpenAuth, 
  darkMode, 
  setDarkMode,
  unreadCount 
}) {
  const { currentUser, logoutUser } = useAuth();

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40 shadow-sm">
      {/* Top Official Andhra Pradesh Municipal Bar */}
      <div className="bg-gvmc-navy text-white px-4 py-1.5 text-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-bold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Government of Andhra Pradesh • GVMC Municipal Portal
          </div>
          <span className="hidden sm:inline opacity-40">|</span>
          <span className="hidden sm:inline opacity-90">Solid Waste Management & Citizen Grievance Cell</span>
        </div>

        <div className="flex items-center gap-4 text-[11px]">
          <span className="hidden md:flex items-center gap-1">
            <Phone className="w-3 h-3 text-cyan-300" /> GVMC Toll-Free Hotline: 1800 425 00011
          </span>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-1 hover:bg-white/10 rounded transition-colors text-yellow-300 flex items-center gap-1 font-semibold"
            title="Toggle Light/Dark Theme"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{darkMode ? 'Light' : 'Dark'} Mode</span>
          </button>
        </div>
      </div>

      {/* Main Official Header Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        
        {/* Clean Logo (No AI in text or emblem) */}
        <div 
          onClick={() => setActiveTab('citizen')}
          className="flex items-center gap-3 cursor-pointer select-none"
        >
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/e/e0/Emblem_of_Andhra_Pradesh.svg" 
            alt="GVMC Emblem" 
            className="w-10 h-10 object-contain"
          />
          <div>
            <h1 className="font-black text-slate-900 dark:text-white text-base tracking-tight leading-none uppercase">
              GREATER VISAKHAPATNAM MUNICIPAL CORPORATION
            </h1>
            <p className="text-xs text-gvmc-blue dark:text-cyan-400 font-bold mt-0.5">
              Smart Waste Management & Sanitation Portal
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-slate-100 dark:bg-slate-950 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold overflow-x-auto">
          
          <button
            onClick={() => setActiveTab('citizen')}
            className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'citizen' ? 'bg-gvmc-navy text-white shadow' : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900'
            }`}
          >
            <AlertCircle className="w-4 h-4 text-emerald-500" />
            Citizen Portal
          </button>

          <button
            onClick={() => setActiveTab('admin')}
            className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'admin' ? 'bg-gvmc-navy text-white shadow' : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-blue-500" />
            Admin Command
          </button>

          <button
            onClick={() => setActiveTab('staff')}
            className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'staff' ? 'bg-gvmc-navy text-white shadow' : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900'
            }`}
          >
            <HardHat className="w-4 h-4 text-amber-500" />
            Staff Portal
          </button>

          <button
            onClick={() => setActiveTab('map')}
            className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'map' ? 'bg-gvmc-navy text-white shadow' : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900'
            }`}
          >
            <MapPin className="w-4 h-4 text-rose-500" />
            Smart Hotspot Map
          </button>

          <button
            onClick={() => setActiveTab('predictor')}
            className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'predictor' ? 'bg-gvmc-navy text-white shadow' : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-purple-500" />
            Waste Forecast
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'reports' ? 'bg-gvmc-navy text-white shadow' : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-900'
            }`}
          >
            <FileText className="w-4 h-4 text-emerald-500" />
            Reports & Export
          </button>
        </nav>

        {/* User Account / Auth Section */}
        <div className="flex items-center gap-3">
          {currentUser ? (
            <div className="flex items-center gap-2">
              <div className="text-right text-xs hidden sm:block">
                <div className="font-bold text-slate-900 dark:text-white leading-tight">{currentUser.fullName}</div>
                <div className="text-[10px] text-gvmc-navy dark:text-cyan-400 font-bold uppercase">{currentUser.role} Role</div>
              </div>
              <button
                onClick={logoutUser}
                title="Logout"
                className="p-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl border border-rose-200 dark:border-rose-900 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="px-4 py-2 bg-gvmc-navy hover:bg-gvmc-darkblue text-white font-extrabold text-xs rounded-xl shadow flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Login / Sign Up</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
