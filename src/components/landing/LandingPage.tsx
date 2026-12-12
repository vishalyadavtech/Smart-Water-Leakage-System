import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Droplets,
  Activity,
  AlertTriangle,
  CheckCircle2,
  MapPin,
  Camera,
  Bell,
  BarChart3,
  Search,
  ShieldCheck,
  ChevronRight,
  ArrowRight,
  Cpu,
  Layers,
  Wrench,
  Users,
  Compass,
  Shield,
} from 'lucide-react';

export const LandingPage: React.FC<{ onOpenLogin: () => void }> = ({ onOpenLogin }) => {
  const { navigateTo, analytics, simulateBurstAlert, complaints, sensors } = useApp();

  // Animated counters simulation
  const [animatedWaterSaved, setAnimatedWaterSaved] = useState(2475000);
  const [pipelinePressure, setPipelinePressure] = useState(2.8);
  const [activeTab, setActiveTab] = useState<'pipeline' | 'district'>('pipeline');

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimatedWaterSaved(prev => prev + Math.floor(Math.random() * 8 + 3));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 border-b border-slate-200 bg-white">
        {/* Subtle background grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #0284c7 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Heading and CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-800 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
                <span>Next-Gen Urban SCADA & Citizen Co-Governance</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight text-balance leading-[1.12]">
                Detect. Report. <br />
                <span className="bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-700 bg-clip-text text-transparent">
                  Resolve. Save Water.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                An intelligent platform that combines citizen reporting and smart IoT sensor
                monitoring to detect, prioritize, and manage urban water leakage faster.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => navigateTo('report-leakage')}
                  className="px-6 py-3.5 bg-cyan-600 hover:bg-cyan-500 active:bg-cyan-700 text-white rounded-xl text-sm font-semibold flex items-center gap-2 shadow-md shadow-cyan-600/25 transition-all hover:-translate-y-0.5"
                >
                  <Droplets className="w-4 h-4" />
                  <span>Report Leakage Now</span>
                </button>

                <button
                  onClick={() => navigateTo('admin-dashboard')}
                  className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold flex items-center gap-2 shadow-sm transition-all hover:-translate-y-0.5"
                >
                  <Activity className="w-4 h-4 text-cyan-400" />
                  <span>Explore Command Center</span>
                </button>

                <button
                  onClick={() => navigateTo('live-map')}
                  className="px-4 py-3.5 border border-slate-300 hover:bg-slate-100 text-slate-700 rounded-xl text-sm font-medium transition-colors"
                >
                  View Live Map
                </button>
              </div>

              {/* Live Statistics Counters */}
              <div className="pt-8 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                  <span className="text-xs text-slate-500 font-medium block">Water Saved</span>
                  <span className="text-xl sm:text-2xl font-bold font-mono text-cyan-700 tabular-nums">
                    {(animatedWaterSaved / 1000).toLocaleString('en-US', { maximumFractionDigits: 1 })}k L
                  </span>
                  <span className="text-[10px] text-emerald-600 block mt-0.5">↑ +14.2% this week</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                  <span className="text-xs text-slate-500 font-medium block">Active Reports</span>
                  <span className="text-xl sm:text-2xl font-bold font-mono text-slate-900 tabular-nums">
                    {complaints.filter(c => c.status !== 'Resolved' && c.status !== 'Rejected').length}
                  </span>
                  <span className="text-[10px] text-amber-600 block mt-0.5">Wards active</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                  <span className="text-xs text-slate-500 font-medium block">Leaks Detected</span>
                  <span className="text-xl sm:text-2xl font-bold font-mono text-indigo-600 tabular-nums">
                    {complaints.length + 18}
                  </span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">Sensor + Citizen</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                  <span className="text-xs text-slate-500 font-medium block">Issues Resolved</span>
                  <span className="text-xl sm:text-2xl font-bold font-mono text-emerald-600 tabular-nums">
                    {analytics.resolvedToday + 112}
                  </span>
                  <span className="text-[10px] text-emerald-600 block mt-0.5">98.2% verified</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Water Pipeline & SCADA Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl relative overflow-hidden">
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 animate-pulse" />
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Smart Pipeline Telemetry Matrix
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded border border-cyan-200">
                    SCADA GRID 2026
                  </span>
                </div>

                {/* Vector Water Grid Interactive Diagram */}
                <div className="my-4 p-4 rounded-xl bg-gradient-to-br from-slate-900 via-slate-850 to-cyan-950 text-white relative">
                  <div className="flex justify-between items-center text-xs mb-3 text-slate-300">
                    <span className="font-semibold flex items-center gap-1.5 text-cyan-300">
                      <Cpu className="w-3.5 h-3.5" />
                      Sector 4 Trunk Main (300mm)
                    </span>
                    <span className="font-mono text-emerald-400">Flow: 44.8 L/min</span>
                  </div>

                  {/* SVG Pipeline Schema */}
                  <div className="relative h-44 w-full">
                    <svg viewBox="0 0 400 170" className="w-full h-full">
                      <defs>
                        <linearGradient id="waterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#06b6d4" />
                          <stop offset="50%" stopColor="#38bdf8" />
                          <stop offset="100%" stopColor="#0284c7" />
                        </linearGradient>
                        <filter id="glow">
                          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                          <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>

                      {/* Main pipe tubes */}
                      <path d="M 20 85 L 380 85" stroke="#1e293b" strokeWidth="18" strokeLinecap="round" />
                      <path d="M 20 85 L 380 85" stroke="url(#waterGrad)" strokeWidth="10" strokeLinecap="round" strokeDasharray="8 6" className="animate-pulse" />

                      {/* Branch pipes */}
                      <path d="M 120 85 L 120 25 L 200 25" stroke="#1e293b" strokeWidth="12" strokeLinecap="round" fill="none" />
                      <path d="M 120 85 L 120 25 L 200 25" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" fill="none" strokeDasharray="6 4" />

                      <path d="M 270 85 L 270 145 L 340 145" stroke="#1e293b" strokeWidth="12" strokeLinecap="round" fill="none" />
                      <path d="M 270 85 L 270 145 L 340 145" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" fill="none" strokeDasharray="6 4" />

                      {/* Sensor Nodes */}
                      {/* Node 1 */}
                      <circle cx="60" cy="85" r="9" fill="#0284c7" stroke="#ffffff" strokeWidth="2" filter="url(#glow)" />
                      <text x="60" y="112" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">FS-1012</text>

                      {/* Node 2 - Warning Node */}
                      <circle cx="210" cy="85" r="11" fill="#f43f5e" stroke="#ffffff" strokeWidth="2.5" className="animate-ping" opacity="0.6" />
                      <circle cx="210" cy="85" r="9" fill="#e11d48" stroke="#ffffff" strokeWidth="2" />
                      <text x="210" y="115" textAnchor="middle" fill="#fda4af" fontSize="9" fontWeight="bold" fontFamily="monospace">FS-1024 ⚠</text>

                      {/* Node 3 */}
                      <circle cx="340" cy="85" r="9" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
                      <text x="340" y="112" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">FS-1035</text>

                      {/* Branch node */}
                      <circle cx="200" cy="25" r="7" fill="#06b6d4" stroke="#ffffff" strokeWidth="2" />
                      <text x="235" y="29" fill="#67e8f9" fontSize="8" fontFamily="monospace">Sub-Bypass</text>
                    </svg>

                    {/* Interactive Annotation */}
                    <div className="absolute bottom-2 left-2 bg-slate-900/90 border border-slate-700/80 rounded-lg p-2 text-[11px] backdrop-blur">
                      <div className="flex items-center gap-1.5 text-rose-400 font-semibold">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Abnormal Delta: +49% Volume</span>
                      </div>
                      <div className="text-slate-400 text-[10px] mt-0.5">
                        Pressure: 1.9 bar (Baseline: 2.8 bar)
                      </div>
                    </div>
                  </div>

                  {/* Simulator action inside card */}
                  <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Live IoT simulation:</span>
                    <button
                      onClick={simulateBurstAlert}
                      className="px-2.5 py-1 bg-rose-600/80 hover:bg-rose-600 text-white font-medium rounded-md text-[11px] transition-colors"
                    >
                      Trigger Leak Anomaly
                    </button>
                  </div>
                </div>

                {/* Sub-card: Ward Health Indicator */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50">
                    <span className="text-slate-500 block">Mira-Bhayandar Zone</span>
                    <span className="font-semibold text-slate-800">10 Online SCADA Nodes</span>
                  </div>
                  <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50">
                    <span className="text-slate-500 block">Avg Response Time</span>
                    <span className="font-semibold text-emerald-700">42 Mins To Dispatch</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: How It Works (4-Step Connected Workflow) */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-cyan-600 uppercase tracking-widest block mb-2">
              System Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              How AquaGuard Works
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              A closed-loop smart infrastructure connecting residents, IoT telemetry, and municipal
              crews in four coordinated stages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* Step 1 */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 relative group hover:border-cyan-400 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold text-lg mb-4">
                01
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Detect</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Sensors monitor abnormal water flow, acoustic frequencies, and pressure drop conditions
                24 hours a day across underground municipal pipes.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-200/60 text-[11px] font-mono text-cyan-700">
                IoT SCADA Transducers
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 relative group hover:border-cyan-400 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-lg mb-4">
                02
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Report</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Citizens submit localized leakage reports with verified GPS geolocation, camera
                photographs, and severity descriptions in seconds.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-200/60 text-[11px] font-mono text-sky-700">
                Citizen Mobile & Web App
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 relative group hover:border-cyan-400 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-lg mb-4">
                03
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Alert</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                The core system cross-references citizen coordinates with telemetry and immediately
                dispatches emergency alerts to the ward engineer.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-200/60 text-[11px] font-mono text-indigo-700">
                Automated Incident Matrix
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 relative group hover:border-cyan-400 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-lg mb-4">
                04
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Resolve</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Authorities assign designated teams—<strong>Team Alpha</strong> (heavy main pipeline excavation) or <strong>Team Beta</strong> (rapid valve & residential restoration)—to repair and upload verified photo proof.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-mono">
                <span className="text-emerald-700 font-bold">Teams Alpha & Beta</span>
                <span className="text-slate-400">Field Units</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Features Section (8 Feature Cards) */}
      <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-cyan-600 uppercase tracking-widest block mb-2">
              Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Engineered For Modern Smart Cities
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              Full-spectrum features serving municipal administrators, field repair personnel, and
              engaged urban citizens.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-700 flex items-center justify-center mb-4">
                <Droplets className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">Citizen Reporting</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Fast multi-step form to file leakage complaints with category, severity, and instant
                ticket generation.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">Location Detection</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Device GPS geolocation autofill plus interactive GIS map pin selection for precise
                excavation points.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                <Camera className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">Photo Evidence</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Drag-and-drop evidence uploads, live camera capture simulation, and before-and-after
                verification images.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-4">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">Smart Monitoring</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Real-time water flow rates, pressure transducers, battery levels, and telemetry
                history curves.
              </p>
            </div>

            {/* Card 5 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center mb-4">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">Leakage Detection</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Automated threshold monitoring flagging abnormal differential flow and nocturnal
                burst indicators.
              </p>
            </div>

            {/* Card 6 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4">
                <Bell className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">Instant Alerts</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                High-priority notification queue alerting authorities with direct 1-click crew
                assignment capabilities.
              </p>
            </div>

            {/* Card 7 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">Complaint Tracking</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                End-to-end milestone timeline showing verification, crew dispatch, ETA, and resolved
                signatures.
              </p>
            </div>

            {/* Card 8 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center mb-4">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">Analytics & SCADA</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Volumetric water-loss estimates, ward breakdowns, leak types, and maintenance response
                efficiency benchmarks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Section: Meet the Response Teams (Team Alpha vs Team Beta) */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-cyan-600 uppercase tracking-widest block mb-2">
              Municipal Contractor Network
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Meet The Field Teams: Alpha & Beta
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Specialized utility squads dispatched by municipal authorities to isolate bursts and conduct emergency pipeline repairs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Team Alpha Card */}
            <div className="rounded-2xl border-2 border-cyan-100 bg-gradient-to-b from-cyan-50/50 to-white p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-cyan-600 text-white font-mono text-[10px] uppercase font-bold px-3 py-1 rounded-bl-xl tracking-wider">
                Heavy Utility Unit
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-600 text-white flex items-center justify-center font-bold text-lg shadow-sm shadow-cyan-600/30">
                  <Wrench className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">Team Alpha</h3>
                  <span className="text-xs text-cyan-700 font-semibold">Lead: Anil Jadhav · Phone: +91 98205 11984</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-5">
                Specialized in <strong>underground arterial main trunk pipelines (150mm - 300mm)</strong>, high-pressure rupture welding, asphalt pavement excavation shoring, and high-tensile EPDM flange gasket replacements.
              </p>

              <div className="space-y-2 text-xs border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between text-slate-700">
                  <span className="text-slate-500">Typical Repairs:</span>
                  <span className="font-semibold text-slate-900">Main Road Paver Fissures, High Pressure Bursts</span>
                </div>
                <div className="flex items-center justify-between text-slate-700">
                  <span className="text-slate-500">Average ETA:</span>
                  <span className="font-mono font-bold text-cyan-700">Under 45 Minutes</span>
                </div>
                <div className="flex items-center justify-between text-slate-700">
                  <span className="text-slate-500">Assigned In Demo:</span>
                  <span className="font-mono text-emerald-600 font-bold">3 Active Jobs (WL-1048, WL-1046)</span>
                </div>
              </div>

              <button
                onClick={() => {
                  navigateTo('maintenance');
                }}
                className="mt-6 w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <span>View Team Alpha's Job Queue</span>
                <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
              </button>
            </div>

            {/* Team Beta Card */}
            <div className="rounded-2xl border-2 border-sky-100 bg-gradient-to-b from-sky-50/50 to-white p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-sky-600 text-white font-mono text-[10px] uppercase font-bold px-3 py-1 rounded-bl-xl tracking-wider">
                Rapid Urban Response
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold text-lg shadow-sm shadow-sky-600/30">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">Team Beta</h3>
                  <span className="text-xs text-sky-700 font-semibold">Lead: Vikram Sethi · Phone: +91 99302 55671</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-5">
                Specialized in <strong>distribution sluice valves, roadside chamber glands</strong>, localized mechanical sleeve clamps, residential meter manifolds, and rapid municipal water containment.
              </p>

              <div className="space-y-2 text-xs border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between text-slate-700">
                  <span className="text-slate-500">Typical Repairs:</span>
                  <span className="font-semibold text-slate-900">Chamber Seepage, Sluice Valve Gland Leaks</span>
                </div>
                <div className="flex items-center justify-between text-slate-700">
                  <span className="text-slate-500">Average ETA:</span>
                  <span className="font-mono font-bold text-sky-700">Under 25 Minutes (Express)</span>
                </div>
                <div className="flex items-center justify-between text-slate-700">
                  <span className="text-slate-500">Assigned In Demo:</span>
                  <span className="font-mono text-emerald-600 font-bold">2 Active Jobs (Sector 4 Valve)</span>
                </div>
              </div>

              <button
                onClick={() => {
                  navigateTo('maintenance');
                }}
                className="mt-6 w-full py-2.5 px-4 bg-sky-700 hover:bg-sky-600 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <span>View Team Beta's Job Queue</span>
                <ArrowRight className="w-3.5 h-3.5 text-sky-200" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-slate-900 via-cyan-950 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Mira-Bhayandar Municipal Corporation Certified SCADA Prototype</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Protect Urban Water Resources?
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Report a municipal leakage in your neighborhood or log into the Command Center to inspect
            live telemetry and assign emergency crews.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => navigateTo('report-leakage')}
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-sm transition-colors shadow-lg shadow-cyan-500/20"
            >
              Submit Leakage Complaint
            </button>
            <button
              onClick={onOpenLogin}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl text-sm transition-colors"
            >
              Launch Demo Dashboards
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-10 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-cyan-600 text-white flex items-center justify-center">
              <Droplets className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-slate-800">AquaGuard Smart City Water Management</span>
          </div>
          <div>
            Demonstration Prototype for Engineering Evaluation · Urban Water SCADA v1.0
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => navigateTo('how-it-works')} className="hover:text-slate-800">
              Architecture
            </button>
            <button onClick={() => navigateTo('live-map')} className="hover:text-slate-800">
              GIS Map
            </button>
            <button onClick={onOpenLogin} className="hover:text-slate-800 font-semibold text-cyan-700">
              Demo Login
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
