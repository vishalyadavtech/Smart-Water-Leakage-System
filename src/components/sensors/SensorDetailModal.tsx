import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sensor } from '../../types';
import {
  X,
  Activity,
  AlertTriangle,
  Battery,
  Wifi,
  Calendar,
  Gauge,
  Thermometer,
  Wrench,
  CheckCircle2,
  Sliders,
  ShieldAlert,
} from 'lucide-react';

interface SensorDetailModalProps {
  sensor: Sensor;
  onClose: () => void;
}

export const SensorDetailModal: React.FC<SensorDetailModalProps> = ({ sensor, onClose }) => {
  const { recalibrateSensor, triggerEmergencyValveShutoff, assignTeamToComplaint, complaints, addToast } = useApp();

  const [isShutoffActive, setIsShutoffActive] = useState(sensor.flowRate === 0);

  const handleRecalibrate = () => {
    recalibrateSensor(sensor.sensorId);
    onClose();
  };

  const handleShutoff = () => {
    triggerEmergencyValveShutoff(sensor.sensorId);
    setIsShutoffActive(true);
  };

  const handleDispatch = () => {
    // Locate corresponding complaint or create dispatch
    const linkedComplaint = complaints.find(c => c.sensorId === sensor.sensorId);
    if (linkedComplaint) {
      assignTeamToComplaint(linkedComplaint.id, 'Team Alpha');
    } else {
      addToast('Field Crew Dispatched', `Emergency crew routed to ${sensor.location}`, 'success');
    }
    onClose();
  };

  const isAbnormal = sensor.status === 'Abnormal' || sensor.status === 'Critical Leak';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center text-white ${
                isAbnormal ? 'bg-rose-600' : 'bg-cyan-600'
              }`}
            >
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-slate-900 text-sm">
                  {sensor.sensorId}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    sensor.status === 'Critical Leak'
                      ? 'bg-rose-100 text-rose-800'
                      : sensor.status === 'Abnormal'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {sensor.status}
                </span>
              </div>
              <h3 className="text-xs font-semibold text-slate-600">{sensor.name}</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Warning Banner if Abnormal */}
          {isAbnormal && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="font-bold">Abnormal Water Flow Pattern Detected</div>
                <div className="text-slate-600 mt-0.5">
                  Timestamp: <span className="font-mono">08 Oct 2026, 09:42 AM</span> · Volumetric
                  delta exceeds upper safety threshold by 49%.
                </div>
                <div className="mt-2 font-medium text-rose-800 bg-rose-100/70 p-2 rounded-lg">
                  Recommended Action: "Inspect pipeline section immediately and verify bypass isolation
                  flange."
                </div>
              </div>
            </div>
          )}

          {/* Telemetry Numbers Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
              <span className="text-[10px] font-semibold text-slate-500 uppercase block">
                Current Flow Rate
              </span>
              <div className="text-xl font-bold font-mono text-cyan-700 mt-1">
                {sensor.flowRate} <span className="text-xs font-normal text-slate-500">L/min</span>
              </div>
              <span className="text-[10px] text-slate-400 block mt-0.5">
                Expected: {sensor.expectedFlowRate} L/min
              </span>
            </div>

            <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
              <span className="text-[10px] font-semibold text-slate-500 uppercase block">
                Line Pressure
              </span>
              <div className="text-xl font-bold font-mono text-slate-800 mt-1">
                {sensor.pressure} <span className="text-xs font-normal text-slate-500">bar</span>
              </div>
              <span className="text-[10px] text-slate-400 block mt-0.5">
                Expected: {sensor.expectedPressure} bar
              </span>
            </div>

            <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
              <span className="text-[10px] font-semibold text-slate-500 uppercase block">
                Water Temp
              </span>
              <div className="text-xl font-bold font-mono text-slate-800 mt-1">
                {sensor.temperature}°C
              </div>
              <span className="text-[10px] text-emerald-600 block mt-0.5">Nominal</span>
            </div>

            <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
              <span className="text-[10px] font-semibold text-slate-500 uppercase block">
                Battery Level
              </span>
              <div className="text-xl font-bold font-mono text-slate-800 mt-1">
                {sensor.batteryLevel}%
              </div>
              <span className="text-[10px] text-slate-400 block mt-0.5">Solar backed</span>
            </div>
          </div>

          {/* Live Telemetry History Chart (SVG) */}
          <div className="p-4 rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-900">
                Hourly Flow History (Last 6 Hours)
              </span>
              <span className="text-[10px] font-mono text-slate-400">Sample interval: 10s</span>
            </div>

            <div className="h-40 w-full">
              <svg viewBox="0 0 500 140" className="w-full h-full">
                {/* Horizontal guides */}
                <line x1="40" y1="20" x2="480" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="40" y1="65" x2="480" y2="65" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="40" y1="110" x2="480" y2="110" stroke="#cbd5e1" strokeWidth="1" />

                <text x="30" y="24" fill="#94a3b8" fontSize="9" textAnchor="end" fontFamily="monospace">60L</text>
                <text x="30" y="69" fill="#94a3b8" fontSize="9" textAnchor="end" fontFamily="monospace">30L</text>
                <text x="30" y="114" fill="#94a3b8" fontSize="9" textAnchor="end" fontFamily="monospace">0L</text>

                {/* Normal expected baseline (dashed green) */}
                <line x1="40" y1="65" x2="480" y2="65" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" />

                {/* Flow line */}
                <path
                  d="M 60 70 L 140 66 L 220 62 L 300 52 L 380 38 L 460 26"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {[
                  { x: 60, y: 70, t: '04:00' },
                  { x: 140, y: 66, t: '05:00' },
                  { x: 220, y: 62, t: '06:00' },
                  { x: 300, y: 52, t: '07:00' },
                  { x: 380, y: 38, t: '08:00' },
                  { x: 460, y: 26, t: 'Now' },
                ].map((pt, i) => (
                  <g key={i}>
                    <circle cx={pt.x} cy={pt.y} r="4" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
                    <text x={pt.x} y="130" fill="#64748b" fontSize="9" textAnchor="middle">{pt.t}</text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* Metadata Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-2.5 rounded-lg border border-slate-200">
              <span className="text-slate-400 block text-[10px]">Pipe Diameter</span>
              <span className="font-semibold text-slate-800">
                {sensor.pipelineDiameterInches} Inches (Ductile Iron)
              </span>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-200">
              <span className="text-slate-400 block text-[10px]">Connectivity</span>
              <span className="font-semibold text-slate-800 flex items-center gap-1">
                <Wifi className="w-3 h-3 text-cyan-600" />
                NB-IoT / LoRaWAN
              </span>
            </div>
            <div className="p-2.5 rounded-lg border border-slate-200">
              <span className="text-slate-400 block text-[10px]">Last Maintenance</span>
              <span className="font-semibold text-slate-800">{sensor.lastMaintenance}</span>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={handleRecalibrate}
              className="px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl transition-colors"
            >
              Recalibrate Sensor
            </button>
            <button
              onClick={handleShutoff}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors border ${
                isShutoffActive
                  ? 'bg-rose-100 border-rose-300 text-rose-800'
                  : 'bg-white border-rose-300 text-rose-700 hover:bg-rose-50'
              }`}
            >
              {isShutoffActive ? 'Isolation Valve Closed' : 'Emergency Valve Shutoff'}
            </button>
          </div>

          <button
            onClick={handleDispatch}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
          >
            Dispatch Field Crew
          </button>
        </div>
      </div>
    </div>
  );
};
