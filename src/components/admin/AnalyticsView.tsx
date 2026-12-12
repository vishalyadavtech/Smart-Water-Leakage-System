import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  BarChart3,
  TrendingUp,
  PieChart,
  Activity,
  Droplet,
  Calendar,
  Download,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowUpRight,
} from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const { analytics, complaints, sensors, addToast } = useApp();

  const [timeFilter, setTimeFilter] = useState<'Today' | '7 Days' | '30 Days' | 'Custom'>('7 Days');

  const handleExport = () => {
    addToast('Report Exported', 'Municipal telemetry CSV generated and saved to downloads.', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header and Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Water Utility Analytics & SCADA Intelligence
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Aggregated non-revenue water (NRW) telemetry, complaint resolution velocities, and flow anomalies.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-100 rounded-xl p-0.5 text-xs font-medium">
            {(['Today', '7 Days', '30 Days', 'Custom'] as const).map(tf => (
              <button
                key={tf}
                onClick={() => setTimeFilter(tf)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  timeFilter === tf
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          <button
            onClick={handleExport}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl flex items-center gap-2 transition-colors shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Row 1: Sensor Flow Monitoring Chart (Telemetry SCADA view) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyan-600" />
              <h3 className="text-base font-bold text-slate-900">
                SCADA Sensor Flow Telemetry & Anomaly Bounds
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Sector 4 Feeder (Sensor FS-1024) comparison against expected baseline and acoustic leak threshold.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-slate-600">
              <span className="w-3 h-0.5 bg-emerald-500 rounded" />
              <span>Normal Baseline (30 L/min)</span>
            </span>
            <span className="flex items-center gap-1.5 text-slate-600">
              <span className="w-3 h-0.5 bg-cyan-600 rounded" />
              <span>Observed Flow Rate</span>
            </span>
            <span className="flex items-center gap-1.5 text-rose-600 font-semibold">
              <span className="w-3 h-0.5 bg-rose-500 rounded border-dashed" />
              <span>Critical Breach (&gt;40 L/min)</span>
            </span>
          </div>
        </div>

        {/* High Precision SVG Flow Chart */}
        <div className="h-64 w-full relative">
          <svg viewBox="0 0 600 220" className="w-full h-full">
            <defs>
              <linearGradient id="flowAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.3" />
                <stop offset="60%" stopColor="#0284c7" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Gridlines */}
            <line x1="50" y1="30" x2="570" y2="30" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="50" y1="75" x2="570" y2="75" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="50" y1="120" x2="570" y2="120" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="50" y1="165" x2="570" y2="165" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="50" y1="190" x2="570" y2="190" stroke="#cbd5e1" strokeWidth="1" />

            {/* Y axis text */}
            <text x="40" y="34" fill="#94a3b8" fontSize="10" textAnchor="end" fontFamily="monospace">60 L</text>
            <text x="40" y="79" fill="#94a3b8" fontSize="10" textAnchor="end" fontFamily="monospace">45 L</text>
            <text x="40" y="124" fill="#94a3b8" fontSize="10" textAnchor="end" fontFamily="monospace">30 L</text>
            <text x="40" y="169" fill="#94a3b8" fontSize="10" textAnchor="end" fontFamily="monospace">15 L</text>
            <text x="40" y="194" fill="#94a3b8" fontSize="10" textAnchor="end" fontFamily="monospace">0 L</text>

            {/* Normal baseline threshold (dashed line at 30 L/min, y=120) */}
            <line x1="50" y1="120" x2="570" y2="120" stroke="#10b981" strokeWidth="2" strokeDasharray="4 4" />

            {/* Critical alert threshold (dashed red line at 40 L/min, y=90) */}
            <line x1="50" y1="90" x2="570" y2="90" stroke="#f43f5e" strokeWidth="2" strokeDasharray="6 3" />
            <text x="560" y="85" fill="#f43f5e" fontSize="9" fontWeight="bold" textAnchor="end">ALARM THRESHOLD</text>

            {/* Observed flow rate curve with leak rupture at 07:00 */}
            {/* Points: 04:00 (28.5L -> y=125), 05:00 (31L -> y=117), 06:00 (32L -> y=114), 07:00 (36L -> y=102), 08:00 (41L -> y=87), 09:00 (44.8L -> y=76) */}
            <path
              d="M 70 125 L 170 117 L 270 114 L 370 102 L 470 87 L 550 76 L 550 190 L 70 190 Z"
              fill="url(#flowAreaGrad)"
            />
            <path
              d="M 70 125 L 170 117 L 270 114 L 370 102 L 470 87 L 550 76"
              fill="none"
              stroke="#0284c7"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Point circles */}
            <circle cx="70" cy="125" r="4.5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <circle cx="170" cy="117" r="4.5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <circle cx="270" cy="114" r="4.5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <circle cx="370" cy="102" r="4.5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <circle cx="470" cy="87" r="5" fill="#f43f5e" stroke="#ffffff" strokeWidth="2.5" />
            <circle cx="550" cy="76" r="6" fill="#e11d48" stroke="#ffffff" strokeWidth="3" />

            {/* Rupture Callout */}
            <g transform="translate(470, 48)">
              <rect x="-50" y="-18" width="100" height="24" rx="6" fill="#0f172a" />
              <text x="0" y="-2" fill="#fda4af" fontSize="9" fontWeight="bold" textAnchor="middle">
                BURST (+49% Surge)
              </text>
            </g>

            {/* X axis labels */}
            <text x="70" y="208" fill="#64748b" fontSize="10" textAnchor="middle">04:00 AM</text>
            <text x="170" y="208" fill="#64748b" fontSize="10" textAnchor="middle">05:00 AM</text>
            <text x="270" y="208" fill="#64748b" fontSize="10" textAnchor="middle">06:00 AM</text>
            <text x="370" y="208" fill="#64748b" fontSize="10" textAnchor="middle">07:00 AM</text>
            <text x="470" y="208" fill="#64748b" fontSize="10" textAnchor="middle">08:00 AM</text>
            <text x="550" y="208" fill="#0284c7" fontSize="10" fontWeight="bold" textAnchor="middle">09:00 AM (Now)</text>
          </svg>
        </div>
      </div>

      {/* Row 2: Donut Charts for Status & Leakage Type */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Donut Chart: Complaint Status */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-1">
            Complaint Resolution Status Breakdown
          </h3>
          <p className="text-xs text-slate-500 mb-6">
            Distribution across MBMC active handling stages
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-around gap-6">
            {/* SVG Donut */}
            <div className="relative w-44 h-44">
              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                {/* Resolved: 45% -> strokeDasharray="45 55" */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#10b981"
                  strokeWidth="16"
                  strokeDasharray="45 55"
                  strokeDashoffset="0"
                />
                {/* In Progress / Assigned: 30% */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#0284c7"
                  strokeWidth="16"
                  strokeDasharray="30 70"
                  strokeDashoffset="-45"
                />
                {/* Pending: 20% */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#f59e0b"
                  strokeWidth="16"
                  strokeDasharray="20 80"
                  strokeDashoffset="-75"
                />
                {/* Rejected: 5% */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#94a3b8"
                  strokeWidth="16"
                  strokeDasharray="5 95"
                  strokeDashoffset="-95"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                <span className="text-2xl font-bold font-mono text-slate-900">
                  {complaints.length}
                </span>
                <span className="text-[10px] text-slate-500 uppercase font-semibold">
                  Total Cases
                </span>
              </div>
            </div>

            {/* Legend Breakdown */}
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-slate-600">Resolved:</span>
                <span className="font-bold text-slate-900 ml-auto font-mono">45% (48)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-cyan-600" />
                <span className="text-slate-600">In Progress:</span>
                <span className="font-bold text-slate-900 ml-auto font-mono">30% (32)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-slate-600">Pending:</span>
                <span className="font-bold text-slate-900 ml-auto font-mono">20% (21)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-400" />
                <span className="text-slate-600">Non-Municipal / Rejected:</span>
                <span className="font-bold text-slate-900 ml-auto font-mono">5% (5)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Donut Chart: Leakage Type Breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-1">
            Leakage Frequency by Infrastructure Type
          </h3>
          <p className="text-xs text-slate-500 mb-6">
            Component failure breakdown across municipal network
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-around gap-6">
            {/* SVG Donut */}
            <div className="relative w-44 h-44">
              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                {/* Pipeline: 42% */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#0284c7"
                  strokeWidth="16"
                  strokeDasharray="42 58"
                  strokeDashoffset="0"
                />
                {/* Valve: 28% */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#8b5cf6"
                  strokeWidth="16"
                  strokeDasharray="28 72"
                  strokeDashoffset="-42"
                />
                {/* Roadside: 20% */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#f59e0b"
                  strokeWidth="16"
                  strokeDasharray="20 80"
                  strokeDashoffset="-70"
                />
                {/* Tank: 10% */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke="#06b6d4"
                  strokeWidth="16"
                  strokeDasharray="10 90"
                  strokeDashoffset="-90"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                <span className="text-2xl font-bold font-mono text-slate-900">
                  42%
                </span>
                <span className="text-[10px] text-slate-500 uppercase font-semibold">
                  Main Pipes
                </span>
              </div>
            </div>

            {/* Legend Breakdown */}
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-cyan-600" />
                <span className="text-slate-600">Pipeline Fractures:</span>
                <span className="font-bold text-slate-900 ml-auto font-mono">42%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-purple-500" />
                <span className="text-slate-600">Sluice / Air Valves:</span>
                <span className="font-bold text-slate-900 ml-auto font-mono">28%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-slate-600">Roadside Paver Seepage:</span>
                <span className="font-bold text-slate-900 ml-auto font-mono">20%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-cyan-400" />
                <span className="text-slate-600">Overhead Storage Tanks:</span>
                <span className="font-bold text-slate-900 ml-auto font-mono">10%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
