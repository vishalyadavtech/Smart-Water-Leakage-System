import React, { useState } from 'react';
import { VENDOR_TEAMS } from '../../services/dataService';
import { useApp } from '../../context/AppContext';
import {
  Wrench,
  Shield,
  Phone,
  Mail,
  Users,
  CheckCircle2,
  Clock,
  ArrowRight,
  Info,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

export const TeamInfoModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const { setSelectedVendorTeam, navigateTo, loginAs } = useApp();
  const [selectedTeam, setSelectedTeam] = useState<string>('team-alpha');

  if (!isOpen) return null;

  const current = VENDOR_TEAMS.find(t => t.id === selectedTeam) || VENDOR_TEAMS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-cyan-950 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold">What are Team Alpha & Team Beta?</h2>
                <p className="text-xs text-slate-300 mt-0.5">
                  Municipal Emergency Field Maintenance & Repair Taskforces
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-xs font-semibold"
            >
              ✕ Close
            </button>
          </div>
        </div>

        {/* Explanatory introduction */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          <div className="p-4 rounded-xl bg-cyan-50/70 border border-cyan-200/80 text-xs text-cyan-950 leading-relaxed">
            <p className="font-semibold text-cyan-900 mb-1 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-cyan-600 shrink-0" />
              Quick Summary:
            </p>
            In AquaGuard, <strong>Team Alpha</strong> and <strong>Team Beta</strong> are the specialized municipal
            contractor teams responsible for physically fixing water leakages. When an Admin approves a citizen's complaint,
            they assign it to either Team Alpha or Team Beta based on the pipe size and urgency.
          </div>

          {/* Selector Tabs for Teams */}
          <div className="grid grid-cols-2 gap-3">
            {VENDOR_TEAMS.slice(0, 2).map(team => {
              const isSelected = selectedTeam === team.id;
              const isAlpha = team.id === 'team-alpha';

              return (
                <button
                  key={team.id}
                  onClick={() => setSelectedTeam(team.id)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-cyan-500/30'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        isSelected
                          ? 'bg-cyan-500 text-slate-950'
                          : isAlpha
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-purple-100 text-purple-800'
                      }`}
                    >
                      {team.name}
                    </span>
                    <span className="text-[10px] font-mono opacity-80">
                      {isAlpha ? 'Zone 4 Primary' : 'Rapid Response'}
                    </span>
                  </div>
                  <div className="text-sm font-bold truncate">Lead: {team.teamLead}</div>
                  <p className="text-[11px] opacity-75 mt-1 line-clamp-2">
                    {team.specialization}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Deep Dive on Selected Team */}
          <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-cyan-600" />
                <h3 className="text-sm font-bold text-slate-900">{current.name} Profile</h3>
              </div>
              <span className="text-xs font-mono text-emerald-600 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Active on Duty
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <span className="text-slate-400 block text-[11px]">Specialization & Equipment</span>
                <span className="font-semibold text-slate-800 leading-snug block">
                  {current.specialization}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-slate-400 block text-[11px]">Direct Field Dispatch Phone</span>
                <span className="font-mono font-bold text-slate-900 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-emerald-600" />
                  {current.phone}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs">
              <span className="font-bold text-slate-800 block mb-1">
                {current.name === 'Team Alpha' ? 'When is Team Alpha dispatched?' : 'When is Team Beta dispatched?'}
              </span>
              <p className="text-slate-600 leading-relaxed text-[11px]">
                {current.name === 'Team Alpha'
                  ? 'Dispatched for high-pressure underground trunk conduit failures, asphalt pavement excavations, and 150mm+ flanged main joints. They carry heavy excavation shoring equipment and torque calibrators.'
                  : 'Dispatched for urban residential sectors, roadside valve chambers, localized sluice body seepage, and mechanical pipe repair sleeve clamping. Known for sub-30-minute rapid mobilization.'}
              </p>
            </div>
          </div>

          {/* Interactive Switch to Test this vendor */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
            <span className="text-xs text-slate-500">
              Want to see what {current.name} sees in the system?
            </span>
            <button
              onClick={() => {
                setSelectedVendorTeam(current.name);
                loginAs('maintenance');
                navigateTo('maintenance');
                onClose();
              }}
              className="w-full sm:w-auto px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Switch to {current.name} Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
