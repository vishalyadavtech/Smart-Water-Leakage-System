import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Activity,
  Droplet,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Layers,
  ArrowRight,
  Database,
  Radio,
  ShieldCheck,
} from 'lucide-react';

export const HowItWorksView: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <div className="max-w-5xl mx-auto space-y-12 py-6">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-xs font-bold text-cyan-600 uppercase tracking-widest block">
          Platform Architecture & Engineering Design
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          How AquaGuard Smart City System Works
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          AquaGuard connects physical IoT hardware telemetry with public citizen crowdsourcing to
          eliminate municipal non-revenue water loss in urban water distribution networks.
        </p>
      </div>

      {/* 4 Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pillar 1 */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-700 flex items-center justify-center font-bold text-sm">
            01
          </div>
          <h2 className="text-lg font-bold text-slate-900">Stage 1: Detect (Physical Layer)</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Ultrasonic transit-time flow meters and piezoelectric acoustic vibration loggers are
            installed on underground water trunks at 500m intervals. These devices transmit flow rate
            (L/min) and pressure (bar) via LoRaWAN/NB-IoT to the central supervisory server every 10 seconds.
          </p>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 font-mono text-[11px] text-slate-700 space-y-1">
            <div>Sensor Payload: <span className="text-cyan-800">FS-1024 (Flow: 44.8 L/min, ΔP: -0.9 bar)</span></div>
            <div>Anomaly Flag: <span className="text-rose-600 font-bold">CRITICAL_BURST_DELTA &gt; +30%</span></div>
          </div>
        </div>

        {/* Pillar 2 */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center font-bold text-sm">
            02
          </div>
          <h2 className="text-lg font-bold text-slate-900">Stage 2: Report (Citizen Layer)</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Residents encountering standing water or pipeline fissures use the AquaGuard web app.
            The interface captures device GPS coordinates, uploads photographic proof, and categorizes
            severity. Each report is indexed with a deterministic municipal ticket ID (e.g. WL-2026-1048).
          </p>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 font-mono text-[11px] text-slate-700 space-y-1">
            <div>Geolocation: <span className="text-cyan-800">19.2812° N, 72.8561° E (Mira Road)</span></div>
            <div>Ticket Status: <span className="text-amber-600 font-bold">Pending Ward Dispatch</span></div>
          </div>
        </div>

        {/* Pillar 3 */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-sm">
            03
          </div>
          <h2 className="text-lg font-bold text-slate-900">Stage 3: Alert (Correlation Layer)</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            The backend engine correlates citizen GPS coordinates against active pipe network nodes.
            If citizen reports coincide with a telemetry drop in the same hydraulic zone, the complaint
            is automatically promoted to <span className="font-semibold text-rose-600">High / Critical Priority</span>.
          </p>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 font-mono text-[11px] text-slate-700 space-y-1">
            <div>Correlation Result: <span className="text-emerald-700 font-bold">Physical Breach Confirmed</span></div>
            <div>Auto-Dispatch SLA: <span className="text-indigo-700">60 Minutes Emergency Response</span></div>
          </div>
        </div>

        {/* Pillar 4 */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-sm">
            04
          </div>
          <h2 className="text-lg font-bold text-slate-900">Stage 4: Resolve (Field Execution Layer)</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Contracted field maintenance teams (e.g., Team Alpha) receive ticket notifications with GPS
            navigation, isolation valve IDs, and required flange gasket dimensions. Crews upload before
            and after repair photographs, which closes the ticket and notifies the citizen.
          </p>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 font-mono text-[11px] text-slate-700 space-y-1">
            <div>Action Taken: <span className="text-emerald-700">100mm EPDM Flange Replaced</span></div>
            <div>Verification: <span className="text-slate-800 font-bold">Tested at 3.0 bar static</span></div>
          </div>
        </div>
      </div>

      {/* Database & API Structure Blueprint (Section 21 & 22) */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5">
          <Database className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-bold">Backend Architecture & RESTful API Blueprint</h3>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">
          The application follows a clean service/API architecture designed for production deployment
          with Python Flask / Node.js backend and relational database (MySQL/PostgreSQL).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2">
            <div className="text-cyan-400 font-bold text-[11px] uppercase font-sans">
              Complaints & Reporting Endpoints
            </div>
            <div className="text-slate-300">GET /api/complaints</div>
            <div className="text-slate-300">POST /api/complaints</div>
            <div className="text-slate-300">GET /api/complaints/:id</div>
            <div className="text-slate-300">PUT /api/complaints/:id/status</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2">
            <div className="text-cyan-400 font-bold text-[11px] uppercase font-sans">
              Telemetry & Maintenance Endpoints
            </div>
            <div className="text-slate-300">GET /api/sensors</div>
            <div className="text-slate-300">GET /api/sensors/:id/telemetry</div>
            <div className="text-slate-300">GET /api/alerts</div>
            <div className="text-slate-300">PUT /api/maintenance/:id</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <span className="text-xs text-slate-400 font-sans">
            Ready to test all endpoints in prototype mode?
          </span>
          <button
            onClick={() => navigateTo('report-leakage')}
            className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl transition-colors font-sans"
          >
            File Demo Report &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};
