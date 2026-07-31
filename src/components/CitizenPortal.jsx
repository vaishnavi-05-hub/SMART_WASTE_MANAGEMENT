import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { gvmcWards, publicDustbins } from '../data/gvmcOfficialData';
import { 
  AlertCircle, Camera, MapPin, Send, CheckCircle2, Clock, 
  Trash2, Shield, Info, User, HelpCircle, FileText, Check, Navigation
} from 'lucide-react';

export default function CitizenPortal({ complaints, onRaiseComplaint }) {
  const { currentUser } = useAuth();

  const [activeSubTab, setActiveSubTab] = useState('raise'); // 'raise' | 'history' | 'bins' | 'awareness' | 'profile'

  // Form Fields
  const [category, setCategory] = useState('Bin Overflow');
  const [ward, setWard] = useState(gvmcWards[0].name);
  const [location, setLocation] = useState('MVP Colony Sector 4 Market Road');
  const [landmark, setLandmark] = useState('Near Rythu Bazaar Gate');
  const [description, setDescription] = useState('');
  const [imagePreview, setImagePreview] = useState(null);

  const [lastSubmittedId, setLastSubmittedId] = useState(null);

  const userComplaints = complaints.filter(c => 
    c.citizenPhone === currentUser?.mobile || c.citizenName === currentUser?.fullName || true
  );

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmitComplaint = (e) => {
    e.preventDefault();
    const newId = `GVMC-CMP-${Math.floor(10000 + Math.random() * 90000)}`;

    const newComplaint = {
      id: newId,
      citizenName: currentUser?.fullName || "Visakha Citizen",
      citizenPhone: currentUser?.mobile || "+91 98491 88234",
      category,
      ward,
      location,
      landmark,
      lat: 17.7423,
      lng: 83.3324,
      description,
      status: "Submitted", // 🟢 Submitted -> 🟡 Assigned -> 🟠 Cleaning in Progress -> 🔵 Verified -> ✅ Completed
      assignedStaff: "Unassigned",
      assignedStaffPhone: "",
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      expectedSla: "2 Hours",
      beforePhoto: imagePreview || "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=400&q=80",
      afterPhoto: null,
      priority: "Medium Risk"
    };

    onRaiseComplaint(newComplaint);
    setLastSubmittedId(newId);
    setDescription('');
    setImagePreview(null);
    setActiveSubTab('history');
  };

  const getStatusStepIndex = (status) => {
    switch (status) {
      case 'Submitted': return 1;
      case 'Assigned': return 2;
      case 'Cleaning in Progress': return 3;
      case 'Verified': return 4;
      case 'Completed': return 5;
      default: return 1;
    }
  };

  return (
    <div className="space-y-6">
      {/* Sub Navbar */}
      <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2 rounded-xl text-xs font-semibold shadow-sm overflow-x-auto">
        <button
          onClick={() => setActiveSubTab('raise')}
          className={`px-4 py-2 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition-all ${
            activeSubTab === 'raise' ? 'bg-gvmc-navy text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100'
          }`}
        >
          <AlertCircle className="w-4 h-4" />
          Raise Waste Complaint
        </button>

        <button
          onClick={() => setActiveSubTab('history')}
          className={`px-4 py-2 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition-all ${
            activeSubTab === 'history' ? 'bg-gvmc-navy text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100'
          }`}
        >
          <FileText className="w-4 h-4" />
          Track Complaint Status ({userComplaints.length})
        </button>

        <button
          onClick={() => setActiveSubTab('bins')}
          className={`px-4 py-2 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition-all ${
            activeSubTab === 'bins' ? 'bg-gvmc-navy text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100'
          }`}
        >
          <Trash2 className="w-4 h-4" />
          Nearby Dustbins GIS
        </button>

        <button
          onClick={() => setActiveSubTab('awareness')}
          className={`px-4 py-2 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition-all ${
            activeSubTab === 'awareness' ? 'bg-gvmc-navy text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100'
          }`}
        >
          <Info className="w-4 h-4" />
          Public Awareness Guide
        </button>
      </div>

      {/* 1. RAISE COMPLAINT FORM */}
      {activeSubTab === 'raise' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xl max-w-2xl mx-auto">
          <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-4 mb-6">
            <div className="p-3 bg-gvmc-navy/10 text-gvmc-navy rounded-xl">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Raise Waste Complaint to GVMC</h2>
              <p className="text-xs text-slate-500">Report uncollected garbage, overflowing bins, or clogged drains</p>
            </div>
          </div>

          <form onSubmit={handleSubmitComplaint} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                Complaint Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white focus:outline-none focus:border-gvmc-navy"
              >
                <option value="Bin Overflow">Overflowing Garbage Bin</option>
                <option value="Uncollected Vendor Waste">Uncollected Street Market Waste</option>
                <option value="Clogged Drain">Clogged Drain / Mosquito Breeding</option>
                <option value="Hazardous Waste Dump">Hazardous / Construction Waste</option>
                <option value="Animal Waste">Dead Animal / Sanitation Emergency</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                GVMC Ward Location *
              </label>
              <select
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white focus:outline-none focus:border-gvmc-navy"
              >
                {gvmcWards.map(w => (
                  <option key={w.id} value={w.name}>{w.name} ({w.zone})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                Location Address *
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter street, road, or colony name"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                Landmark
              </label>
              <input
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder="e.g. Near Rythu Bazaar Gate, Opp Bus Stand"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                Upload Photo Evidence (Optional)
              </label>
              <div className="flex items-center gap-3 border border-dashed border-slate-300 dark:border-slate-700 p-3 rounded-lg">
                <label className="cursor-pointer px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 rounded-md font-semibold flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-gvmc-navy" />
                  Select Image
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
                {imagePreview && (
                  <img src={imagePreview} alt="Preview" className="w-12 h-12 object-cover rounded-lg border border-gvmc-navy" />
                )}
                <span className="text-[11px] text-slate-500">Formats: JPG, PNG (Max 5MB)</span>
              </div>
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                Short Description *
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe garbage accumulation severity, odor, or blockage..."
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg p-3 text-slate-900 dark:text-white h-24 focus:outline-none focus:border-gvmc-navy"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gvmc-navy hover:bg-gvmc-darkblue text-white font-extrabold rounded-lg shadow-lg flex items-center justify-center gap-2 uppercase tracking-wider text-xs"
            >
              <Send className="w-4 h-4" />
              Submit Official GVMC Complaint
            </button>
          </form>
        </div>
      )}

      {/* 2. COMPLAINT HISTORY & LIVE STEPPER */}
      {activeSubTab === 'history' && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Your Submitted Complaints & Live Status</h2>

          {userComplaints.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border text-center text-slate-500">
              No complaints raised yet. Click "Raise Waste Complaint" to log an issue.
            </div>
          ) : (
            userComplaints.map((c) => {
              const stepIndex = getStatusStepIndex(c.status);
              return (
                <div key={c.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
                  {/* Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-gvmc-navy dark:text-cyan-400">
                          {c.id}
                        </span>
                        <span className="text-xs font-bold text-slate-800 dark:text-white">{c.category}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-rose-500 inline" /> {c.location} ({c.ward})
                      </p>
                    </div>

                    <div className="text-right">
                      <span className={`text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${
                        c.status === 'Completed' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' :
                        c.status === 'Cleaning in Progress' ? 'bg-amber-100 text-amber-800 border border-amber-300' :
                        'bg-blue-100 text-blue-800 border border-blue-300'
                      }`}>
                        {c.status}
                      </span>
                      <p className="text-[11px] text-slate-500 mt-1">Expected SLA: {c.expectedSla}</p>
                    </div>
                  </div>

                  {/* 5-Stage Live Status Stepper */}
                  <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Live Complaint Progress Stepper</h4>
                    <div className="grid grid-cols-5 gap-1 text-center text-[11px] font-semibold">
                      <div className={`p-2 rounded-lg border ${stepIndex >= 1 ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-slate-200 text-slate-400'}`}>
                        🟢 1. Submitted
                      </div>
                      <div className={`p-2 rounded-lg border ${stepIndex >= 2 ? 'bg-yellow-500 text-slate-950 border-yellow-400' : 'bg-slate-200 text-slate-400'}`}>
                        🟡 2. Assigned
                      </div>
                      <div className={`p-2 rounded-lg border ${stepIndex >= 3 ? 'bg-orange-500 text-white border-orange-400' : 'bg-slate-200 text-slate-400'}`}>
                        🟠 3. Cleaning
                      </div>
                      <div className={`p-2 rounded-lg border ${stepIndex >= 4 ? 'bg-blue-600 text-white border-blue-500' : 'bg-slate-200 text-slate-400'}`}>
                        🔵 4. Verified
                      </div>
                      <div className={`p-2 rounded-lg border ${stepIndex >= 5 ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-slate-200 text-slate-400'}`}>
                        ✅ 5. Completed
                      </div>
                    </div>
                  </div>

                  {/* Description & Assigned Officer Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-slate-500 font-semibold block">Description:</span>
                      <p className="text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950 p-2.5 rounded border border-slate-200 dark:border-slate-800 mt-1">
                        {c.description}
                      </p>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-950 p-2.5 rounded border border-slate-200 dark:border-slate-800 space-y-1">
                      <span className="text-slate-500 font-semibold block border-b pb-1">Assigned Inspector / Staff:</span>
                      <div className="font-bold text-slate-900 dark:text-white">{c.assignedStaff}</div>
                      {c.assignedStaffPhone && (
                        <div className="text-gvmc-navy font-mono">Contact: {c.assignedStaffPhone}</div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* 3. NEARBY DUSTBINS GIS */}
      {activeSubTab === 'bins' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Trash2 className="w-5 h-5 text-gvmc-navy" />
            GVMC Public Dustbin Locations Directory
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {publicDustbins.map(bin => (
              <div key={bin.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">{bin.name}</span>
                  <span className="text-[10px] font-mono bg-slate-200 dark:bg-slate-800 px-2 py-0.5 rounded">{bin.ward}</span>
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400">Capacity: {bin.capacity}</div>
                <div className={`text-xs font-bold ${bin.status.includes('High') ? 'text-rose-600' : 'text-emerald-600'}`}>
                  Fill Level: {bin.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. AWARENESS GUIDE */}
      {activeSubTab === 'awareness' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">GVMC Swachh Visakha Waste Segregation Guidelines</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
              <h3 className="font-bold text-emerald-900 text-sm mb-2">🟢 Wet Organic Waste</h3>
              <p className="text-xs text-emerald-800">Vegetable peels, cooked food, fruit wastes, tea leaves, garden waste.</p>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <h3 className="font-bold text-blue-900 text-sm mb-2">🔵 Dry Recyclable Waste</h3>
              <p className="text-xs text-blue-800">Plastic bottles, cardboard, newspaper, metal cans, glass items.</p>
            </div>
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl">
              <h3 className="font-bold text-rose-900 text-sm mb-2">🔴 Domestic Hazardous Waste</h3>
              <p className="text-xs text-rose-800">Expired medicines, paint cans, batteries, sanitary waste, insect spray containers.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
