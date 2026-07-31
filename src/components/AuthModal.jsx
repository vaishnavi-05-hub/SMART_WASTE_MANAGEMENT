import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { gvmcWards } from '../data/gvmcOfficialData';
import { Building2, User, ShieldCheck, HardHat, Lock, Phone, Mail, FileText, Check, AlertCircle, ArrowRight } from 'lucide-react';

export default function AuthModal({ isOpen, onClose }) {
  const { loginUser, registerUser, registeredUsers } = useAuth();

  const [activeRole, setActiveRole] = useState('Citizen'); // 'Citizen' | 'Staff' | 'Admin'
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'

  // Common Form Fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Role Specific Fields
  const [employeeId, setEmployeeId] = useState('');
  const [assignedWard, setAssignedWard] = useState(gvmcWards[0].name);
  const [designation, setDesignation] = useState('Sanitation Inspector');
  const [adminId, setAdminId] = useState('');
  const [department, setDepartment] = useState('Public Health & Sanitation Division');

  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const found = registeredUsers.find(u => 
      u.role === activeRole && 
      (u.email?.toLowerCase() === email.toLowerCase() || u.mobile === mobile || u.employeeId === employeeId || u.adminId === adminId)
    );

    if (!found) {
      setErrorMsg(`No ${activeRole} account found matching credentials. Please Sign Up first.`);
      return;
    }

    if (found.password !== password) {
      setErrorMsg('Incorrect password. Please verify and try again.');
      return;
    }

    loginUser(found);
    onClose();
  };

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please re-enter.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    const newUser = {
      role: activeRole,
      fullName,
      email,
      mobile,
      password,
      ...(activeRole === 'Staff' ? { employeeId: employeeId || `GVMC-EMP-${Math.floor(1000 + Math.random()*9000)}`, assignedWard, designation } : {}),
      ...(activeRole === 'Admin' ? { adminId: adminId || `GVMC-ADM-${Math.floor(100 + Math.random()*900)}`, department } : {})
    };

    registerUser(newUser);
    onClose();
  };

  // Quick Demo Auto-login handlers for Hackathon judges
  const handleQuickDemoLogin = (role) => {
    if (role === 'Citizen') {
      loginUser({
        role: 'Citizen',
        fullName: 'Visakha Citizen',
        email: 'citizen@gvmc.gov.in',
        mobile: '9849188234'
      });
    } else if (role === 'Staff') {
      loginUser({
        role: 'Staff',
        fullName: 'M. Appala Raju',
        employeeId: 'GVMC-EMP-6201',
        assignedWard: 'Ward 62 - Gajuwaka Industrial',
        designation: 'Sanitation Inspector',
        email: 'staff@gvmc.gov.in',
        mobile: '9848023456'
      });
    } else if (role === 'Admin') {
      loginUser({
        role: 'Admin',
        fullName: 'Dr. P. Naresh Kumar',
        adminId: 'GVMC-ADM-101',
        department: 'Public Health & Sanitation Division',
        email: 'admin@gvmc.gov.in',
        mobile: '8912746401'
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header Emblem */}
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-4 mb-4">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/e/e0/Emblem_of_Andhra_Pradesh.svg" 
            alt="GVMC Emblem"
            className="w-12 h-12 object-contain"
          />
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white uppercase tracking-tight">
              GREATER VISAKHAPATNAM MUNICIPAL CORPORATION
            </h2>
            <p className="text-xs text-gvmc-blue font-semibold">Official Smart Sanitation Authentication Portal</p>
          </div>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-3 gap-2 bg-slate-100 dark:bg-slate-950 p-1.5 rounded-xl text-xs font-semibold mb-4">
          <button
            onClick={() => { setActiveRole('Citizen'); setErrorMsg(''); }}
            className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
              activeRole === 'Citizen' ? 'bg-gvmc-navy text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            Citizen / Resident
          </button>

          <button
            onClick={() => { setActiveRole('Staff'); setErrorMsg(''); }}
            className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
              activeRole === 'Staff' ? 'bg-gvmc-navy text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <HardHat className="w-3.5 h-3.5" />
            Sanitation Staff
          </button>

          <button
            onClick={() => { setActiveRole('Admin'); setErrorMsg(''); }}
            className={`py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
              activeRole === 'Admin' ? 'bg-gvmc-navy text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            GVMC Admin
          </button>
        </div>

        {/* Login vs Sign Up Mode Switcher */}
        <div className="flex items-center justify-between mb-4 border-b border-slate-200 dark:border-slate-800 pb-2">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider">
            {authMode === 'login' ? `${activeRole} Portal Login` : `New ${activeRole} Registration`}
          </h3>

          <div className="text-xs text-slate-500">
            {authMode === 'login' ? (
              <span>Don't have an account? <button onClick={() => setAuthMode('signup')} className="font-bold text-gvmc-navy dark:text-cyan-400 hover:underline">Sign Up</button></span>
            ) : (
              <span>Already registered? <button onClick={() => setAuthMode('login')} className="font-bold text-gvmc-navy dark:text-cyan-400 hover:underline">Login Here</button></span>
            )}
          </div>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={authMode === 'login' ? handleLoginSubmit : handleSignUpSubmit} className="space-y-3 text-xs">
          
          {/* Sign Up Specific Full Name */}
          {authMode === 'signup' && (
            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Full Name *</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter official full name"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-gvmc-navy"
                required
              />
            </div>
          )}

          {/* Sanitation Staff Specific Fields */}
          {activeRole === 'Staff' && (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Employee ID *</label>
                <input
                  type="text"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  placeholder="e.g. GVMC-EMP-6201"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-gvmc-navy font-mono"
                  required
                />
              </div>

              {authMode === 'signup' && (
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Designation</label>
                  <select
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white"
                  >
                    <option value="Sanitation Inspector">Sanitation Inspector</option>
                    <option value="Ward Supervisor">Ward Supervisor</option>
                    <option value="Compactor Driver">Compactor Driver</option>
                    <option value="Sanitation Field Staff">Sanitation Field Staff</option>
                  </select>
                </div>
              )}

              {authMode === 'signup' && (
                <div className="col-span-2">
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Assigned Ward</label>
                  <select
                    value={assignedWard}
                    onChange={(e) => setAssignedWard(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white"
                  >
                    {gvmcWards.map(w => (
                      <option key={w.id} value={w.name}>{w.name} ({w.zone})</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          {/* Admin Specific Fields */}
          {activeRole === 'Admin' && (
            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Admin Official ID *</label>
              <input
                type="text"
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                placeholder="e.g. GVMC-ADM-101"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white font-mono"
                required
              />
            </div>
          )}

          {/* Email / Mobile */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@gvmc.gov.in"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-gvmc-navy"
                required={activeRole !== 'Staff'}
              />
            </div>
            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Mobile Number</label>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="10-digit mobile"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-gvmc-navy font-mono"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Password *</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-gvmc-navy"
              required
            />
          </div>

          {authMode === 'signup' && (
            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Confirm Password *</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white"
                required
              />
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2.5 bg-gvmc-navy hover:bg-gvmc-darkblue text-white font-extrabold text-xs rounded-lg shadow transition-all uppercase tracking-wider mt-2"
          >
            {authMode === 'login' ? `Login to ${activeRole} Dashboard` : `Register New ${activeRole} Account`}
          </button>
        </form>

        {/* Quick Demo Login Shortcut Section */}
        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-center">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-2">
            Instant Demo Single Click Sign-In
          </span>
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => handleQuickDemoLogin('Citizen')}
              className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-[11px] font-semibold rounded border border-slate-300 dark:border-slate-700"
            >
              Demo Citizen
            </button>
            <button
              onClick={() => handleQuickDemoLogin('Staff')}
              className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-[11px] font-semibold rounded border border-slate-300 dark:border-slate-700"
            >
              Demo Staff
            </button>
            <button
              onClick={() => handleQuickDemoLogin('Admin')}
              className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-[11px] font-semibold rounded border border-slate-300 dark:border-slate-700 text-gvmc-navy font-bold"
            >
              Demo Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
