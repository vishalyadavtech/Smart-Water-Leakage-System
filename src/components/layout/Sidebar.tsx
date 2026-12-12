import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Droplet,
  FileText,
  Search,
  MapPin,
  Activity,
  AlertTriangle,
  Wrench,
  Users,
  BarChart3,
  User as UserIcon,
  HelpCircle,
  Settings,
  Flame,
  CheckCircle,
  Zap,
} from 'lucide-react';

interface SidebarNavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  highlight?: boolean;
  badge?: number;
  badgeColor?: string;
}

export const Sidebar: React.FC = () => {
  const {
    currentRole,
    currentView,
    navigateTo,
    complaints,
    alerts,
    maintenanceJobs,
    sensors,
    simulateBurstAlert,
  } = useApp();

  const activeAlertsCount = alerts.filter(a => a.status === 'Active').length;
  const pendingComplaintsCount = complaints.filter(c => c.status === 'Pending').length;
  const activeJobsCount = maintenanceJobs.filter(j => j.status !== 'Closed' && j.status !== 'Verified').length;
  const abnormalSensorsCount = sensors.filter(s => s.status === 'Abnormal' || s.status === 'Critical Leak').length;

  // Items per role
  const citizenItems: SidebarNavItem[] = [
    { id: 'citizen-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'report-leakage', label: 'Report Leakage', icon: Droplet, highlight: true },
    { id: 'my-complaints', label: 'My Complaints', icon: FileText, badge: complaints.length },
    { id: 'track-complaint', label: 'Track Complaint', icon: Search },
    { id: 'live-map', label: 'Public Map', icon: MapPin },
    { id: 'profile', label: 'My Profile', icon: UserIcon },
    { id: 'how-it-works', label: 'Help & Guide', icon: HelpCircle },
  ];

  const adminItems: SidebarNavItem[] = [
    { id: 'admin-dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'live-map', label: 'Live GIS Map', icon: MapPin },
    { id: 'my-complaints', label: 'Complaints', icon: FileText, badge: pendingComplaintsCount },
    { id: 'sensor-monitoring', label: 'Sensor Monitoring', icon: Activity, badge: abnormalSensorsCount, badgeColor: 'rose' },
    { id: 'alerts', label: 'Alerts Center', icon: AlertTriangle, badge: activeAlertsCount, badgeColor: 'rose' },
    { id: 'maintenance', label: 'Maintenance Ops', icon: Wrench, badge: activeJobsCount },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'users', label: 'User Directory', icon: Users },
    { id: 'profile', label: 'Authority Profile', icon: Settings },
  ];

  const maintenanceItems: SidebarNavItem[] = [
    { id: 'maintenance', label: 'Job Dispatch Queue', icon: Wrench, badge: activeJobsCount },
    { id: 'live-map', label: 'Field Navigation Map', icon: MapPin },
    { id: 'sensor-monitoring', label: 'Sensor Readouts', icon: Activity },
    { id: 'my-complaints', label: 'All Complaints', icon: FileText },
    { id: 'profile', label: 'Crew Profile', icon: UserIcon },
  ];

  const navItems =
    currentRole === 'citizen'
      ? citizenItems
      : currentRole === 'admin'
      ? adminItems
      : maintenanceItems;

  return (
    <aside className="w-64 shrink-0 bg-white border-r border-slate-200 hidden md:flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Role Banner */}
      <div className="p-4 border-b border-slate-100 bg-slate-50/70">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            {currentRole === 'citizen'
              ? 'Citizen Portal'
              : currentRole === 'admin'
              ? 'Command Center'
              : 'Maintenance Desk'}
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="System Online" />
        </div>
        <p className="text-xs font-semibold text-slate-800 mt-1 truncate">
          {currentRole === 'citizen'
            ? 'Mira-Bhayandar Zone'
            : currentRole === 'admin'
            ? 'MBMC Central SCADA'
            : 'Field Ops Division'}
        </p>
      </div>

      {/* Nav Menu */}
      <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-colors ${
                isActive
                  ? 'bg-cyan-50 text-cyan-900 font-semibold'
                  : item.highlight
                  ? 'text-cyan-700 hover:bg-cyan-50/60 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 ${
                    isActive
                      ? 'text-cyan-600'
                      : item.highlight
                      ? 'text-cyan-600'
                      : 'text-slate-400 group-hover:text-slate-600'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge !== undefined && item.badge > 0 && (
                <span
                  className={`px-1.5 py-0.5 text-[10px] font-mono font-semibold rounded-md ${
                    item.badgeColor === 'rose'
                      ? 'bg-rose-100 text-rose-700'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Emergency Simulation Box (for Demo) */}
      <div className="p-3 border-t border-slate-100 bg-slate-50/50">
        <div className="p-3 rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span>Interactive Demo Action</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
            Trigger a simulated pipe burst to see automated IoT alerts & dispatch in real-time.
          </p>
          <button
            onClick={simulateBurstAlert}
            className="w-full mt-2.5 px-2.5 py-1.5 text-[11px] font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
          >
            <Flame className="w-3 h-3 text-rose-600" />
            Trigger Pipe Rupture
          </button>
        </div>
      </div>
    </aside>
  );
};
