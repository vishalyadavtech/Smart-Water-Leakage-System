import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Complaint, Sensor } from '../../types';
import {
  MapPin,
  Layers,
  Filter,
  Activity,
  AlertTriangle,
  CheckCircle2,
  X,
  Droplets,
  Search,
  Navigation,
  ZoomIn,
  ZoomOut,
  Maximize2,
  ChevronRight,
  Shield,
  Phone,
} from 'lucide-react';

export const LiveWaterMap: React.FC = () => {
  const { complaints, sensors, navigateTo, assignTeamToComplaint } = useApp();

  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<{
    type: 'complaint' | 'sensor';
    data: Complaint | Sensor;
  } | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showPipelines, setShowPipelines] = useState(true);

  // Filter complaints & sensors
  const filteredComplaints = complaints.filter(c => {
    if (activeFilter === 'Critical') return c.severity === 'Critical';
    if (activeFilter === 'Active') return c.status !== 'Resolved' && c.status !== 'Rejected';
    if (activeFilter === 'Resolved') return c.status === 'Resolved';
    if (activeFilter === 'Citizen Reported') return c.source === 'Citizen';
    if (activeFilter === 'Sensor Detected') return c.source === 'IoT Sensor';
    return true;
  });

  const filteredSensors = sensors.filter(s => {
    if (activeFilter === 'Critical') return s.status === 'Critical Leak';
    if (activeFilter === 'Active') return s.status !== 'Normal';
    if (activeFilter === 'Citizen Reported') return false;
    return true;
  });

  // Calculate relative map coordinates based on Mira-Bhayandar bounding box
  // Lat: ~19.23 to ~19.32 | Long: ~72.82 to ~72.88
  const getMapPosition = (lat: number, lon: number) => {
    const minLat = 19.23;
    const maxLat = 19.32;
    const minLon = 72.825;
    const maxLon = 72.885;

    const x = Math.max(5, Math.min(95, ((lon - minLon) / (maxLon - minLon)) * 100));
    // Invert Y because higher latitude is North (top)
    const y = Math.max(5, Math.min(95, (1 - (lat - minLat) / (maxLat - minLat)) * 100));
    return { x, y };
  };

  return (
    <div className="space-y-4">
      {/* Title & Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-slate-900">
              Water Leakage Monitoring Map
            </h1>
            <span className="text-xs bg-cyan-50 border border-cyan-200 text-cyan-800 font-semibold px-2 py-0.5 rounded-full">
              GIS SCADA Live
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Geographic positioning of active pipe bursts, sluice valves, and acoustic transducers.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {[
            'All',
            'Active',
            'Critical',
            'Resolved',
            'Sensor Detected',
            'Citizen Reported',
          ].map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1.5 rounded-xl font-medium transition-colors ${
                activeFilter === f
                  ? 'bg-slate-900 text-white shadow-2xs font-semibold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Map Canvas and Drawer Container */}
      <div className="relative w-full h-[620px] rounded-2xl border border-slate-200 overflow-hidden bg-slate-950 shadow-md">
        {/* Map Background with Urban Topography Grid */}
        <div
          className="absolute inset-0 transition-transform duration-300"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {/* Subtle grid and satellite styling */}
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                'linear-gradient(#0369a1 1px, transparent 1px), linear-gradient(90deg, #0369a1 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          {/* Creek & Coastal Outline */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
            {/* Creek Water Body */}
            <path
              d="M 120 0 Q 80 180 140 320 T 90 620 L 0 620 L 0 0 Z"
              fill="#082f49"
              stroke="#0284c7"
              strokeWidth="2"
            />
            {/* Road network arteries */}
            <path
              d="M 160 0 L 220 280 L 290 620"
              stroke="#334155"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M 50 180 L 520 220 L 780 200"
              stroke="#334155"
              strokeWidth="6"
              fill="none"
            />
            <path
              d="M 220 280 L 680 340"
              stroke="#1e293b"
              strokeWidth="5"
              fill="none"
            />
          </svg>

          {/* Underground High-Pressure Pipeline Overlays */}
          {showPipelines && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-80">
              {/* Main 400mm Feeder */}
              <path
                d="M 190 20 L 240 260 L 310 580"
                stroke="#0284c7"
                strokeWidth="4"
                fill="none"
                strokeDasharray="6 4"
              />
              {/* East Arterial */}
              <path
                d="M 240 260 L 520 290 L 750 320"
                stroke="#0284c7"
                strokeWidth="3.5"
                fill="none"
                strokeDasharray="5 3"
              />
              {/* West Bypass */}
              <path
                d="M 240 260 L 110 320 L 150 490"
                stroke="#06b6d4"
                strokeWidth="3"
                fill="none"
                strokeDasharray="4 4"
              />
              {/* Industrial Feed */}
              <path
                d="M 310 580 L 580 540 L 800 500"
                stroke="#0284c7"
                strokeWidth="3"
                fill="none"
                strokeDasharray="5 4"
              />
            </svg>
          )}

          {/* District Labels */}
          <div className="absolute top-10 left-36 text-[11px] font-bold text-slate-500 uppercase tracking-widest pointer-events-none">
            Bhayandar West
          </div>
          <div className="absolute top-14 right-32 text-[11px] font-bold text-slate-500 uppercase tracking-widest pointer-events-none">
            Bhayandar East MIDC
          </div>
          <div className="absolute top-1/2 left-1/3 text-[12px] font-extrabold text-cyan-600 uppercase tracking-widest pointer-events-none">
            Mira Road Sector 4
          </div>
          <div className="absolute top-2/3 right-40 text-[11px] font-bold text-slate-500 uppercase tracking-widest pointer-events-none">
            Kashimira Highway
          </div>
          <div className="absolute bottom-12 left-1/2 text-[11px] font-bold text-slate-500 uppercase tracking-widest pointer-events-none">
            Dahisar Check Naka
          </div>
          <div className="absolute bottom-6 right-24 text-[11px] font-bold text-slate-500 uppercase tracking-widest pointer-events-none">
            Borivali West
          </div>

          {/* Interactive Complaint Markers */}
          {filteredComplaints.map(c => {
            const pos = getMapPosition(c.latitude, c.longitude);
            const isSelected = selectedItem?.type === 'complaint' && selectedItem.data.id === c.id;

            const colorBg =
              c.status === 'Resolved'
                ? 'bg-emerald-500 ring-emerald-200'
                : c.severity === 'Critical'
                ? 'bg-rose-600 ring-rose-300 animate-pulse'
                : c.severity === 'High'
                ? 'bg-orange-500 ring-orange-200'
                : 'bg-amber-500 ring-amber-200';

            return (
              <div
                key={c.id}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
                onClick={() => setSelectedItem({ type: 'complaint', data: c })}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-white shadow-lg ring-4 transition-transform hover:scale-125 ${colorBg} ${
                    isSelected ? 'scale-125 ring-white' : ''
                  }`}
                >
                  <Droplets className="w-3.5 h-3.5" />
                </div>
                {/* Hover tooltips */}
                <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded shadow-lg whitespace-nowrap z-30 pointer-events-none">
                  <div className="font-bold">{c.id}</div>
                  <div className="text-slate-300">{c.location}</div>
                </div>
              </div>
            );
          })}

          {/* Interactive Sensor Markers */}
          {filteredSensors.map(s => {
            const pos = getMapPosition(s.coordinates.latitude, s.coordinates.longitude);
            const isSelected = selectedItem?.type === 'sensor' && selectedItem.data.id === s.id;

            const sensorColor =
              s.status === 'Critical Leak'
                ? 'bg-rose-500 ring-rose-300 animate-ping'
                : s.status === 'Abnormal'
                ? 'bg-amber-500 ring-amber-200'
                : s.status === 'Offline'
                ? 'bg-slate-500 ring-slate-300'
                : 'bg-cyan-500 ring-cyan-200';

            return (
              <div
                key={s.id}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 group"
                onClick={() => setSelectedItem({ type: 'sensor', data: s })}
              >
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center text-white shadow-md ring-2 transition-transform hover:scale-125 ${sensorColor} ${
                    isSelected ? 'scale-125 ring-white' : ''
                  }`}
                >
                  <Activity className="w-3 h-3" />
                </div>
                {/* Hover label */}
                <div className="hidden group-hover:block absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-slate-900 text-white text-[10px] px-2 py-0.5 rounded shadow whitespace-nowrap z-30 pointer-events-none font-mono">
                  {s.sensorId} ({s.flowRate} L/min)
                </div>
              </div>
            );
          })}
        </div>

        {/* Map Legend Overlay */}
        <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-3 text-[11px] text-slate-200 space-y-1.5 shadow-lg z-30">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
            Map Legend
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span>Critical Leakage</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
            <span>High Priority</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span>Medium Priority</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>Resolved</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-md bg-cyan-500" />
            <span>IoT Flow Sensor</span>
          </div>
        </div>

        {/* Map Viewport Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-1.5 z-30">
          <button
            onClick={() => setZoomLevel(prev => Math.min(prev + 0.2, 1.8))}
            className="w-8 h-8 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-white flex items-center justify-center border border-slate-700 shadow-md transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoomLevel(prev => Math.max(prev - 0.2, 0.8))}
            className="w-8 h-8 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-white flex items-center justify-center border border-slate-700 shadow-md transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowPipelines(!showPipelines)}
            className={`w-8 h-8 rounded-lg flex items-center justify-center border shadow-md transition-colors ${
              showPipelines
                ? 'bg-cyan-600 text-white border-cyan-400'
                : 'bg-slate-900/90 text-slate-400 border-slate-700'
            }`}
            title="Toggle Pipeline Layer"
          >
            <Layers className="w-4 h-4" />
          </button>
        </div>

        {/* Detailed Item Modal / Flyout Drawer */}
        {selectedItem && (
          <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 p-5 z-40 animate-in slide-in-from-bottom-5 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {selectedItem.type === 'complaint' ? 'Leakage Incident Details' : 'Smart Sensor Telemetry'}
              </span>
              <button
                onClick={() => setSelectedItem(null)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {selectedItem.type === 'complaint' ? (
              // Complaint Drawer View
              (() => {
                const c = selectedItem.data as Complaint;
                return (
                  <div className="mt-3 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold font-mono text-slate-900">{c.id}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          c.severity === 'Critical'
                            ? 'bg-rose-100 text-rose-800'
                            : c.severity === 'High'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {c.severity} Priority
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-800">{c.location}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">{c.address}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs py-2 border-y border-slate-100">
                      <div>
                        <span className="text-slate-400 block text-[10px]">Type</span>
                        <span className="font-semibold text-slate-700">{c.leakageType}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Status</span>
                        <span className="font-semibold text-cyan-800">{c.status}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {c.description}
                    </p>

                    <div className="flex items-center gap-2 pt-2">
                      <button
                        onClick={() => navigateTo('track-complaint', { complaintId: c.id })}
                        className="flex-1 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                      >
                        <span>Full Track View</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                      {c.status === 'Pending' && (
                        <button
                          onClick={() => assignTeamToComplaint(c.id, 'Team Alpha')}
                          className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-colors"
                        >
                          Dispatch Crew
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()
            ) : (
              // Sensor Drawer View
              (() => {
                const s = selectedItem.data as Sensor;
                return (
                  <div className="mt-3 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold font-mono text-slate-900">{s.sensorId}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          s.status === 'Critical Leak'
                            ? 'bg-rose-100 text-rose-800'
                            : s.status === 'Abnormal'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {s.status}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-800">{s.name}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">{s.location}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs py-2 border-y border-slate-100 font-mono">
                      <div className="p-2 rounded-lg bg-slate-50">
                        <span className="text-slate-400 block text-[10px]">Flow Rate</span>
                        <span className="font-bold text-cyan-700 text-sm">
                          {s.flowRate} L/min
                        </span>
                        <span className="text-[10px] text-slate-400 block">Exp: {s.expectedFlowRate}</span>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-50">
                        <span className="text-slate-400 block text-[10px]">Pressure</span>
                        <span className="font-bold text-slate-800 text-sm">{s.pressure} bar</span>
                        <span className="text-[10px] text-slate-400 block">Exp: {s.expectedPressure}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>Battery: {s.batteryLevel}%</span>
                      <span>Signal: {s.signalQuality}</span>
                      <span>Updated: {s.lastUpdated}</span>
                    </div>

                    <button
                      onClick={() => navigateTo('sensor-monitoring', { sensorId: s.sensorId })}
                      className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Activity className="w-3.5 h-3.5" />
                      <span>Inspect Sensor Telemetry</span>
                    </button>
                  </div>
                );
              })()
            )}
          </div>
        )}
      </div>
    </div>
  );
};
