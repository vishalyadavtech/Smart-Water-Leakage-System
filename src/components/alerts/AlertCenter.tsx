import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Alert } from '../../types';
import {
  AlertTriangle,
  Flame,
  CheckCircle2,
  Clock,
  Shield,
  Search,
  Filter,
  Activity,
  ArrowRight,
  Droplet,
  ExternalLink,
} from 'lucide-react';

export const AlertCenter: React.FC = () => {
  const { alerts, resolveAlert, assignTeamToComplaint, navigateTo, complaints } = useApp();

  const [filterSeverity, setFilterSeverity] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAlerts = alerts.filter(a => {
    const matchesFilter =
      filterSeverity === 'All'
        ? true
        : filterSeverity === 'Resolved'
        ? a.status === 'Resolved'
        : a.severity === filterSeverity;

    const matchesSearch =
      a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (a.sensorId && a.sensorId.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">Municipal Alert Center</h1>
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Automated acoustic leak warnings, pressure drop alarms, and emergency citizen dispatches.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {['All', 'Critical', 'High', 'Medium', 'Resolved'].map(sev => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                filterSeverity === sev
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search by sensor ID (e.g. FS-1024), location, or description..."
            className="w-full pl-10 pr-4 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600"
          />
        </div>
      </div>

      {/* Alert Cards List */}
      <div className="space-y-3.5">
        {filteredAlerts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
            <p className="font-semibold text-slate-700">No active alerts matching your criteria</p>
            <p className="text-xs text-slate-400 mt-1">All monitored pipeline sectors are operating within tolerance.</p>
          </div>
        ) : (
          filteredAlerts.map(alert => {
            const isResolved = alert.status === 'Resolved';
            const isCritical = alert.severity === 'Critical';

            return (
              <div
                key={alert.id}
                className={`bg-white rounded-2xl border p-5 shadow-xs transition-all ${
                  isResolved
                    ? 'border-slate-200 opacity-75'
                    : isCritical
                    ? 'border-rose-300 ring-2 ring-rose-100/60'
                    : alert.severity === 'High'
                    ? 'border-orange-300'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Left: Info */}
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          isResolved
                            ? 'bg-slate-100 text-slate-700'
                            : isCritical
                            ? 'bg-rose-100 text-rose-800'
                            : alert.severity === 'High'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {alert.severity}
                      </span>
                      <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                        {alert.type}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        {alert.createdAt}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900">{alert.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                      {alert.message}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-slate-500 font-mono">
                      <span>Location: <strong className="font-sans text-slate-800">{alert.location}</strong></span>
                      {alert.sensorId && (
                        <span>Sensor: <strong className="text-cyan-800">{alert.sensorId}</strong></span>
                      )}
                      {alert.assignedTo && (
                        <span>Assigned to: <strong className="font-sans text-slate-800">{alert.assignedTo}</strong></span>
                      )}
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    {alert.sensorId && (
                      <button
                        onClick={() => navigateTo('sensor-monitoring', { sensorId: alert.sensorId })}
                        className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5"
                      >
                        <Activity className="w-3.5 h-3.5 text-cyan-700" />
                        <span>View Telemetry</span>
                      </button>
                    )}

                    {!isResolved && (
                      <button
                        onClick={() => {
                          if (alert.complaintId) {
                            assignTeamToComplaint(alert.complaintId, 'Team Alpha');
                          } else {
                            resolveAlert(alert.id);
                          }
                        }}
                        className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5 shadow-2xs"
                      >
                        <Shield className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Assign Team</span>
                      </button>
                    )}

                    {!isResolved ? (
                      <button
                        onClick={() => resolveAlert(alert.id)}
                        className="px-3 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-xl transition-colors"
                      >
                        Resolve
                      </button>
                    ) : (
                      <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1 px-3 py-1 bg-emerald-50 rounded-xl">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Resolved
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
