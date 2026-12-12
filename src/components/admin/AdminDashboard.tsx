import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Complaint } from '../../types';
import { ComplaintReviewModal } from './ComplaintReviewModal';
import {
  Activity,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Droplet,
  Radio,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  MapPin,
  Wrench,
  Shield,
  Filter,
  BarChart3,
  Flame,
  ChevronRight,
  RefreshCw,
  Eye,
  Check,
  X,
  Sparkles,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    analytics,
    complaints,
    sensors,
    alerts,
    navigateTo,
    assignTeamToComplaint,
    resolveAlert,
    simulateBurstAlert,
    adminAssignVendor,
    loginAs,
    setSelectedVendorTeam,
    addToast,
  } = useApp();

  const [timeRange, setTimeRange] = useState<'today' | '7d' | '30d'>('7d');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [complaintSectionTab, setComplaintSectionTab] = useState<'new' | 'verification' | 'all'>('new');

  const handleQuickAssign = (complaintId: string, teamName: 'Team Alpha' | 'Team Beta') => {
    adminAssignVendor(
      complaintId,
      teamName,
      'Within 24 Hours',
      `Assigned by Municipal Admin. Priority dispatch to ${teamName}.`
    );
    setSelectedVendorTeam(teamName);
    addToast(
      `Dispatched to ${teamName}!`,
      `${complaintId} assigned. Visible in ${teamName} Vendor Desk.`,
      'success'
    );
  };

  // Filter complaints based on workflow stages
  const newComplaints = complaints.filter(
    c => c.status === 'Submitted' || c.status === 'Pending' || c.status === 'Approved'
  );
  const pendingVerificationComplaints = complaints.filter(c => c.status === 'Repair Completed');
  const activeAlerts = alerts.filter(a => a.status === 'Active').slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Top Banner & Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">
              Water Management Command Center
            </h1>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Mira-Bhayandar Municipal Corporation (MBMC) · Urban SCADA Supervisory Control
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={simulateBurstAlert}
            className="px-3 py-2 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Flame className="w-3.5 h-3.5 text-rose-600" />
            <span>Simulate Alarm</span>
          </button>

          <button
            onClick={() => navigateTo('live-map')}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors flex items-center gap-1.5"
          >
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>Live GIS Screen</span>
          </button>
        </div>
      </div>

      {/* 6 Top Statistics (Section 11) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {/* Metric 1 */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Active Leakage
          </span>
          <div className="text-2xl font-extrabold text-slate-900 mt-1.5 font-mono tabular-nums">
            {analytics.activeLeakages}
          </div>
          <span className="text-[10px] text-rose-600 font-semibold block mt-1">
            +3 new today
          </span>
        </div>

        {/* Metric 2 */}
        <div className="p-4 rounded-2xl bg-white border border-rose-200/80 bg-rose-50/20 shadow-2xs">
          <span className="text-[11px] font-semibold text-rose-800 uppercase tracking-wider block flex items-center justify-between">
            Critical Alerts
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          </span>
          <div className="text-2xl font-extrabold text-rose-600 mt-1.5 font-mono tabular-nums">
            {analytics.criticalAlerts}
          </div>
          <span className="text-[10px] text-rose-600 font-semibold block mt-1">
            Immediate dispatch
          </span>
        </div>

        {/* Metric 3 */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Pending Queue
          </span>
          <div className="text-2xl font-extrabold text-amber-600 mt-1.5 font-mono tabular-nums">
            {analytics.pendingComplaints}
          </div>
          <span className="text-[10px] text-amber-700 block mt-1">Awaiting inspection</span>
        </div>

        {/* Metric 4 */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Resolved Today
          </span>
          <div className="text-2xl font-extrabold text-emerald-600 mt-1.5 font-mono tabular-nums">
            {analytics.resolvedToday}
          </div>
          <span className="text-[10px] text-emerald-600 font-semibold block mt-1">
            98.4% target met
          </span>
        </div>

        {/* Metric 5 */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Water Loss Est.
          </span>
          <div className="text-2xl font-extrabold text-cyan-800 mt-1.5 font-mono tabular-nums">
            {analytics.waterLossEstimateHourlyLiters.toLocaleString()}
            <span className="text-xs font-normal text-slate-500 ml-1">L/h</span>
          </div>
          <span className="text-[10px] text-slate-500 block mt-1">Grid differential</span>
        </div>

        {/* Metric 6 */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Sensors Online
          </span>
          <div className="text-2xl font-extrabold text-slate-900 mt-1.5 font-mono tabular-nums">
            {analytics.sensorsOnlinePercentage}%
          </div>
          <span className="text-[10px] text-emerald-600 font-semibold block mt-1">
            122 of 128 nominal
          </span>
        </div>
      </div>

      {/* High-Visibility Dispatch Center: Solves "User submits to admin but not going to vendor / alpha clearly" */}
      {newComplaints.length > 0 && (
        <div className="bg-gradient-to-r from-amber-500/10 via-cyan-500/10 to-blue-500/10 border-2 border-amber-300/80 rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-amber-200/60">
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-amber-500 animate-ping" />
              <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <span>New Citizen Complaints Awaiting Vendor Assignment</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500 text-white font-mono">
                  {newComplaints.length} Pending
                </span>
              </h2>
            </div>
            <span className="text-xs text-amber-900 font-medium">
              Assign to <strong>Team Alpha</strong> (Rapid Action) or <strong>Team Beta</strong> (Heavy Repair)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-3.5">
            {newComplaints.map(item => (
              <div
                key={item.id}
                className="bg-white rounded-xl p-4 border border-slate-200 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-900 text-sm">{item.id}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                        {item.status}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        item.severity === 'Critical'
                          ? 'bg-rose-100 text-rose-800'
                          : item.severity === 'High'
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {item.severity} Priority
                    </span>
                  </div>

                  <div className="mt-2 text-xs">
                    <span className="font-bold text-slate-900 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      <span>{item.location}</span>
                    </span>
                    <p className="text-[11px] text-slate-600 line-clamp-1 mt-0.5 pl-5">
                      {item.leakageType} · Reporter: <strong className="text-slate-800">{item.userName}</strong>
                    </p>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => handleQuickAssign(item.id, 'Team Alpha')}
                    className="flex-1 py-1.5 px-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1 shadow-2xs"
                    title="Assign to Team Alpha (Zone A Rapid Response)"
                  >
                    <Wrench className="w-3 h-3 text-cyan-200" />
                    <span>⚡ Assign Team Alpha</span>
                  </button>

                  <button
                    onClick={() => handleQuickAssign(item.id, 'Team Beta')}
                    className="flex-1 py-1.5 px-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1 shadow-2xs"
                    title="Assign to Team Beta (Zone B Heavy Mainline Repair)"
                  >
                    <Wrench className="w-3 h-3 text-amber-200" />
                    <span>⚡ Assign Team Beta</span>
                  </button>

                  <button
                    onClick={() => setSelectedComplaint(item)}
                    className="py-1.5 px-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                  >
                    <Eye className="w-3 h-3 text-slate-600" />
                    <span>Dossier</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Grid: Interactive Charts Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 cols: 7-Day Trend Chart & Flow Telemetry */}
        <div className="lg:col-span-8 space-y-6">
          {/* Chart 1: Leakage Reports Last 7 Days (SVG line chart) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Leakage Incident Volume — Last 7 Days
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Citizen reports vs IoT acoustic anomalies detected
                </p>
              </div>

              {/* Timeframe selector */}
              <div className="flex items-center bg-slate-100 rounded-xl p-0.5 text-xs font-medium">
                {(['today', '7d', '30d'] as const).map(t => (
                  <button
                    key={t}
                    onClick={() => setTimeRange(t)}
                    className={`px-3 py-1 rounded-lg uppercase tracking-wider text-[11px] font-semibold transition-colors ${
                      timeRange === t ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* SVG Line / Area Graph */}
            <div className="h-60 w-full relative">
              <svg viewBox="0 0 500 200" className="w-full h-full">
                <defs>
                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0284c7" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Gridlines */}
                <line x1="40" y1="30" x2="480" y2="30" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="40" y1="80" x2="480" y2="80" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="40" y1="130" x2="480" y2="130" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="40" y1="170" x2="480" y2="170" stroke="#cbd5e1" strokeWidth="1" />

                {/* Y Axis Labels */}
                <text x="30" y="34" fill="#94a3b8" fontSize="10" textAnchor="end" fontFamily="monospace">40</text>
                <text x="30" y="84" fill="#94a3b8" fontSize="10" textAnchor="end" fontFamily="monospace">25</text>
                <text x="30" y="134" fill="#94a3b8" fontSize="10" textAnchor="end" fontFamily="monospace">10</text>
                <text x="30" y="174" fill="#94a3b8" fontSize="10" textAnchor="end" fontFamily="monospace">0</text>

                {/* Citizen reports Area + Line: data points [12, 18, 14, 25, 22, 28, 24] */}
                <path
                  d="M 50 140 L 120 115 L 190 130 L 260 85 L 330 95 L 400 65 L 470 78 L 470 170 L 50 170 Z"
                  fill="url(#areaGradient)"
                />
                <path
                  d="M 50 140 L 120 115 L 190 130 L 260 85 L 330 95 L 400 65 L 470 78"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* IoT Sensor detections line: data points [8, 11, 15, 14, 20, 24, 22] */}
                <path
                  d="M 50 155 L 120 142 L 190 125 L 260 130 L 330 105 L 400 88 L 470 95"
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                />

                {/* Data Points on Citizen Line */}
                {[
                  { x: 50, y: 140, v: '12' },
                  { x: 120, y: 115, v: '18' },
                  { x: 190, y: 130, v: '14' },
                  { x: 260, y: 85, v: '25' },
                  { x: 330, y: 95, v: '22' },
                  { x: 400, y: 65, v: '28' },
                  { x: 470, y: 78, v: '24' },
                ].map((pt, i) => (
                  <circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r="4"
                    fill="#ffffff"
                    stroke="#0284c7"
                    strokeWidth="2.5"
                  />
                ))}

                {/* X Axis Labels */}
                <text x="50" y="190" fill="#64748b" fontSize="10" textAnchor="middle">02 Oct</text>
                <text x="120" y="190" fill="#64748b" fontSize="10" textAnchor="middle">03 Oct</text>
                <text x="190" y="190" fill="#64748b" fontSize="10" textAnchor="middle">04 Oct</text>
                <text x="260" y="190" fill="#64748b" fontSize="10" textAnchor="middle">05 Oct</text>
                <text x="330" y="190" fill="#64748b" fontSize="10" textAnchor="middle">06 Oct</text>
                <text x="400" y="190" fill="#64748b" fontSize="10" textAnchor="middle">07 Oct</text>
                <text x="470" y="190" fill="#0284c7" fontSize="10" fontWeight="bold" textAnchor="middle">Today</text>
              </svg>
            </div>

            <div className="flex items-center justify-between text-xs pt-4 border-t border-slate-100 text-slate-600">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-cyan-600 rounded" />
                  <span>Citizen Complaints (143 total)</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-indigo-500 rounded border-dashed" />
                  <span>IoT Automated Alerts (114 total)</span>
                </span>
              </div>
              <span className="text-[11px] font-mono text-emerald-600 font-semibold">
                Resolution rate: +8.4% WoW
              </span>
            </div>
          </div>

          {/* Chart 2: Leakage By Urban Ward (Bar Chart) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-1">
              Active Leakage Distribution by Municipal Area
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Ward breakdown of uncontained volume and repair tickets
            </p>

            <div className="space-y-3.5">
              {[
                { name: 'Mira Road Sector 4', count: 12, loss: '4,850 L/h', pct: 82, color: 'bg-rose-500' },
                { name: 'Bhayandar Railway Station West', count: 9, loss: '3,200 L/h', pct: 64, color: 'bg-orange-500' },
                { name: 'Bhayandar East Industrial MIDC', count: 7, loss: '2,600 L/h', pct: 52, color: 'bg-amber-500' },
                { name: 'Kashimira Highway Junction', count: 5, loss: '1,100 L/h', pct: 36, color: 'bg-sky-500' },
                { name: 'Dahisar Check Naka', count: 4, loss: '700 L/h', pct: 26, color: 'bg-emerald-500' },
              ].map((ward, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-800">{ward.name}</span>
                    <span className="font-mono text-slate-500">
                      <span className="font-bold text-slate-900">{ward.count} incidents</span> · {ward.loss}
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${ward.color} rounded-full transition-all duration-500`}
                      style={{ width: `${ward.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 cols: Emergency Alerts Queue & Pending Dispatch */}
        <div className="lg:col-span-4 space-y-6">
          {/* Active Alerts Panel */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <h3 className="text-sm font-bold text-slate-900">Live Alert Center</h3>
              </div>
              <button
                onClick={() => navigateTo('alerts')}
                className="text-xs text-cyan-600 hover:text-cyan-800 font-semibold"
              >
                View all ({alerts.length})
              </button>
            </div>

            <div className="divide-y divide-slate-100 mt-2 space-y-1">
              {activeAlerts.map(alert => (
                <div key={alert.id} className="py-3 first:pt-2">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        alert.severity === 'Critical'
                          ? 'bg-rose-100 text-rose-800'
                          : alert.severity === 'High'
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {alert.severity}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{alert.createdAt}</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 mt-1">{alert.title}</h4>
                  <p className="text-[11px] text-slate-600 line-clamp-2 mt-0.5 leading-relaxed">
                    {alert.message}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 truncate max-w-[140px]">
                      {alert.location}
                    </span>
                    <button
                      onClick={() => resolveAlert(alert.id)}
                      className="text-[11px] font-semibold text-emerald-600 hover:text-emerald-800 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200/60"
                    >
                      Acknowledge
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Complaints Workflow Center */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-600" />
                <h3 className="text-sm font-bold text-slate-900">Complaint Management Workflow</h3>
              </div>
              <button
                onClick={() => navigateTo('my-complaints')}
                className="text-xs text-cyan-600 hover:text-cyan-800 font-semibold self-start sm:self-auto"
              >
                All Complaints ({complaints.length}) →
              </button>
            </div>

            {/* Workflow Tabs */}
            <div className="flex items-center gap-1.5 mt-3 p-1 bg-slate-100 rounded-xl text-xs font-medium">
              <button
                onClick={() => setComplaintSectionTab('new')}
                className={`flex-1 py-1.5 px-2 rounded-lg text-center font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                  complaintSectionTab === 'new'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>New / Unassigned</span>
                {newComplaints.length > 0 && (
                  <span className="w-4 h-4 rounded-full bg-amber-500 text-white text-[10px] flex items-center justify-center font-mono">
                    {newComplaints.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setComplaintSectionTab('verification')}
                className={`flex-1 py-1.5 px-2 rounded-lg text-center font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                  complaintSectionTab === 'verification'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Pending Verification</span>
                {pendingVerificationComplaints.length > 0 && (
                  <span className="w-4 h-4 rounded-full bg-teal-500 text-white text-[10px] flex items-center justify-center font-mono animate-pulse">
                    {pendingVerificationComplaints.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setComplaintSectionTab('all')}
                className={`py-1.5 px-2 rounded-lg text-center font-semibold transition-colors ${
                  complaintSectionTab === 'all'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All
              </button>
            </div>

            {/* Tab 1: New Complaints */}
            {complaintSectionTab === 'new' && (
              <div className="divide-y divide-slate-100 mt-2 space-y-1">
                {newComplaints.length === 0 ? (
                  <div className="py-8 text-center text-slate-400 text-xs">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto mb-1 opacity-70" />
                    No new complaints waiting for review.
                  </div>
                ) : (
                  newComplaints.slice(0, 5).map(item => (
                    <div key={item.id} className="py-3">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-slate-900">{item.id}</span>
                          <span
                            className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                              item.status === 'Submitted'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <span
                          className={`text-[10px] font-bold ${
                            item.severity === 'Critical'
                              ? 'text-rose-600'
                              : item.severity === 'High'
                              ? 'text-amber-600'
                              : 'text-slate-500'
                          }`}
                        >
                          {item.severity}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-700 mt-1 font-medium line-clamp-1">
                        {item.leakageType} · {item.location}
                      </p>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono text-slate-400">
                          {item.timeline.submittedAt || item.timeline.reportedAt}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => setSelectedComplaint(item)}
                            className="px-2.5 py-1 text-[11px] font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-1"
                          >
                            <Eye className="w-3 h-3 text-cyan-400" />
                            <span>Review & Assign</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Tab 2: Pending Verification */}
            {complaintSectionTab === 'verification' && (
              <div className="divide-y divide-slate-100 mt-2 space-y-1">
                {pendingVerificationComplaints.length === 0 ? (
                  <div className="py-8 text-center text-slate-400 text-xs">
                    <CheckCircle2 className="w-6 h-6 text-slate-300 mx-auto mb-1" />
                    No completed repairs awaiting sign-off.
                  </div>
                ) : (
                  pendingVerificationComplaints.map(item => (
                    <div key={item.id} className="py-3 bg-teal-50/40 p-2.5 rounded-xl mb-1.5 border border-teal-100">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-teal-950">{item.id}</span>
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-teal-100 text-teal-800">
                            Repair Completed
                          </span>
                        </div>
                        <span className="text-[10px] text-teal-700 font-semibold">
                          {item.assignedTeam}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-700 mt-1 font-medium line-clamp-1">
                        {item.location}
                      </p>

                      {item.repairDetails?.repairNotes && (
                        <p className="text-[10px] text-teal-900 bg-white/80 p-1.5 rounded mt-1.5 line-clamp-2 italic border border-teal-100">
                          "{item.repairDetails.repairNotes}"
                        </p>
                      )}

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono text-slate-400">
                          Repaired: {item.repairDetails?.completedAt || 'Recently'}
                        </span>
                        <button
                          onClick={() => setSelectedComplaint(item)}
                          className="px-2.5 py-1 text-[11px] font-bold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors flex items-center gap-1"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>Verify & Sign-off</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Tab 3: All active complaints */}
            {complaintSectionTab === 'all' && (
              <div className="divide-y divide-slate-100 mt-2 space-y-1">
                {complaints.slice(0, 5).map(item => (
                  <div key={item.id} className="py-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-slate-900">{item.id}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-slate-100 text-slate-700">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-0.5 truncate">{item.location}</p>
                    <div className="mt-1.5 flex justify-end">
                      <button
                        onClick={() => setSelectedComplaint(item)}
                        className="text-[11px] font-semibold text-cyan-700 hover:text-cyan-900"
                      >
                        Inspect Details →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Render Complaint Review & Assignment Modal */}
      {selectedComplaint && (
        <ComplaintReviewModal
          complaint={selectedComplaint}
          onClose={() => setSelectedComplaint(null)}
        />
      )}
    </div>
  );
};
