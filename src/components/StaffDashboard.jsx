import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  HardHat, MapPin, Camera, CheckCircle2, Clock, 
  Navigation, Upload, FileText, Check, ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function StaffDashboard({ complaints, onUpdateStatus, onUploadPhotos }) {
  const { currentUser } = useAuth();

  const [beforePreview, setBeforePreview] = useState(null);
  const [afterPreview, setAfterPreview] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);

  const staffTasks = complaints.filter(c => 
    c.assignedStaff.includes(currentUser?.fullName || '') || 
    c.ward.includes(currentUser?.assignedWard?.split(' ')[0] || 'Ward 62') ||
    true // show assigned tasks
  );

  const handleBeforePhoto = (e) => {
    const file = e.target.files[0];
    if (file) setBeforePreview(URL.createObjectURL(file));
  };

  const handleAfterPhoto = (e) => {
    const file = e.target.files[0];
    if (file) setAfterPreview(URL.createObjectURL(file));
  };

  const handleStartCleaning = (taskId) => {
    onUpdateStatus(taskId, 'Cleaning in Progress');
  };

  const handleCompleteCleaning = (taskId) => {
    onUpdateStatus(taskId, 'Completed');
    if (onUploadPhotos) {
      onUploadPhotos(taskId, beforePreview, afterPreview);
    }
    try {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    } catch (err) {}
  };

  return (
    <div className="space-y-6">
      {/* Staff Profile Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-500/10 text-amber-600 rounded-xl">
            <HardHat className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {currentUser?.fullName || "M. Appala Raju"}
            </h2>
            <p className="text-xs text-slate-500">
              {currentUser?.designation || "Sanitation Inspector"} • {currentUser?.assignedWard || "Ward 62 - Gajuwaka Industrial"}
            </p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xs font-bold font-mono px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded border">
            ID: {currentUser?.employeeId || "GVMC-EMP-6201"}
          </span>
          <p className="text-[11px] text-slate-400 mt-1">Assigned Tasks Today: {staffTasks.length}</p>
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Today's Assigned Sanitation Tasks</h3>

        {staffTasks.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border text-center text-slate-500">
            No active sanitation tasks assigned for your ward shift today.
          </div>
        ) : (
          staffTasks.map(t => (
            <div key={t.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <span className="font-mono text-xs font-extrabold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-gvmc-navy dark:text-cyan-400 rounded">
                    {t.id}
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mt-1">{t.category}</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-rose-500 inline" /> {t.location} ({t.ward})
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      const mapUrl = `https://www.google.com/maps/search/?api=1&query=${t.lat},${t.lng}`;
                      window.open(mapUrl, '_blank');
                    }}
                    className="px-3 py-1.5 bg-blue-50 dark:bg-slate-800 text-gvmc-navy dark:text-cyan-400 text-xs font-bold rounded-lg border border-blue-200 flex items-center gap-1"
                  >
                    <Navigation className="w-3.5 h-3.5" /> Google Maps GPS
                  </button>

                  <span className={`text-xs font-extrabold px-3 py-1 rounded-full ${
                    t.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {t.status}
                  </span>
                </div>
              </div>

              {/* Action Buttons & Before / After Uploads */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Before Photo */}
                <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <span className="font-bold text-slate-700 dark:text-slate-300 block">1. Before Cleaning Site Photo</span>
                  <div className="flex items-center gap-3">
                    <label className="cursor-pointer px-3 py-1.5 bg-white dark:bg-slate-900 border rounded text-slate-700 dark:text-slate-200 font-semibold flex items-center gap-1">
                      <Camera className="w-3.5 h-3.5 text-gvmc-navy" />
                      Upload Before
                      <input type="file" accept="image/*" onChange={handleBeforePhoto} className="hidden" />
                    </label>
                    {(beforePreview || t.beforePhoto) && (
                      <img src={beforePreview || t.beforePhoto} alt="Before" className="w-10 h-10 object-cover rounded border border-amber-500" />
                    )}
                  </div>
                  <button
                    onClick={() => handleStartCleaning(t.id)}
                    className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold rounded-lg shadow"
                  >
                    Mark Cleaning Started
                  </button>
                </div>

                {/* After Photo */}
                <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <span className="font-bold text-slate-700 dark:text-slate-300 block">2. After Cleaning Verification Photo</span>
                  <div className="flex items-center gap-3">
                    <label className="cursor-pointer px-3 py-1.5 bg-white dark:bg-slate-900 border rounded text-slate-700 dark:text-slate-200 font-semibold flex items-center gap-1">
                      <Camera className="w-3.5 h-3.5 text-emerald-600" />
                      Upload After
                      <input type="file" accept="image/*" onChange={handleAfterPhoto} className="hidden" />
                    </label>
                    {(afterPreview || t.afterPhoto) && (
                      <img src={afterPreview || t.afterPhoto} alt="After" className="w-10 h-10 object-cover rounded border border-emerald-500" />
                    )}
                  </div>
                  <button
                    onClick={() => handleCompleteCleaning(t.id)}
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-lg shadow"
                  >
                    Mark Cleaning Completed & Notify Admin
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
