import React, { useState } from 'react';
import { gvmcWards, gvmcOfficials } from '../data/gvmcOfficialData';
import { 
  Building2, ShieldCheck, Users, AlertTriangle, CheckCircle2, Clock, 
  Search, Filter, MapPin, UserCheck, Eye, Trash2, XCircle, FileText, Check
} from 'lucide-react';

export default function AdminDashboard({ complaints, onUpdateStatus, onAssignStaff, onRejectComplaint }) {
  const [filterWard, setFilterWard] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [assigningStaffName, setAssigningStaffName] = useState(gvmcWards[0].inspector);

  const filteredComplaints = complaints.filter(c => {
    if (filterWard !== 'All' && c.ward !== filterWard) return false;
    if (filterStatus !== 'All' && c.status !== filterStatus) return false;
    if (filterPriority !== 'All' && c.priority !== filterPriority) return false;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      return (
        c.id.toLowerCase().includes(term) ||
        c.citizenName.toLowerCase().includes(term) ||
        c.category.toLowerCase().includes(term) ||
        c.location.toLowerCase().includes(term)
      );
    }
    return true;
  });

  const totalCount = complaints.length;
  const newCount = complaints.filter(c => c.status === 'Submitted').length;
  const pendingCount = complaints.filter(c => c.status === 'Assigned' || c.status === 'Cleaning in Progress').length;
  const completedCount = complaints.filter(c => c.status === 'Completed').length;

  const handleAssignSubmit = (e) => {
    e.preventDefault();
    if (selectedComplaint) {
      const inspectorObj = gvmcWards.find(w => w.inspector === assigningStaffName);
      onAssignStaff(
        selectedComplaint.id, 
        `${assigningStaffName} (Sanitation Inspector)`, 
        inspectorObj?.phone || '+91 98480 12345'
      );
      setSelectedComplaint(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Executive Key Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Total Complaints</span>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{totalCount}</div>
            <span className="text-[11px] text-slate-400">GVMC Municipal Log</span>
          </div>
          <div className="p-3 bg-blue-50 dark:bg-slate-800 text-gvmc-navy rounded-xl">
            <Building2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-rose-500 uppercase tracking-wider block">New Complaints</span>
            <div className="text-2xl font-extrabold text-rose-600 mt-1">{newCount}</div>
            <span className="text-[11px] text-rose-400">Action Required</span>
          </div>
          <div className="p-3 bg-rose-50 dark:bg-rose-950 text-rose-600 rounded-xl">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-amber-500 uppercase tracking-wider block">In Progress</span>
            <div className="text-2xl font-extrabold text-amber-600 mt-1">{pendingCount}</div>
            <span className="text-[11px] text-amber-400">Staff Assigned</span>
          </div>
          <div className="p-3 bg-amber-50 dark:bg-amber-950 text-amber-600 rounded-xl">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-emerald-500 uppercase tracking-wider block">Resolved & Verified</span>
            <div className="text-2xl font-extrabold text-emerald-600 mt-1">{completedCount}</div>
            <span className="text-[11px] text-emerald-400">100% Verified</span>
          </div>
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 rounded-xl">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Command Center Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-gvmc-navy" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">GVMC Live Municipal Complaint Command Center</h2>
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by ID, Resident, Category..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-xs focus:outline-none focus:border-gvmc-navy"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div>
            <label className="block text-slate-500 font-semibold mb-1">Filter by Ward:</label>
            <select
              value={filterWard}
              onChange={(e) => setFilterWard(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
            >
              <option value="All">All Wards (15 Wards)</option>
              {gvmcWards.map(w => (
                <option key={w.id} value={w.name}>{w.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-500 font-semibold mb-1">Filter by Status:</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
            >
              <option value="All">All Statuses</option>
              <option value="Submitted">🟢 Submitted (New)</option>
              <option value="Assigned">🟡 Assigned</option>
              <option value="Cleaning in Progress">🟠 Cleaning in Progress</option>
              <option value="Verified">🔵 Verified</option>
              <option value="Completed">✅ Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-500 font-semibold mb-1">Filter by Risk Priority:</label>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
            >
              <option value="All">All Priorities</option>
              <option value="High Risk">High Risk</option>
              <option value="Medium Risk">Medium Risk</option>
              <option value="Low Risk">Low Risk</option>
            </select>
          </div>
        </div>
      </div>

      {/* Complaints Data Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-100 dark:bg-slate-950 text-slate-700 dark:text-slate-300 uppercase tracking-wider font-bold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-3">Complaint ID</th>
                <th className="p-3">Citizen</th>
                <th className="p-3">Category & Location</th>
                <th className="p-3">Status Stepper</th>
                <th className="p-3">Assigned Inspector</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredComplaints.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-6 text-center text-slate-500">
                    No complaints matching current search filters.
                  </td>
                </tr>
              ) : (
                filteredComplaints.map(c => (
                  <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-950/60 transition-colors">
                    <td className="p-3 font-mono font-extrabold text-gvmc-navy dark:text-cyan-400">
                      {c.id}
                      <span className="block text-[10px] text-slate-400 font-normal">{c.submittedAt}</span>
                    </td>
                    <td className="p-3">
                      <div className="font-bold text-slate-900 dark:text-white">{c.citizenName}</div>
                      <div className="text-[11px] text-slate-400">{c.citizenPhone}</div>
                    </td>
                    <td className="p-3">
                      <div className="font-bold text-slate-800 dark:text-slate-200">{c.category}</div>
                      <div className="text-[11px] text-slate-500">{c.location} ({c.ward})</div>
                    </td>
                    <td className="p-3">
                      <select
                        value={c.status}
                        onChange={(e) => onUpdateStatus(c.id, e.target.value)}
                        className={`font-bold px-2 py-1 rounded text-xs border cursor-pointer ${
                          c.status === 'Completed' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' :
                          c.status === 'Cleaning in Progress' ? 'bg-amber-50 text-amber-800 border-amber-300' :
                          'bg-blue-50 text-blue-800 border-blue-300'
                        }`}
                      >
                        <option value="Submitted">🟢 Submitted</option>
                        <option value="Assigned">🟡 Assigned</option>
                        <option value="Cleaning in Progress">🟠 Cleaning in Progress</option>
                        <option value="Verified">🔵 Verified</option>
                        <option value="Completed">✅ Completed</option>
                      </select>
                    </td>
                    <td className="p-3">
                      <div className="font-semibold text-slate-800 dark:text-slate-200">{c.assignedStaff}</div>
                      <button
                        onClick={() => setSelectedComplaint(c)}
                        className="text-[10px] font-bold text-gvmc-navy hover:underline flex items-center gap-1 mt-0.5"
                      >
                        <UserCheck className="w-3 h-3" /> Re-assign Inspector
                      </button>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => {
                            const mapUrl = `https://www.google.com/maps/search/?api=1&query=${c.lat},${c.lng}`;
                            window.open(mapUrl, '_blank');
                          }}
                          title="View on Google Maps"
                          className="p-1.5 bg-slate-100 dark:bg-slate-800 text-blue-600 rounded hover:bg-blue-50"
                        >
                          <MapPin className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onRejectComplaint(c.id)}
                          title="Reject Duplicate Complaint"
                          className="p-1.5 bg-slate-100 dark:bg-slate-800 text-rose-600 rounded hover:bg-rose-50"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Staff Assignment Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Assign Sanitation Staff — {selectedComplaint.id}
            </h3>

            <form onSubmit={handleAssignSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-500 font-semibold mb-1">Select Zonal Sanitation Inspector:</label>
                <select
                  value={assigningStaffName}
                  onChange={(e) => setAssigningStaffName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white"
                >
                  {gvmcWards.map(w => (
                    <option key={w.id} value={w.inspector}>{w.inspector} ({w.name})</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedComplaint(null)}
                  className="flex-1 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-gvmc-navy text-white font-bold rounded-lg shadow uppercase"
                >
                  Confirm Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
