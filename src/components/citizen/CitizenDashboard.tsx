import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Complaint } from '../../types';
import { ComplaintReviewModal } from '../admin/ComplaintReviewModal';
import {
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Droplet,
  Search,
  Filter,
  ArrowRight,
  MapPin,
  ExternalLink,
  ChevronRight,
  Eye,
  Camera,
  Wrench,
  Shield,
  XCircle,
  RotateCcw,
} from 'lucide-react';

export const CitizenDashboard: React.FC = () => {
  const { currentUser, complaints, navigateTo } = useApp();

  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [inspectComplaint, setInspectComplaint] = useState<Complaint | null>(null);

  // Filter complaints for citizen
  // Show complaints created by this user or general citizen submitted records
  const userComplaints = complaints.filter(
    c => !currentUser || c.userId === currentUser.id || c.source === 'Citizen'
  );

  const submittedCount = userComplaints.filter(c => c.status === 'Submitted').length;
  const inProgressCount = userComplaints.filter(
    c =>
      c.status === 'Approved' ||
      c.status === 'Vendor Assigned' ||
      c.status === 'Accepted' ||
      c.status === 'Team On The Way' ||
      c.status === 'Repair In Progress' ||
      c.status === 'Repair Completed'
  ).length;
  const resolvedCount = userComplaints.filter(c => c.status === 'Resolved').length;
  const rejectedCount = userComplaints.filter(c => c.status === 'Rejected').length;

  const filteredComplaints = userComplaints.filter(c => {
    const matchesFilter =
      statusFilter === 'all'
        ? true
        : statusFilter === 'Submitted'
        ? c.status === 'Submitted'
        : statusFilter === 'In Progress'
        ? c.status === 'Approved' ||
          c.status === 'Vendor Assigned' ||
          c.status === 'Accepted' ||
          c.status === 'Team On The Way' ||
          c.status === 'Repair In Progress' ||
          c.status === 'Repair Completed'
        : statusFilter === 'Resolved'
        ? c.status === 'Resolved'
        : statusFilter === 'Rejected'
        ? c.status === 'Rejected'
        : true;

    const matchesSearch =
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.leakageType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.address.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status: Complaint['status']) => {
    switch (status) {
      case 'Submitted':
        return 'bg-amber-100 text-amber-900 border-amber-200';
      case 'Approved':
        return 'bg-blue-100 text-blue-900 border-blue-200';
      case 'Vendor Assigned':
      case 'Accepted':
        return 'bg-purple-100 text-purple-900 border-purple-200';
      case 'Team On The Way':
      case 'Repair In Progress':
        return 'bg-sky-100 text-sky-900 border-sky-200 animate-pulse';
      case 'Repair Completed':
        return 'bg-teal-100 text-teal-900 border-teal-200';
      case 'Resolved':
        return 'bg-emerald-100 text-emerald-900 border-emerald-200';
      case 'Rejected':
        return 'bg-rose-100 text-rose-900 border-rose-200';
      case 'Reopened':
        return 'bg-orange-100 text-orange-900 border-orange-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-950 p-6 rounded-2xl text-white shadow-sm">
        <div>
          <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
            Citizen Co-Governance Portal
          </span>
          <h1 className="text-2xl font-bold mt-1">
            Welcome back, {currentUser?.name || 'Citizen'}
          </h1>
          <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
            Track your reported leakages from submission to municipal verification. Real-time updates
            are broadcast as teams travel, repair pipes, and resolve issues.
          </p>
        </div>
        <button
          onClick={() => navigateTo('report-leakage')}
          className="shrink-0 px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-2 shadow-md transition-all self-start sm:self-auto"
        >
          <Droplet className="w-4 h-4 fill-slate-950" />
          <span>Report New Leakage</span>
        </button>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div
          onClick={() => setStatusFilter('all')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'all'
              ? 'bg-white border-cyan-500 ring-2 ring-cyan-500/20 shadow-sm'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Total Reports</span>
            <FileText className="w-4 h-4 text-cyan-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 font-mono tabular-nums">
            {userComplaints.length}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Citizen register</div>
        </div>

        {/* Card 2 */}
        <div
          onClick={() => setStatusFilter('Submitted')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'Submitted'
              ? 'bg-white border-amber-500 ring-2 ring-amber-500/20 shadow-sm'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Submitted</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 mt-2 font-mono tabular-nums">
            {submittedCount}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Awaiting admin review</div>
        </div>

        {/* Card 3 */}
        <div
          onClick={() => setStatusFilter('In Progress')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'In Progress'
              ? 'bg-white border-sky-500 ring-2 ring-sky-500/20 shadow-sm'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>In Workflow</span>
            <Wrench className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-sky-600 mt-2 font-mono tabular-nums">
            {inProgressCount}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Approved & with vendor</div>
        </div>

        {/* Card 4 */}
        <div
          onClick={() => setStatusFilter('Resolved')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === 'Resolved'
              ? 'bg-white border-emerald-500 ring-2 ring-emerald-500/20 shadow-sm'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Resolved</span>
            <CheckCircle className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 mt-2 font-mono tabular-nums">
            {resolvedCount}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Verified & closed</div>
        </div>
      </div>

      {/* Complaints Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {/* Table Toolbar */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">My Water Leakage Complaints</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Live status from Submitted → Admin Review → Vendor Assigned → Repaired → Resolved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search by ID or area..."
                className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600 font-mono"
              />
            </div>

            <div className="flex items-center bg-slate-100 rounded-xl p-0.5 text-xs font-medium">
              {['all', 'Submitted', 'In Progress', 'Resolved', 'Rejected'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setStatusFilter(tab)}
                  className={`px-2.5 py-1 rounded-lg text-xs capitalize transition-colors ${
                    statusFilter === tab
                      ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Complaints Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/70 border-b border-slate-100 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-5 py-3">Complaint ID</th>
                <th className="px-5 py-3">Location & Landmark</th>
                <th className="px-5 py-3">Submission Date</th>
                <th className="px-5 py-3">Issue Type</th>
                <th className="px-5 py-3">Severity</th>
                <th className="px-5 py-3">Assigned Vendor</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredComplaints.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center text-slate-400">
                    <Droplet className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-xs font-medium text-slate-600">No matching complaints found</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">Try altering your filter search.</p>
                  </td>
                </tr>
              ) : (
                filteredComplaints.map(complaint => {
                  const priorityColors = {
                    Critical: 'text-rose-700 font-bold',
                    High: 'text-orange-700 font-semibold',
                    Medium: 'text-amber-700 font-medium',
                    Low: 'text-slate-600 font-medium',
                  };

                  return (
                    <tr
                      key={complaint.id}
                      className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                      onClick={() => navigateTo('track-complaint', { complaintId: complaint.id })}
                    >
                      <td className="px-5 py-3.5 font-mono font-bold text-slate-900 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <span>{complaint.id}</span>
                          {complaint.image && (
                            <span title="Photo attached">
                              <Camera className="w-3 h-3 text-slate-400" />
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="font-semibold text-slate-800">{complaint.location}</div>
                        <div className="text-[11px] text-slate-400 truncate max-w-xs">
                          {complaint.landmark || complaint.address}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap text-slate-500 font-mono text-[11px]">
                        {complaint.timeline.submittedAt || complaint.timeline.reportedAt}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-slate-800">
                        {complaint.leakageType}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span className={priorityColors[complaint.severity]}>
                          {complaint.severity}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        {complaint.assignedTeam ? (
                          <span className="font-semibold text-slate-700 flex items-center gap-1">
                            <Shield className="w-3 h-3 text-cyan-600" />
                            {complaint.assignedTeam}
                          </span>
                        ) : (
                          <span className="text-slate-400 italic">Unassigned</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getStatusBadge(
                            complaint.status
                          )}`}
                        >
                          {complaint.status}
                        </span>
                        {complaint.status === 'Rejected' && (
                          <span className="block text-[9px] text-rose-600 truncate max-w-[120px] mt-0.5">
                            {complaint.rejectionReason}
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={e => {
                              e.stopPropagation();
                              setInspectComplaint(complaint);
                            }}
                            className="px-2 py-1 text-[11px] font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors flex items-center gap-1"
                          >
                            <Eye className="w-3 h-3" />
                            <span>Details</span>
                          </button>
                          <button
                            onClick={e => {
                              e.stopPropagation();
                              navigateTo('track-complaint', { complaintId: complaint.id });
                            }}
                            className="px-2.5 py-1 text-[11px] font-bold text-cyan-700 hover:text-cyan-900 hover:bg-cyan-50 rounded-lg transition-colors inline-flex items-center gap-1"
                          >
                            <span>Timeline</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Citizen Complaint Detail Inspection Modal */}
      {inspectComplaint && (
        <ComplaintReviewModal
          complaint={inspectComplaint}
          onClose={() => setInspectComplaint(null)}
        />
      )}
    </div>
  );
};
