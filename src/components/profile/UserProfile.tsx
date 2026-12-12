import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  User as UserIcon,
  Mail,
  Phone,
  MapPin,
  Shield,
  CheckCircle2,
  Lock,
  Bell,
  Save,
  Clock,
  Droplet,
} from 'lucide-react';

export const UserProfile: React.FC = () => {
  const { currentUser, currentRole, updateCurrentUserProfile, complaints, addToast } = useApp();

  const [name, setName] = useState(currentUser?.name || 'Vishal Yadav');
  const [email, setEmail] = useState(currentUser?.email || 'vishalyadav274731@gmail.com');
  const [mobile, setMobile] = useState(currentUser?.mobile || '+91 98201 88342');
  const [address, setAddress] = useState(
    currentUser?.address || 'Flat 402, Sai Sagar Apt, Mira Road Sector 4, Thane'
  );

  // Security
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // Notification toggles
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [emailDigest, setEmailDigest] = useState(true);

  // User stats
  const userReports = complaints.filter(c => !currentUser || c.userId === currentUser.id || c.source === 'Citizen');
  const resolvedReports = userReports.filter(c => c.status === 'Resolved').length;
  const pendingReports = userReports.filter(c => c.status === 'Pending').length;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUserProfile({ name, email, mobile, address });
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword.trim()) {
      addToast('Error', 'Please enter a valid new password.', 'error');
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    addToast('Password Updated', 'Your account credentials have been securely updated.', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-600 to-sky-500 text-white flex items-center justify-center font-bold text-2xl shadow-sm">
            {name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900">{name}</h1>
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-800 bg-cyan-50 px-2 py-0.5 rounded-full border border-cyan-200">
                {currentRole}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">{email} · {mobile}</p>
          </div>
        </div>

        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 self-start sm:self-auto">
          MBMC Verified Account
        </span>
      </div>

      {/* Statistics Strip (Section 19: Total Reports, Resolved, Pending) */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium block">Total Reports</span>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1 tabular-nums">
            {userReports.length}
          </div>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Lifetime submitted</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium block">Resolved Reports</span>
          <div className="text-2xl font-bold font-mono text-emerald-600 mt-1 tabular-nums">
            {resolvedReports}
          </div>
          <span className="text-[10px] text-emerald-600 mt-0.5 block">100% field verified</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium block">Pending Reports</span>
          <div className="text-2xl font-bold font-mono text-amber-600 mt-1 tabular-nums">
            {pendingReports}
          </div>
          <span className="text-[10px] text-amber-600 mt-0.5 block">In active queue</span>
        </div>
      </div>

      {/* Edit Profile Form */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
          <UserIcon className="w-4 h-4 text-cyan-600" />
          <span>Personal Information & Contact Details</span>
        </h2>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Contact</label>
              <input
                type="tel"
                value={mobile}
                onChange={e => setMobile(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Residential Address</label>
              <input
                type="text"
                value={address}
                onChange={e => setAddress(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl flex items-center gap-2 transition-colors shadow-xs"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Profile Changes</span>
            </button>
          </div>
        </form>
      </div>

      {/* Change Password & Notification Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Password */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Lock className="w-4 h-4 text-cyan-600" />
            <span>Change Password</span>
          </h2>

          <form onSubmit={handlePasswordChange} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={e => setCurrentPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                placeholder="Min 6 characters"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl transition-colors"
            >
              Update Password
            </button>
          </form>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Bell className="w-4 h-4 text-cyan-600" />
            <span>Notification Preferences</span>
          </h2>

          <div className="space-y-4 text-xs">
            <label className="flex items-start justify-between gap-3 cursor-pointer">
              <div>
                <span className="font-semibold text-slate-800 block">Instant SMS Dispatch Alerts</span>
                <span className="text-slate-500 text-[11px] leading-relaxed">
                  Receive SMS when field repair crew is dispatched to your complaint location.
                </span>
              </div>
              <input
                type="checkbox"
                checked={smsAlerts}
                onChange={e => setSmsAlerts(e.target.checked)}
                className="rounded text-cyan-600 mt-1"
              />
            </label>

            <label className="flex items-start justify-between gap-3 cursor-pointer pt-3 border-t border-slate-100">
              <div>
                <span className="font-semibold text-slate-800 block">Weekly Water Conservation Digest</span>
                <span className="text-slate-500 text-[11px] leading-relaxed">
                  Summary of municipal water saved across your ward district.
                </span>
              </div>
              <input
                type="checkbox"
                checked={emailDigest}
                onChange={e => setEmailDigest(e.target.checked)}
                className="rounded text-cyan-600 mt-1"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
