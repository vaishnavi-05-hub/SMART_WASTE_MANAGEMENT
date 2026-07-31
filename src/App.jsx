import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { initialComplaints, gvmcOfficials } from './data/gvmcOfficialData';

import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import CitizenPortal from './components/CitizenPortal';
import AdminDashboard from './components/AdminDashboard';
import StaffDashboard from './components/StaffDashboard';
import SmartMap from './components/SmartMap';
import SimplifiedAIPredictor from './components/SimplifiedAIPredictor';
import ReportsModule from './components/ReportsModule';
import NotificationToast from './components/NotificationToast';

function AppContent() {
  const { currentUser } = useAuth();

  const [activeTab, setActiveTab] = useState('citizen'); // 'citizen' | 'admin' | 'staff' | 'map' | 'predictor' | 'reports'
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const [complaints, setComplaints] = useState(initialComplaints);

  const [notifications, setNotifications] = useState([
    {
      id: 'n-1',
      type: 'alert',
      title: 'New Citizen Grievance Logged',
      message: 'Bin overflow complaint #GVMC-CMP-90414 submitted in Ward 7 MVP Colony.',
      time: 'Just now'
    }
  ]);

  // Sync dark mode class on <html> tag
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // If user logs in with a specific role, auto switch tab to match role!
  useEffect(() => {
    if (currentUser?.role === 'Admin') setActiveTab('admin');
    else if (currentUser?.role === 'Staff') setActiveTab('staff');
    else if (currentUser?.role === 'Citizen') setActiveTab('citizen');
  }, [currentUser]);

  const handleRaiseComplaint = (newComplaint) => {
    setComplaints(prev => [newComplaint, ...prev]);
    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        type: 'alert',
        title: 'New Complaint Logged!',
        message: `Complaint ${newComplaint.id} submitted for ${newComplaint.ward}.`,
        time: 'Just now'
      },
      ...prev
    ]);
  };

  const handleUpdateComplaintStatus = (complaintId, newStatus) => {
    setComplaints(prev => prev.map(c => {
      if (c.id === complaintId) {
        return { ...c, status: newStatus };
      }
      return c;
    }));

    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        type: 'alert',
        title: `Complaint Status Updated: ${newStatus}`,
        message: `Complaint ${complaintId} status changed to ${newStatus}.`,
        time: 'Just now'
      },
      ...prev
    ]);
  };

  const handleAssignStaff = (complaintId, staffName, staffPhone) => {
    setComplaints(prev => prev.map(c => {
      if (c.id === complaintId) {
        return {
          ...c,
          assignedStaff: staffName,
          assignedStaffPhone: staffPhone,
          status: 'Assigned'
        };
      }
      return c;
    }));

    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        type: 'alert',
        title: 'Staff Assigned!',
        message: `${staffName} assigned to Complaint ${complaintId}.`,
        time: 'Just now'
      },
      ...prev
    ]);
  };

  const handleRejectComplaint = (complaintId) => {
    setComplaints(prev => prev.filter(c => c.id !== complaintId));
  };

  const handleUploadPhotos = (complaintId, beforePhoto, afterPhoto) => {
    setComplaints(prev => prev.map(c => {
      if (c.id === complaintId) {
        return {
          ...c,
          beforePhoto: beforePhoto || c.beforePhoto,
          afterPhoto: afterPhoto || c.afterPhoto
        };
      }
      return c;
    }));
  };

  const handleDismissNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* Official Government Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAuth={() => setAuthModalOpen(true)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        unreadCount={notifications.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        
        {/* Active Role & Access Banner */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 mb-6 flex flex-wrap items-center justify-between gap-3 text-xs shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 font-semibold">Active Session:</span>
            {currentUser ? (
              <span className="font-bold text-gvmc-navy dark:text-cyan-400 px-2 py-0.5 rounded bg-blue-50 dark:bg-slate-800 border uppercase">
                {currentUser.role} • {currentUser.fullName}
              </span>
            ) : (
              <span className="font-bold text-amber-600 px-2 py-0.5 rounded bg-amber-50 dark:bg-slate-800 border uppercase">
                Public Guest View
              </span>
            )}
            <span className="text-slate-400 hidden sm:inline">•</span>
            <span className="text-slate-500 hidden sm:inline">Visakhapatnam Smart Sanitation Grievance System</span>
          </div>

          {!currentUser && (
            <button
              onClick={() => setAuthModalOpen(true)}
              className="text-gvmc-navy dark:text-cyan-400 font-bold hover:underline"
            >
              Sign Up or Login to access Role-based Dashboard →
            </button>
          )}
        </div>

        {/* TAB 1: CITIZEN PORTAL */}
        {activeTab === 'citizen' && (
          <CitizenPortal
            complaints={complaints}
            onRaiseComplaint={handleRaiseComplaint}
          />
        )}

        {/* TAB 2: ADMIN COMMAND CENTER */}
        {activeTab === 'admin' && (
          <AdminDashboard
            complaints={complaints}
            onUpdateStatus={handleUpdateComplaintStatus}
            onAssignStaff={handleAssignStaff}
            onRejectComplaint={handleRejectComplaint}
          />
        )}

        {/* TAB 3: SANITATION STAFF PORTAL */}
        {activeTab === 'staff' && (
          <StaffDashboard
            complaints={complaints}
            onUpdateStatus={handleUpdateComplaintStatus}
            onUploadPhotos={handleUploadPhotos}
          />
        )}

        {/* TAB 4: SMART MAP */}
        {activeTab === 'map' && (
          <SmartMap complaints={complaints} />
        )}

        {/* TAB 5: SIMPLIFIED AI FORECAST */}
        {activeTab === 'predictor' && (
          <SimplifiedAIPredictor />
        )}

        {/* TAB 6: REPORTS & EXPORT */}
        {activeTab === 'reports' && (
          <ReportsModule complaints={complaints} />
        )}
      </main>

      {/* Auth Registration & Login Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />

      {/* Live Toast Alerts */}
      <NotificationToast
        notifications={notifications}
        onDismiss={handleDismissNotification}
      />

      {/* Official Government Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-6 mt-12 text-xs text-slate-500 text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/e/e0/Emblem_of_Andhra_Pradesh.svg" 
              alt="GVMC Seal" 
              className="w-6 h-6 object-contain"
            />
            <span className="font-bold text-slate-800 dark:text-slate-200">
              Greater Visakhapatnam Municipal Corporation (GVMC)
            </span>
            <span>• Public Health & Sanitation Department</span>
          </div>
          <div>
            Swachh Visakha Smart Waste Management Portal • Official Municipal System
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
