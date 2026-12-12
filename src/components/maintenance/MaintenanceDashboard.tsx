import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Complaint, MaintenanceJob } from '../../types';
import { VENDOR_TEAMS } from '../../services/dataService';
import { VendorJobActionModal } from './VendorJobActionModal';
import {
  Wrench,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Navigation,
  MapPin,
  Phone,
  Search,
  Filter,
  ArrowRight,
  Shield,
  Layers,
  Truck,
  Camera,
  Calendar,
  Sparkles,
  Users,
  Info,
} from 'lucide-react';
import { TeamInfoModal } from './TeamInfoModal';

export const MaintenanceDashboard: React.FC = () => {
  const {
    currentUser,
    complaints,
    maintenanceJobs,
    selectedVendorTeam,
    setSelectedVendorTeam,
    vendorAcceptJob,
    vendorStartTravel,
    vendorStartRepair,
    navigateTo,
    addToast,
  } = useApp();

  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showTeamGuide, setShowTeamGuide] = useState(false);

  // Determine which vendor account is active based on selectedVendorTeam
  const activeVendorName = selectedVendorTeam || 'Team Alpha';

  // Vendor only sees complaints assigned to their own team/account!
  const vendorAssignedComplaints = complaints.filter(
    c =>
      (c.assignedTeam && c.assignedTeam.toLowerCase().includes(activeVendorName.toLowerCase())) ||
      c.assignedVendorId ===
        VENDOR_TEAMS.find(v => v.name.toLowerCase() === activeVendorName.toLowerCase())?.id
  );

  const alphaJobsCount = complaints.filter(
    c => (c.assignedTeam && c.assignedTeam.toLowerCase().includes('alpha')) || c.assignedVendorId === 'team-alpha'
  ).length;

  const betaJobsCount = complaints.filter(
    c => (c.assignedTeam && c.assignedTeam.toLowerCase().includes('beta')) || c.assignedVendorId === 'team-beta'
  ).length;

  const assignedCount = vendorAssignedComplaints.filter(
    c => c.status === 'Vendor Assigned' || c.status === 'Accepted'
  ).length;

  const inProgressCount = vendorAssignedComplaints.filter(
    c => c.status === 'Team On The Way' || c.status === 'Repair In Progress'
  ).length;

  const completedCount = vendorAssignedComplaints.filter(
    c => c.status === 'Repair Completed' || c.status === 'Resolved'
  ).length;

  const emergencyCount = vendorAssignedComplaints.filter(
    c => c.severity === 'Critical'
  ).length;

  const filteredComplaints = vendorAssignedComplaints.filter(c => {
    const matchesFilter =
      filterStatus === 'All'
        ? true
        : filterStatus === 'Assigned'
        ? c.status === 'Vendor Assigned' || c.status === 'Accepted'
        : filterStatus === 'In Progress'
        ? c.status === 'Team On The Way' || c.status === 'Repair In Progress'
        : filterStatus === 'Completed'
        ? c.status === 'Repair Completed' || c.status === 'Resolved'
        : filterStatus === 'Emergency'
        ? c.severity === 'Critical'
        : true;

    const matchesSearch =
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.leakageType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const activeVendorInfo =
    VENDOR_TEAMS.find(v => v.name.toLowerCase() === activeVendorName.toLowerCase()) ||
    VENDOR_TEAMS[0];

  return (
    <div className="space-y-6">
      {/* Top Banner with Quick Actions */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">
              Vendor Maintenance Dashboard
            </h1>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Assigned Leakage Complaints · Field crew execution desk & multi-vendor isolation
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setShowTeamGuide(true)}
            className="px-3.5 py-2 rounded-xl border border-cyan-200 bg-cyan-50/80 hover:bg-cyan-100 text-cyan-900 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs"
          >
            <Info className="w-4 h-4 text-cyan-700" />
            <span>Team Alpha vs Beta Guide</span>
          </button>

          <button
            onClick={() => navigateTo('live-map')}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors shrink-0 shadow-2xs"
          >
            <Navigation className="w-3.5 h-3.5 text-cyan-400" />
            <span>GIS Map</span>
          </button>
        </div>
      </div>

      {/* Interactive Vendor Team Switcher: Solves "User submits to admin but not going to vendor or alpha phase clearly" */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <button
          onClick={() => setSelectedVendorTeam('Team Alpha')}
          className={`p-4 rounded-2xl border text-left transition-all ${
            activeVendorName === 'Team Alpha'
              ? 'bg-blue-50/70 border-blue-500 ring-2 ring-blue-500/20 shadow-sm'
              : 'bg-white border-slate-200 hover:border-slate-300 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                α
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-slate-900 text-sm">Team Alpha (Field Crew 1)</h3>
                  {activeVendorName === 'Team Alpha' && (
                    <span className="text-[10px] bg-blue-600 text-white font-bold px-2 py-0.5 rounded-full">
                      Active Account
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Rapid Fissures & Acoustic Detection · Lead: Anil Gaikwad ({alphaJobsCount} Assigned)
                </div>
              </div>
            </div>
            <span className="font-mono font-extrabold text-sm px-2.5 py-1 rounded-xl bg-blue-100 text-blue-900">
              {alphaJobsCount}
            </span>
          </div>
        </button>

        <button
          onClick={() => setSelectedVendorTeam('Team Beta')}
          className={`p-4 rounded-2xl border text-left transition-all ${
            activeVendorName === 'Team Beta'
              ? 'bg-amber-50/70 border-amber-500 ring-2 ring-amber-500/20 shadow-sm'
              : 'bg-white border-slate-200 hover:border-slate-300 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                β
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-slate-900 text-sm">Team Beta (Field Crew 2)</h3>
                  {activeVendorName === 'Team Beta' && (
                    <span className="text-[10px] bg-amber-600 text-white font-bold px-2 py-0.5 rounded-full">
                      Active Account
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Heavy Arterial Mains & Sluice Valves · Lead: Suresh Patel ({betaJobsCount} Assigned)
                </div>
              </div>
            </div>
            <span className="font-mono font-extrabold text-sm px-2.5 py-1 rounded-xl bg-amber-100 text-amber-900">
              {betaJobsCount}
            </span>
          </div>
        </button>
      </div>

      {/* Visual Vendor Phase Roadmap Bar */}
      <div className="p-3.5 bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-xs flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 font-mono text-cyan-400 font-bold">
          <Wrench className="w-4 h-4 text-cyan-400" />
          <span>{activeVendorName} Execution Lifecycle:</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-300">
          <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">1. Accept</span>
          <span>→</span>
          <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">2. Travel</span>
          <span>→</span>
          <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">3. Repair</span>
          <span>→</span>
          <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">4. Upload Evidence</span>
          <span>→</span>
          <span className="px-2 py-0.5 rounded bg-teal-900/60 text-teal-300 border border-teal-700">5. Admin Verification</span>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          onClick={() => setFilterStatus('Assigned')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer ${
            filterStatus === 'Assigned'
              ? 'bg-white border-cyan-500 ring-2 ring-cyan-500/20 shadow-sm'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>New Assigned</span>
            <Clock className="w-4 h-4 text-cyan-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            {assignedCount}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">Awaiting job acceptance</span>
        </div>

        <div
          onClick={() => setFilterStatus('In Progress')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer ${
            filterStatus === 'In Progress'
              ? 'bg-white border-sky-500 ring-2 ring-sky-500/20 shadow-sm'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>In Transit / Repair</span>
            <Wrench className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-3xl font-extrabold text-sky-600 mt-2 font-mono tabular-nums">
            {inProgressCount}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">Active on-site operations</span>
        </div>

        <div
          onClick={() => setFilterStatus('Completed')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer ${
            filterStatus === 'Completed'
              ? 'bg-white border-emerald-500 ring-2 ring-emerald-500/20 shadow-sm'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-600 mt-2 font-mono tabular-nums">
            {completedCount}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">Submitted for Admin sign-off</span>
        </div>

        <div
          onClick={() => setFilterStatus('Emergency')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer ${
            filterStatus === 'Emergency'
              ? 'bg-white border-rose-500 ring-2 ring-rose-500/20 shadow-sm'
              : 'bg-white border-rose-200/80 bg-rose-50/20 hover:border-rose-300'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-semibold text-rose-800">
            <span>Critical Priority</span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-3xl font-extrabold text-rose-600 mt-2 font-mono tabular-nums">
            {emergencyCount}
          </div>
          <span className="text-[10px] text-rose-600 font-semibold mt-1 block">
            Sub-hour SLA deadline
          </span>
        </div>
      </div>

      {/* Assigned Leakage Complaints Section Header & Search */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <span>Assigned Leakage Complaints</span>
            <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
              {vendorAssignedComplaints.length}
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Accept jobs, start travel, start repair, upload before/after photos, and mark repair completed.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:w-60">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search complaint ID or area..."
              className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600 font-mono"
            />
          </div>

          <div className="flex items-center bg-slate-100 rounded-xl p-0.5 text-xs font-medium">
            {['All', 'Assigned', 'In Progress', 'Completed'].map(tab => (
              <button
                key={tab}
                onClick={() => setFilterStatus(tab)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  filterStatus === tab
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Assigned Complaints Cards Grid */}
      {filteredComplaints.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
          <Wrench className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h3 className="text-sm font-bold text-slate-700">No complaints assigned to {activeVendorName}</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Switch vendor accounts above or log in as Admin to assign new leakage complaints to {activeVendorName}.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredComplaints.map(complaint => {
            const isCritical = complaint.severity === 'Critical';

            return (
              <div
                key={complaint.id}
                className={`bg-white rounded-2xl border p-5 shadow-xs transition-all flex flex-col justify-between ${
                  isCritical
                    ? 'border-rose-300 ring-2 ring-rose-100/50'
                    : complaint.status === 'Repair Completed'
                    ? 'border-teal-300 bg-teal-50/10'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  {/* Top Bar: ID, Status, Severity */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-900 text-sm">
                        {complaint.id}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          complaint.status === 'Repair Completed'
                            ? 'bg-teal-100 text-teal-800'
                            : complaint.status === 'Repair In Progress'
                            ? 'bg-sky-100 text-sky-800'
                            : complaint.status === 'Team On The Way'
                            ? 'bg-cyan-100 text-cyan-800'
                            : complaint.status === 'Accepted'
                            ? 'bg-indigo-100 text-indigo-800'
                            : 'bg-purple-100 text-purple-800'
                        }`}
                      >
                        {complaint.status}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isCritical ? 'text-rose-600 font-extrabold' : 'text-orange-600'
                      }`}
                    >
                      {complaint.severity} Priority
                    </span>
                  </div>

                  {/* Location & Problem description */}
                  <div className="py-3 space-y-2">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                        <span>{complaint.location}</span>
                      </h3>
                      <p className="text-xs text-slate-500 pl-5 mt-0.5">
                        {complaint.address} (Landmark: {complaint.landmark})
                      </p>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 bg-slate-50/80 p-2.5 rounded-xl border border-slate-100">
                      <strong>Problem:</strong> {complaint.description}
                    </p>

                    {/* Admin remarks strip */}
                    {complaint.adminRemark && (
                      <div className="p-2.5 rounded-xl bg-cyan-50/70 border border-cyan-100 text-xs">
                        <span className="font-bold text-cyan-900 block mb-0.5">
                          Admin Remark & Instructions:
                        </span>
                        <p className="text-cyan-950 text-[11px] leading-relaxed">
                          {complaint.adminRemark}
                        </p>
                      </div>
                    )}

                    {/* Timeline & deadlines */}
                    <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                      <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                        <span className="text-slate-400 block text-[10px]">Assignment Date:</span>
                        <span className="font-mono text-slate-700">
                          {complaint.assignedAt || complaint.timeline.assignedAt || 'Today'}
                        </span>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                        <span className="text-slate-400 block text-[10px]">Expected Repair Date:</span>
                        <span className="font-mono font-bold text-slate-900">
                          {complaint.expectedRepairDate || 'Within 24 Hours'}
                        </span>
                      </div>
                    </div>

                    {/* Citizen contact details */}
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 block">Citizen Contact:</span>
                        <span className="font-semibold text-slate-800">{complaint.userName}</span>
                      </div>
                      <a
                        href={`tel:${complaint.userPhone}`}
                        className="font-mono font-semibold text-emerald-700 flex items-center gap-1 hover:underline"
                      >
                        <Phone className="w-3 h-3" />
                        <span>{complaint.userPhone}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Vendor Action Phase Stepper */}
                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                  {/* Step 1: Newly Assigned -> Accept */}
                  {complaint.status === 'Vendor Assigned' && (
                    <div className="p-3 rounded-xl bg-blue-50/80 border border-blue-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-bold text-blue-900 block">Step 1: Assigned to {activeVendorName}</span>
                        <span className="text-[11px] text-blue-700">Awaiting vendor job confirmation</span>
                      </div>
                      <button
                        onClick={() => vendorAcceptJob(complaint.id)}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Accept Job</span>
                      </button>
                    </div>
                  )}

                  {/* Step 2: Accepted -> Start Travel */}
                  {complaint.status === 'Accepted' && (
                    <div className="p-3 rounded-xl bg-cyan-50/80 border border-cyan-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-bold text-cyan-900 block">Step 2: Job Accepted by Crew</span>
                        <span className="text-[11px] text-cyan-700">Mobilize field team to location</span>
                      </div>
                      <button
                        onClick={() => vendorStartTravel(complaint.id)}
                        className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Truck className="w-4 h-4" />
                        <span>Start Travel</span>
                      </button>
                    </div>
                  )}

                  {/* Step 3: Team On The Way -> Start Repair */}
                  {complaint.status === 'Team On The Way' && (
                    <div className="p-3 rounded-xl bg-sky-50/80 border border-sky-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-bold text-sky-900 block">Step 3: Crew En Route to Site</span>
                        <span className="text-[11px] text-sky-700">Arrived? Begin trench excavation & repair</span>
                      </div>
                      <button
                        onClick={() => vendorStartRepair(complaint.id)}
                        className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Wrench className="w-4 h-4" />
                        <span>Start Repair</span>
                      </button>
                    </div>
                  )}

                  {/* Step 4: Repair In Progress -> Finish & Upload Evidence */}
                  {complaint.status === 'Repair In Progress' && (
                    <div className="p-3 rounded-xl bg-teal-50/80 border border-teal-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-bold text-teal-900 block">Step 4: Active Repair in Progress</span>
                        <span className="text-[11px] text-teal-700">Record before/after photos and complete</span>
                      </div>
                      <button
                        onClick={() => setSelectedComplaint(complaint)}
                        className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Camera className="w-4 h-4" />
                        <span>Photos & Finish</span>
                      </button>
                    </div>
                  )}

                  {/* Step 5: Repair Completed -> Submitted for Verification */}
                  {complaint.status === 'Repair Completed' && (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-bold text-emerald-900 block">Step 5: Repair Done · Awaiting Admin Verification</span>
                        <span className="text-[11px] text-emerald-700">Submitted to Dr. Kulkarni for final sign-off</span>
                      </div>
                      <button
                        onClick={() => setSelectedComplaint(complaint)}
                        className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-xs flex items-center justify-center gap-1"
                      >
                        <span>View Photos & Log</span>
                      </button>
                    </div>
                  )}

                  {/* Quick Auxiliary Actions Bar */}
                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => navigateTo('live-map')}
                      className="text-[11px] text-cyan-700 hover:text-cyan-900 font-semibold flex items-center gap-1"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>GPS Navigation</span>
                    </button>
                    <button
                      onClick={() => setSelectedComplaint(complaint)}
                      className="text-[11px] text-slate-500 hover:text-slate-800 font-medium"
                    >
                      Full Details →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Repair Documentation & Lifecycle Modal */}
      {selectedComplaint && (
        <VendorJobActionModal
          complaint={selectedComplaint}
          onClose={() => setSelectedComplaint(null)}
        />
      )}

      {/* Team Alpha vs Beta Explainer Modal */}
      <TeamInfoModal
        isOpen={showTeamGuide}
        onClose={() => setShowTeamGuide(false)}
      />
    </div>
  );
};
