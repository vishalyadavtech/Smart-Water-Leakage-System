import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sensor } from '../../types';
import { SensorDetailModal } from './SensorDetailModal';
import {
  Activity,
  AlertTriangle,
  Wifi,
  Search,
  Filter,
  CheckCircle2,
  Battery,
  Flame,
  Gauge,
  Droplet,
  ChevronRight,
  RefreshCw,
} from 'lucide-react';

export const SensorDashboard: React.FC = () => {
  const { sensors, viewParams, simulateBurstAlert } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Abnormal' | 'Critical Leak' | 'Normal' | 'Offline'>('All');
  const [selectedSensor, setSelectedSensor] = useState<Sensor | null>(() => {
    if (viewParams.sensorId) {
      return sensors.find(s => s.sensorId === viewParams.sensorId) || null;
    }
    return null;
  });

  const onlineCount = sensors.filter(s => s.status !== 'Offline').length;
  const offlineCount = sensors.filter(s => s.status === 'Offline').length;
  const abnormalCount = sensors.filter(s => s.status === 'Abnormal' || s.status === 'Critical Leak').length;

  const filteredSensors = sensors.filter(s => {
    const matchesFilter = statusFilter === 'All' ? true : s.status === statusFilter;
    const matchesSearch =
      s.sensorId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">
              Live Sensor Monitoring
            </h1>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Real-time ultrasonic water flow meters, acoustic leak noise loggers, and pressure transducers.
          </p>
        </div>

        <button
          onClick={simulateBurstAlert}
          className="px-3.5 py-2 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl flex items-center gap-2 transition-colors self-start md:self-auto"
        >
          <Flame className="w-4 h-4 text-rose-600" />
          <span>Simulate Telemetry Breach</span>
        </button>
      </div>

      {/* 5 Stat Cards (Section 13) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Water Flow Sensors
          </span>
          <div className="text-2xl font-extrabold text-slate-900 mt-1 font-mono">128</div>
          <span className="text-[10px] text-slate-400 block mt-0.5">Ultrasonic Grid</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Online Sensors
          </span>
          <div className="text-2xl font-extrabold text-emerald-600 mt-1 font-mono">
            {122 + (onlineCount - 9)}
          </div>
          <span className="text-[10px] text-emerald-600 block mt-0.5">96% network health</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Offline Sensors
          </span>
          <div className="text-2xl font-extrabold text-slate-600 mt-1 font-mono">6</div>
          <span className="text-[10px] text-slate-400 block mt-0.5">Scheduled for battery</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Leakage Sensors
          </span>
          <div className="text-2xl font-extrabold text-cyan-800 mt-1 font-mono">84</div>
          <span className="text-[10px] text-slate-400 block mt-0.5">Acoustic vibration</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-rose-200 bg-rose-50/20 shadow-2xs">
          <span className="text-[11px] font-semibold text-rose-800 uppercase tracking-wider block">
            Active Alerts
          </span>
          <div className="text-2xl font-extrabold text-rose-600 mt-1 font-mono">
            {abnormalCount + 6}
          </div>
          <span className="text-[10px] text-rose-600 block mt-0.5">Abnormal flow / delta</span>
        </div>
      </div>

      {/* Toolbar / Search / Filter */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 sm:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search sensor ID, area, or name..."
            className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600 font-mono"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {(['All', 'Abnormal', 'Critical Leak', 'Normal', 'Offline'] as const).map(flt => (
            <button
              key={flt}
              onClick={() => setStatusFilter(flt)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                statusFilter === flt
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {flt}
            </button>
          ))}
        </div>
      </div>

      {/* Sensor Cards Grid (Section 13 Example) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSensors.map(sensor => {
          const isWarning = sensor.status === 'Abnormal' || sensor.status === 'Critical Leak';
          const isOffline = sensor.status === 'Offline';

          return (
            <div
              key={sensor.id}
              onClick={() => setSelectedSensor(sensor)}
              className={`bg-white rounded-2xl border p-5 shadow-xs hover:shadow-md transition-all cursor-pointer relative group ${
                sensor.status === 'Critical Leak'
                  ? 'border-rose-300 ring-2 ring-rose-100'
                  : sensor.status === 'Abnormal'
                  ? 'border-amber-300 ring-2 ring-amber-100'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Top Row: Sensor ID & Status badge */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-white ${
                      sensor.status === 'Critical Leak'
                        ? 'bg-rose-600'
                        : sensor.status === 'Abnormal'
                        ? 'bg-amber-500'
                        : isOffline
                        ? 'bg-slate-400'
                        : 'bg-cyan-600'
                    }`}
                  >
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-mono font-bold text-slate-900 text-xs block">
                      {sensor.sensorId}
                    </span>
                    <span className="text-[10px] text-slate-400 block truncate max-w-[150px]">
                      {sensor.name}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    sensor.status === 'Critical Leak'
                      ? 'bg-rose-100 text-rose-800'
                      : sensor.status === 'Abnormal'
                      ? 'bg-amber-100 text-amber-800'
                      : isOffline
                      ? 'bg-slate-100 text-slate-700'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {sensor.status === 'Abnormal' ? '⚠ Abnormal' : sensor.status}
                </span>
              </div>

              {/* Location */}
              <div className="py-2.5">
                <span className="text-[10px] text-slate-400 block">Location</span>
                <p className="text-xs font-semibold text-slate-800 truncate">{sensor.location}</p>
              </div>

              {/* Telemetry Metrics */}
              <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100 font-mono text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block font-sans">Flow Rate</span>
                  <span className={`font-bold text-sm ${isWarning ? 'text-rose-600' : 'text-cyan-800'}`}>
                    {sensor.flowRate} L/min
                  </span>
                  <span className="text-[10px] text-slate-400 block">Exp: {sensor.expectedFlowRate} L/min</span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 block font-sans">Pressure</span>
                  <span className="font-bold text-sm text-slate-800">
                    {sensor.pressure} bar
                  </span>
                  <span className="text-[10px] text-slate-400 block">Exp: {sensor.expectedPressure} bar</span>
                </div>
              </div>

              {/* Bottom Strip: Updated & Battery */}
              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="font-mono text-[10px]">Updated: {sensor.lastUpdated}</span>
                <div className="flex items-center gap-1 text-[11px]">
                  <Battery className="w-3.5 h-3.5 text-slate-400" />
                  <span>{sensor.batteryLevel}%</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform ml-1" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sensor Detail Modal if Selected */}
      {selectedSensor && (
        <SensorDetailModal
          sensor={selectedSensor}
          onClose={() => setSelectedSensor(null)}
        />
      )}
    </div>
  );
};
