import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Droplets,
  Bell,
  Menu,
  X,
  User as UserIcon,
  LogOut,
  Shield,
  Wrench,
  Activity,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
} from 'lucide-react';
import { TeamInfoModal } from '../maintenance/TeamInfoModal';

export const Header: React.FC<{ onOpenLogin: () => void }> = ({ onOpenLogin }) => {
  const {
    currentUser,
    currentRole,
    currentView,
    navigateTo,
    logout,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    loginAs,
    simulateBurstAlert,
    selectedVendorTeam,
    setSelectedVendorTeam,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [demoSwitchOpen, setDemoSwitchOpen] = useState(false);
  const [teamInfoModalOpen, setTeamInfoModalOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleNav = (view: string) => {
    navigateTo(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleNav(currentUser ? (currentRole === 'citizen' ? 'citizen-dashboard' : currentRole === 'admin' ? 'admin-dashboard' : 'maintenance') : 'landing')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-sky-500 flex items-center justify-center text-white shadow-sm shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <div className="text-base font-bold tracking-tight text-slate-900 flex items-center gap-1.5 leading-none">
                AquaGuard
                <span className="text-[10px] font-semibold uppercase tracking-wider text-cyan-600 bg-cyan-50 border border-cyan-200/60 rounded px-1.5 py-0.5">
                  Smart City
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block mt-0.5">
                Water Leakage Monitoring System
              </p>
            </div>
          </button>
        </div>

        {/* Zone 2: Navigation Links (Clean text) */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            onClick={() => handleNav('landing')}
            className={`transition-colors hover:text-slate-900 ${currentView === 'landing' ? 'text-cyan-700 font-semibold' : ''}`}
          >
            Home
          </button>
          <button
            onClick={() => handleNav('how-it-works')}
            className={`transition-colors hover:text-slate-900 ${currentView === 'how-it-works' ? 'text-cyan-700 font-semibold' : ''}`}
          >
            How It Works
          </button>
          <button
            onClick={() => handleNav('live-map')}
            className={`transition-colors hover:text-slate-900 ${currentView === 'live-map' ? 'text-cyan-700 font-semibold' : ''}`}
          >
            Live Map
          </button>
          <button
            onClick={() => handleNav('sensor-monitoring')}
            className={`transition-colors hover:text-slate-900 ${currentView === 'sensor-monitoring' ? 'text-cyan-700 font-semibold' : ''}`}
          >
            IoT Sensors
          </button>
          <button
            onClick={() => handleNav('report-leakage')}
            className={`transition-colors hover:text-slate-900 ${currentView === 'report-leakage' ? 'text-cyan-700 font-semibold' : ''}`}
          >
            Report Leakage
          </button>
          {currentUser && (
            <button
              onClick={() => handleNav(currentRole === 'citizen' ? 'citizen-dashboard' : currentRole === 'admin' ? 'admin-dashboard' : 'maintenance')}
              className={`transition-colors hover:text-slate-900 ${currentView.includes('dashboard') || currentView === 'maintenance' ? 'text-cyan-700 font-semibold' : ''}`}
            >
              Dashboard
            </button>
          )}
        </nav>

        {/* Zone 3: Actions & Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Team Alpha / Beta explainer pill */}
          <button
            onClick={() => setTeamInfoModalOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-cyan-200 bg-cyan-50/70 hover:bg-cyan-100/80 text-cyan-900 text-xs font-semibold transition-colors"
            title="Learn about Team Alpha and Team Beta"
          >
            <Wrench className="w-3.5 h-3.5 text-cyan-700" />
            <span>Teams Alpha & Beta</span>
          </button>

          {/* Quick Demo Switcher Pill (Great for presentations) */}
          <div className="relative">
            <button
              onClick={() => setDemoSwitchOpen(!demoSwitchOpen)}
              className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center gap-1.5 transition-colors"
              title="Switch demo persona for project demonstration"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="hidden sm:inline">Role:</span>
              <span className="capitalize text-cyan-800 font-bold">
                {currentRole === 'maintenance' ? selectedVendorTeam || 'Team Alpha' : currentRole}
              </span>
              <ChevronDown className="w-3 h-3 text-slate-500" />
            </button>

            {demoSwitchOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50 text-xs">
                <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Quick Switch Persona
                </div>
                <button
                  onClick={() => {
                    loginAs('citizen');
                    setDemoSwitchOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left flex items-center gap-2.5 hover:bg-slate-50 transition-colors ${
                    currentRole === 'citizen' && currentUser ? 'bg-cyan-50 text-cyan-900 font-semibold' : 'text-slate-700'
                  }`}
                >
                  <UserIcon className="w-4 h-4 text-cyan-600 shrink-0" />
                  <div>
                    <div className="font-bold">Citizen Persona</div>
                    <div className="text-[10px] text-slate-500">Vishal Yadav (Mira Road)</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    loginAs('admin');
                    setDemoSwitchOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left flex items-center gap-2.5 hover:bg-slate-50 transition-colors ${
                    currentRole === 'admin' && currentUser ? 'bg-indigo-50 text-indigo-900 font-semibold' : 'text-slate-700'
                  }`}
                >
                  <Shield className="w-4 h-4 text-indigo-600 shrink-0" />
                  <div>
                    <div className="font-bold">Admin Officer</div>
                    <div className="text-[10px] text-slate-500">Dr. Rajesh Kulkarni (MBMC Authority)</div>
                  </div>
                </button>

                <div className="px-3 pt-2 pb-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-t border-slate-100 mt-1">
                  Vendor Maintenance Crews
                </div>

                <button
                  onClick={() => {
                    loginAs('maintenance');
                    setSelectedVendorTeam('Team Alpha');
                    setDemoSwitchOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left flex items-center gap-2.5 hover:bg-slate-50 transition-colors ${
                    currentRole === 'maintenance' && selectedVendorTeam === 'Team Alpha'
                      ? 'bg-blue-50 text-blue-900 font-semibold'
                      : 'text-slate-700'
                  }`}
                >
                  <Wrench className="w-4 h-4 text-blue-600 shrink-0" />
                  <div>
                    <div className="font-bold flex items-center gap-1.5">
                      <span>Team Alpha</span>
                      <span className="text-[9px] px-1.5 py-0.2 bg-blue-100 text-blue-800 rounded font-semibold">Zone A</span>
                    </div>
                    <div className="text-[10px] text-slate-500">Rapid Response (Anil Gaikwad)</div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    loginAs('maintenance');
                    setSelectedVendorTeam('Team Beta');
                    setDemoSwitchOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left flex items-center gap-2.5 hover:bg-slate-50 transition-colors ${
                    currentRole === 'maintenance' && selectedVendorTeam === 'Team Beta'
                      ? 'bg-amber-50 text-amber-900 font-semibold'
                      : 'text-slate-700'
                  }`}
                >
                  <Wrench className="w-4 h-4 text-amber-600 shrink-0" />
                  <div>
                    <div className="font-bold flex items-center gap-1.5">
                      <span>Team Beta</span>
                      <span className="text-[9px] px-1.5 py-0.2 bg-amber-100 text-amber-800 rounded font-semibold">Zone B</span>
                    </div>
                    <div className="text-[10px] text-slate-500">Heavy Trunk Repair (Suresh Patel)</div>
                  </div>
                </button>
                <div className="border-t border-slate-100 my-1 pt-1 px-3">
                  <button
                    onClick={() => {
                      simulateBurstAlert();
                      setDemoSwitchOpen(false);
                    }}
                    className="w-full text-left py-1 text-[11px] font-medium text-rose-600 hover:text-rose-700 flex items-center gap-1.5"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Simulate Pipe Burst Alarm
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
              className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="View notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifDropdownOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 animate-in fade-in-50 duration-150">
                <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900">Notifications</span>
                    <span className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-full font-mono">
                      {unreadCount} unread
                    </span>
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-xs text-cyan-600 hover:text-cyan-800 font-medium"
                    >
                      Mark all as read
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                  {notifications.slice(0, 6).map(notif => (
                    <div
                      key={notif.id}
                      onClick={() => {
                        markNotificationRead(notif.id);
                        if (notif.linkTarget) handleNav(notif.linkTarget);
                        setNotifDropdownOpen(false);
                      }}
                      className={`px-4 py-3 hover:bg-slate-50 cursor-pointer transition-colors ${!notif.read ? 'bg-cyan-50/40' : ''}`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                            notif.type === 'critical'
                              ? 'bg-rose-500'
                              : notif.type === 'alert'
                              ? 'bg-amber-500'
                              : notif.type === 'success'
                              ? 'bg-emerald-500'
                              : 'bg-cyan-500'
                          }`}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-slate-900 truncate">
                            {notif.title}
                          </p>
                          <p className="text-xs text-slate-600 line-clamp-2 mt-0.5 leading-relaxed">
                            {notif.message}
                          </p>
                          <p className="text-[10px] text-slate-400 mt-1 font-mono">{notif.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-100 px-4 py-2 text-center">
                  <button
                    onClick={() => {
                      handleNav('alerts');
                      setNotifDropdownOpen(false);
                    }}
                    className="text-xs font-semibold text-cyan-600 hover:text-cyan-800"
                  >
                    View All Live System Alerts &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Primary Action Button: Report Leakage */}
          <button
            onClick={() => handleNav('report-leakage')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-500 active:bg-cyan-700 rounded-lg shadow-xs shadow-cyan-600/30 transition-colors whitespace-nowrap"
          >
            <Droplets className="w-3.5 h-3.5" />
            Report Leakage
          </button>

          {/* User Profile or Login */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                aria-label="User menu"
              >
                <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-semibold text-xs flex items-center justify-center">
                  {currentUser.name.charAt(0)}
                </div>
                <div className="hidden md:block text-left">
                  <div className="text-xs font-semibold text-slate-800 leading-tight truncate max-w-[120px]">
                    {currentUser.name}
                  </div>
                  <div className="text-[10px] text-slate-500 capitalize">{currentUser.role}</div>
                </div>
              </button>

              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50 text-xs">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="font-semibold text-slate-900 truncate">{currentUser.name}</p>
                    <p className="text-slate-500 text-[11px] truncate">{currentUser.email}</p>
                  </div>
                  <button
                    onClick={() => {
                      handleNav('profile');
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <UserIcon className="w-3.5 h-3.5 text-slate-400" />
                    My Profile
                  </button>
                  <button
                    onClick={() => {
                      handleNav(currentRole === 'citizen' ? 'citizen-dashboard' : currentRole === 'admin' ? 'admin-dashboard' : 'maintenance');
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <Activity className="w-3.5 h-3.5 text-slate-400" />
                    My Dashboard
                  </button>
                  <div className="border-t border-slate-100 my-1"></div>
                  <button
                    onClick={() => {
                      logout();
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left text-rose-600 hover:bg-rose-50 flex items-center gap-2 font-medium"
                  >
                    <LogOut className="w-3.5 h-3.5 text-rose-500" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenLogin}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors whitespace-nowrap"
            >
              Sign In
            </button>
          )}

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg animate-in slide-in-from-top duration-150">
          <button
            onClick={() => handleNav('landing')}
            className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            Home
          </button>
          <button
            onClick={() => handleNav('how-it-works')}
            className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            How It Works
          </button>
          <button
            onClick={() => handleNav('live-map')}
            className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            Live Water Map
          </button>
          <button
            onClick={() => handleNav('sensor-monitoring')}
            className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            IoT Sensor Monitoring
          </button>
          <button
            onClick={() => handleNav('report-leakage')}
            className="w-full text-left px-3 py-2 text-sm font-medium text-cyan-700 bg-cyan-50 rounded-lg font-semibold"
          >
            Report Leakage
          </button>
          {currentUser && (
            <button
              onClick={() => handleNav(currentRole === 'citizen' ? 'citizen-dashboard' : currentRole === 'admin' ? 'admin-dashboard' : 'maintenance')}
              className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
            >
              Role Dashboard ({currentRole})
            </button>
          )}
          {!currentUser && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="w-full text-center px-4 py-2 text-sm font-semibold text-white bg-slate-900 rounded-lg"
            >
              Sign In / Demo Login
            </button>
          )}
        </div>
      )}

      {/* Team Alpha & Beta Information Modal */}
      <TeamInfoModal
        isOpen={teamInfoModalOpen}
        onClose={() => setTeamInfoModalOpen(false)}
      />
    </header>
  );
};
