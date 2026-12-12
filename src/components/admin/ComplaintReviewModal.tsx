import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Complaint, User } from '../../types';
import { VENDOR_TEAMS } from '../../services/dataService';
import {
  X,
  MapPin,
  Camera,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Wrench,
  Clock,
  ArrowRight,
  Shield,
  Phone,
  User as UserIcon,
  MessageSquare,
  Sparkles,
} from 'lucide-react';

interface ComplaintReviewModalProps {
  complaint: Complaint;
  onClose: () => void;
}

export const ComplaintReviewModal: React.FC<ComplaintReviewModalProps> = ({
  complaint,
  onClose,
}) => {
  const {
    adminApproveComplaint,
    adminRejectComplaint,
    adminAssignVendor,
    adminVerifyAndClose,
    adminReopenComplaint,
    navigateTo,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'details' | 'actions'>(
    complaint.status === 'Submitted' || complaint.status === 'Repair Completed' ? 'actions' : 'details'
  );

  // Form states
  const [adminRemark, setAdminRemark] = useState(complaint.adminRemark || '');
  const [selectedVendor, setSelectedVendor] = useState(
    complaint.assignedTeam || VENDOR_TEAMS[0].name
  );
  const [expectedDate, setExpectedDate] = useState(
    complaint.expectedRepairDate || 'Today, within 8 hours'
  );

  // Reject form
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  // Reopen form
  const [showReopenForm, setShowReopenForm] = useState(false);
  const [reopenReason, setReopenReason] = useState('');

  // Close verification form
  const [verifyRemarks, setVerifyRemarks] = useState('Repairs inspected and verified on-site. Pressure nominal at 3.2 bar.');

  const handleApprove = () => {
    adminApproveComplaint(
      complaint.id,
      adminRemark || 'Inspected and approved by Municipal Ward Assistant Engineer.',
      expectedDate
    );
    onClose();
  };

  const handleReject = () => {
    if (!rejectReason.trim()) {
      alert('Please provide a specific reason for rejection.');
      return;
    }
    adminRejectComplaint(complaint.id, rejectReason.trim());
    onClose();
  };

  const handleAssign = () => {
    adminAssignVendor(complaint.id, selectedVendor, expectedDate, adminRemark);
    onClose();
  };

  const handleVerifyClose = () => {
    adminVerifyAndClose(complaint.id, verifyRemarks);
    onClose();
  };

  const handleReopen = () => {
    if (!reopenReason.trim()) {
      alert('Please specify the reason to reopen this complaint.');
      return;
    }
    adminReopenComplaint(complaint.id, reopenReason.trim());
    onClose();
  };

  const statusBadge = (st: Complaint['status']) => {
    switch (st) {
      case 'Submitted':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'Approved':
        return 'bg-blue-100 text-blue-900 border-blue-300';
      case 'Vendor Assigned':
        return 'bg-purple-100 text-purple-900 border-purple-300';
      case 'Accepted':
        return 'bg-indigo-100 text-indigo-900 border-indigo-300';
      case 'Team On The Way':
        return 'bg-cyan-100 text-cyan-900 border-cyan-300';
      case 'Repair In Progress':
        return 'bg-sky-100 text-sky-900 border-sky-300';
      case 'Repair Completed':
        return 'bg-teal-100 text-teal-900 border-teal-300';
      case 'Resolved':
        return 'bg-emerald-100 text-emerald-900 border-emerald-300';
      case 'Rejected':
        return 'bg-rose-100 text-rose-900 border-rose-300';
      case 'Reopened':
        return 'bg-orange-100 text-orange-900 border-orange-300';
      default:
        return 'bg-slate-100 text-slate-900 border-slate-300';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-3xl overflow-hidden animate-in zoom-in-95 duration-150 my-8">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400 font-mono font-bold text-sm">
              WL
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold font-mono text-white tracking-wide">
                  {complaint.id}
                </h2>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusBadge(
                    complaint.status
                  )}`}
                >
                  {complaint.status}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    complaint.severity === 'Critical'
                      ? 'bg-rose-500/30 text-rose-200 border border-rose-400/40'
                      : complaint.severity === 'High'
                      ? 'bg-amber-500/30 text-amber-200 border border-amber-400/40'
                      : 'bg-slate-700 text-slate-200'
                  }`}
                >
                  {complaint.severity}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {complaint.leakageType} · {complaint.location}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50/70 px-6">
          <button
            onClick={() => setActiveTab('details')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === 'details'
                ? 'border-cyan-600 text-cyan-800'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Complaint Details & Location
          </button>
          <button
            onClick={() => setActiveTab('actions')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'actions'
                ? 'border-cyan-600 text-cyan-800'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <span>Review & Administrative Actions</span>
            {complaint.status === 'Submitted' && (
              <span className="w-2 h-2 rounded-full bg-amber-500" />
            )}
            {complaint.status === 'Repair Completed' && (
              <span className="w-2 h-2 rounded-full bg-teal-500" />
            )}
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-6">
          {activeTab === 'details' ? (
            <div className="space-y-6">
              {/* Image & Map Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Uploaded Photograph */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span className="flex items-center gap-1.5">
                      <Camera className="w-3.5 h-3.5 text-cyan-600" />
                      Citizen Photo Evidence
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">Original Upload</span>
                  </div>
                  <div className="h-48 rounded-xl bg-slate-900 overflow-hidden border border-slate-200 flex items-center justify-center relative shadow-inner">
                    {complaint.image ? (
                      <img
                        src={complaint.image}
                        alt="Leakage evidence"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-slate-500 text-xs text-center p-4">
                        <Camera className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        No photo uploaded
                      </div>
                    )}
                  </div>
                </div>

                {/* Location Map View */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" />
                      GIS Coordinate Mapping
                    </span>
                    <button
                      onClick={() => {
                        onClose();
                        navigateTo('live-map');
                      }}
                      className="text-[10px] text-cyan-600 hover:text-cyan-800 font-bold"
                    >
                      Open Live GIS Map →
                    </button>
                  </div>
                  <div className="h-48 rounded-xl bg-slate-950 border border-slate-200 overflow-hidden relative p-3 text-white flex flex-col justify-between">
                    {/* SVG mini-map background */}
                    <div className="absolute inset-0 opacity-25 pointer-events-none">
                      <svg width="100%" height="100%">
                        <pattern id="grid-review" width="24" height="24" patternUnits="userSpaceOnUse">
                          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#38bdf8" strokeWidth="0.5" />
                        </pattern>
                        <rect width="100%" height="100%" fill="url(#grid-review)" />
                        <line x1="0" y1="40" x2="350" y2="120" stroke="#0284c7" strokeWidth="4" />
                        <line x1="80" y1="0" x2="80" y2="200" stroke="#0284c7" strokeWidth="3" />
                      </svg>
                    </div>

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-[10px] font-mono bg-slate-900/80 px-2 py-0.5 rounded text-cyan-300 border border-slate-700">
                        LAT: {complaint.latitude?.toFixed(4)} · LON: {complaint.longitude?.toFixed(4)}
                      </span>
                      <span className="text-[10px] bg-rose-500 text-white font-bold px-2 py-0.5 rounded-full animate-pulse">
                        Active Pin
                      </span>
                    </div>

                    <div className="relative z-10 my-auto text-center">
                      <div className="inline-flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-rose-500/20 ring-4 ring-rose-500/30 flex items-center justify-center text-rose-400">
                          <MapPin className="w-5 h-5 fill-rose-500 text-white" />
                        </div>
                        <span className="text-[11px] font-bold text-white mt-1 drop-shadow">
                          {complaint.area}
                        </span>
                      </div>
                    </div>

                    <div className="relative z-10 text-[10px] text-slate-300 truncate">
                      {complaint.address} · Ref: {complaint.landmark}
                    </div>
                  </div>
                </div>
              </div>

              {/* Citizen Details & Description */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <div>
                  <span className="text-slate-400 block">Reported By</span>
                  <span className="font-bold text-slate-900 flex items-center gap-1.5 mt-0.5">
                    <UserIcon className="w-3.5 h-3.5 text-cyan-600" />
                    {complaint.userName}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Contact Mobile</span>
                  <span className="font-mono font-semibold text-slate-800 flex items-center gap-1.5 mt-0.5">
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    {complaint.userPhone}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Reported Date & Time</span>
                  <span className="font-mono text-slate-700 flex items-center gap-1.5 mt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    {complaint.timeline.submittedAt || complaint.timeline.reportedAt}
                  </span>
                </div>
              </div>

              {/* Problem Description */}
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <span className="text-xs font-bold text-slate-900 block mb-1">
                  Citizen Problem Description:
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {complaint.description}
                </p>
              </div>

              {/* Status Specific Info */}
              {complaint.rejectionReason && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs">
                  <div className="flex items-center gap-2 text-rose-800 font-bold mb-1">
                    <XCircle className="w-4 h-4 text-rose-600" />
                    Rejection Record
                  </div>
                  <p className="text-rose-900">{complaint.rejectionReason}</p>
                </div>
              )}

              {complaint.adminRemark && (
                <div className="p-4 rounded-xl bg-cyan-50/70 border border-cyan-200 text-xs">
                  <div className="flex items-center gap-2 text-cyan-900 font-bold mb-1">
                    <Shield className="w-4 h-4 text-cyan-700" />
                    Admin Remark
                  </div>
                  <p className="text-cyan-950">{complaint.adminRemark}</p>
                  {complaint.expectedRepairDate && (
                    <span className="block mt-2 font-mono text-[11px] text-cyan-800">
                      Expected Repair Deadline: <strong>{complaint.expectedRepairDate}</strong>
                    </span>
                  )}
                </div>
              )}

              {/* Vendor Repair Completion Section (Before/After photos) */}
              {complaint.repairDetails && (
                <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-200 text-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-teal-900 font-bold">
                      <Wrench className="w-4 h-4 text-teal-600" />
                      <span>Vendor Repair Evidence & Notes</span>
                    </div>
                    <span className="font-mono text-[10px] text-teal-700">
                      Completed: {complaint.repairDetails.completedAt}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <span className="text-[10px] text-slate-500 font-semibold block mb-1">
                        Before-Repair Photo
                      </span>
                      <div className="h-32 rounded-lg bg-slate-900 overflow-hidden border border-slate-200">
                        {complaint.repairDetails.beforeImage ? (
                          <img
                            src={complaint.repairDetails.beforeImage}
                            alt="Before repair"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="h-full flex items-center justify-center text-slate-400 text-[10px]">
                            No before photo
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-500 font-semibold block mb-1">
                        After-Repair Photo (Repaired Pipeline)
                      </span>
                      <div className="h-32 rounded-lg bg-slate-900 overflow-hidden border border-teal-300">
                        {complaint.repairDetails.afterImage ? (
                          <img
                            src={complaint.repairDetails.afterImage}
                            alt="After repair"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="h-full flex items-center justify-center text-slate-400 text-[10px]">
                            No after photo
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-teal-100 text-xs">
                    <span className="font-bold text-slate-800 block mb-0.5">Repair Notes:</span>
                    <p className="text-slate-600">{complaint.repairDetails.repairNotes}</p>
                    <span className="font-bold text-slate-800 block mt-2 mb-0.5">
                      Materials & Parts Used:
                    </span>
                    <p className="font-mono text-[11px] text-slate-600">
                      {complaint.repairDetails.materialsUsed}
                    </p>
                  </div>
                </div>
              )}

              {/* Previous Repair Records if Reopened */}
              {complaint.previousRepairs && complaint.previousRepairs.length > 0 && (
                <div className="p-4 rounded-xl bg-orange-50 border border-orange-200 text-xs space-y-2">
                  <div className="flex items-center gap-2 text-orange-900 font-bold">
                    <AlertTriangle className="w-4 h-4 text-orange-600" />
                    Previous Repair History ({complaint.previousRepairs.length} Attempt(s))
                  </div>
                  {complaint.previousRepairs.map((pr, idx) => (
                    <div key={idx} className="bg-white p-2.5 rounded border border-orange-100 text-[11px]">
                      <div className="flex justify-between font-semibold text-orange-800">
                        <span>Attempt #{idx + 1} - Completed: {pr.completedAt}</span>
                        <span>Reopened: {pr.reopenedAt}</span>
                      </div>
                      <p className="text-slate-600 mt-1"><strong>Work Done:</strong> {pr.repairNotes}</p>
                      <p className="text-rose-700 mt-0.5"><strong>Reason Reopened:</strong> {pr.reopenReason}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* ACTIONS TAB */
            <div className="space-y-6">
              {/* STAGE 1: NEW / SUBMITTED COMPLAINT */}
              {complaint.status === 'Submitted' && (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                    <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-amber-900">
                        New Complaint Verification Required
                      </h4>
                      <p className="text-xs text-amber-800 mt-0.5 leading-relaxed">
                        This complaint was recently submitted by citizen <strong>{complaint.userName}</strong>.
                        Please inspect the details and choose to <strong>Approve</strong>, <strong>Reject</strong>,
                        or immediately <strong>Assign to a Vendor Team</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-slate-700">
                      Admin Remark / Verification Notes:
                    </label>
                    <textarea
                      value={adminRemark}
                      onChange={e => setAdminRemark(e.target.value)}
                      placeholder="e.g. Inspected by Ward 4 Assistant Engineer. Confirmed 150mm flange fissure with ~1800 L/h water loss. Approved for emergency replacement."
                      rows={3}
                      className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600"
                    />
                  </div>

                  {/* Actions Row */}
                  {!showRejectForm ? (
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        onClick={handleApprove}
                        className="px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Approve Complaint</span>
                      </button>

                      <button
                        onClick={() => setShowRejectForm(true)}
                        className="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold rounded-xl transition-colors flex items-center gap-2"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>Reject Complaint</span>
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-3 animate-in fade-in duration-200">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-rose-900">
                          Specify Rejection Reason (Required)
                        </span>
                        <button
                          onClick={() => setShowRejectForm(false)}
                          className="text-[11px] text-slate-500 hover:text-slate-800"
                        >
                          Cancel
                        </button>
                      </div>
                      <textarea
                        value={rejectReason}
                        onChange={e => setRejectReason(e.target.value)}
                        placeholder="e.g. Duplicate report already handled under ticket WL-2026-1048, or private property plumbing outside municipal jurisdiction."
                        rows={2}
                        className="w-full p-2.5 text-xs bg-white border border-rose-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                      />
                      <button
                        onClick={handleReject}
                        className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-lg transition-colors"
                      >
                        Confirm Rejection
                      </button>
                    </div>
                  )}

                  {/* Immediate Vendor Assignment Panel */}
                  <div className="pt-4 border-t border-slate-200">
                    <h4 className="text-xs font-bold text-slate-900 mb-2 flex items-center gap-2">
                      <Wrench className="w-4 h-4 text-cyan-600" />
                      Select Maintenance Vendor Team to Dispatch:
                    </h4>

                    {/* Team Alpha vs Team Beta Visual Selector Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                      <button
                        type="button"
                        onClick={() => setSelectedVendor('Team Alpha')}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          selectedVendor === 'Team Alpha'
                            ? 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-500/20 shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 text-xs">Team Alpha</span>
                          <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-800">
                            Rapid Response
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1">
                          Lead: Anil Gaikwad · 50-150mm distribution pipes, pavement leaks, sub-45 min response
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedVendor('Team Beta')}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          selectedVendor === 'Team Beta'
                            ? 'bg-amber-50/80 border-amber-500 ring-2 ring-amber-500/20 shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 text-xs">Team Beta</span>
                          <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800">
                            Heavy Repair
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1">
                          Lead: Suresh Patel · 200mm+ main transmission trunks, sluice chambers, heavy trenching
                        </p>
                      </button>
                    </div>

                    <div className="mb-3">
                      <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                        Expected Completion Target:
                      </label>
                      <input
                        type="text"
                        value={expectedDate}
                        onChange={e => setExpectedDate(e.target.value)}
                        placeholder="e.g. 13 Oct 2026, 04:00 PM"
                        className="w-full p-2.5 text-xs border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                      />
                    </div>

                    <button
                      onClick={handleAssign}
                      className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-2 shadow-xs"
                    >
                      <Wrench className="w-4 h-4 text-cyan-400" />
                      <span>Approve & Dispatch to {selectedVendor}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* STAGE 2: APPROVED OR REOPENED - READY FOR VENDOR ASSIGNMENT */}
              {(complaint.status === 'Approved' || complaint.status === 'Reopened') && (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-blue-900">
                        {complaint.status === 'Approved' ? 'Complaint Approved' : 'Complaint Reopened for Rework'}
                      </h4>
                      <p className="text-xs text-blue-800 mt-0.5 leading-relaxed">
                        Select a qualified municipal maintenance vendor and assign a repair target date.
                        The complaint will immediately show up in that vendor's dashboard.
                      </p>
                    </div>
                  </div>

                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Select Vendor Maintenance Crew:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-2">
                    <button
                      type="button"
                      onClick={() => setSelectedVendor('Team Alpha')}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        selectedVendor === 'Team Alpha'
                          ? 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-500/20 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 text-xs">Team Alpha</span>
                        <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-800">
                          Rapid Response
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1">
                        Lead: Anil Gaikwad · 50-150mm distribution pipes, pavement leaks, sub-45 min response
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedVendor('Team Beta')}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        selectedVendor === 'Team Beta'
                          ? 'bg-amber-50/80 border-amber-500 ring-2 ring-amber-500/20 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 text-xs">Team Beta</span>
                        <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800">
                          Heavy Repair
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1">
                        Lead: Suresh Patel · 200mm+ main transmission trunks, sluice chambers, heavy trenching
                      </p>
                    </button>
                  </div>

                  <div className="mb-2">
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Target Repair Deadline:
                    </label>
                    <input
                      type="text"
                      value={expectedDate}
                      onChange={e => setExpectedDate(e.target.value)}
                      placeholder="e.g. 13 Oct 2026, 04:00 PM"
                      className="w-full p-2.5 text-xs border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                    />
                    <p className="text-[10px] text-slate-500 mt-1">
                      SLA Target: Within 8 to 24 Hours based on pipeline classification.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700">
                      Work Order Remarks / Instructions for Vendor:
                    </label>
                    <textarea
                      value={adminRemark}
                      onChange={e => setAdminRemark(e.target.value)}
                      placeholder="e.g. Isolate Valve V-4B before opening flange. Check for secondary hairline stress fractures."
                      rows={2}
                      className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                    />
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={handleAssign}
                      className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-2"
                    >
                      <Wrench className="w-4 h-4 text-cyan-400" />
                      <span>Assign to Vendor</span>
                    </button>
                  </div>
                </div>
              )}

              {/* STAGE 3: VENDOR ASSIGNED / IN TRANSIT / REPAIR IN PROGRESS */}
              {(complaint.status === 'Vendor Assigned' ||
                complaint.status === 'Accepted' ||
                complaint.status === 'Team On The Way' ||
                complaint.status === 'Repair In Progress') && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-purple-50 border border-purple-200">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-purple-900">
                        Currently with Vendor: {complaint.assignedTeam}
                      </span>
                      <span className="font-mono text-[11px] text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
                        Status: {complaint.status}
                      </span>
                    </div>
                    <p className="text-xs text-purple-800 mt-1">
                      Assigned to <strong>{complaint.assignedTeam}</strong> ({complaint.assignedTeamPhone}).
                      Expected repair date: <strong>{complaint.expectedRepairDate || 'Within 24 Hours'}</strong>.
                    </p>
                  </div>

                  {complaint.repairDetails?.beforeImage && (
                    <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs">
                      <span className="font-bold text-slate-800 block mb-1">
                        Before-Repair Field Photo:
                      </span>
                      <img
                        src={complaint.repairDetails.beforeImage}
                        alt="Before repair"
                        className="h-32 rounded-lg object-cover border border-slate-300"
                      />
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        onClose();
                        navigateTo('maintenance');
                      }}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl transition-colors flex items-center gap-2"
                    >
                      <span>Switch to Vendor Dashboard</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* STAGE 4: REPAIR COMPLETED - ADMIN VERIFICATION PENDING */}
              {complaint.status === 'Repair Completed' && (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-teal-900">
                        Vendor Repair Completed — Pending Municipal Verification
                      </h4>
                      <p className="text-xs text-teal-800 mt-0.5 leading-relaxed">
                        {complaint.assignedTeam} has marked this repair as finished and submitted
                        before/after photographic evidence. Review the notes and choose to <strong>Verify & Close</strong> or <strong>Reopen</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-slate-700">
                      Verification Sign-off Remarks:
                    </label>
                    <textarea
                      value={verifyRemarks}
                      onChange={e => setVerifyRemarks(e.target.value)}
                      placeholder="e.g. Inspected site, tested pressure nominal at 3.0 bar, pavement patched and backfilled."
                      rows={2}
                      className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  {!showReopenForm ? (
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        onClick={handleVerifyClose}
                        className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Verify and Close (Resolved)</span>
                      </button>

                      <button
                        onClick={() => setShowReopenForm(true)}
                        className="px-4 py-2.5 bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 text-xs font-bold rounded-xl transition-colors flex items-center gap-2"
                      >
                        <AlertTriangle className="w-4 h-4" />
                        <span>Reopen Complaint (Requires Rework)</span>
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-orange-50 border border-orange-200 space-y-3 animate-in fade-in duration-200">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-orange-900">
                          Reopen Reason (Requires vendor re-dispatch)
                        </span>
                        <button
                          onClick={() => setShowReopenForm(false)}
                          className="text-[11px] text-slate-500 hover:text-slate-800"
                        >
                          Cancel
                        </button>
                      </div>
                      <textarea
                        value={reopenReason}
                        onChange={e => setReopenReason(e.target.value)}
                        placeholder="e.g. Ground seepage still visible at 2.5 bar pressure test. Flange gasket needs re-torqueing."
                        rows={2}
                        className="w-full p-2.5 text-xs bg-white border border-orange-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                      />
                      <button
                        onClick={handleReopen}
                        className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold rounded-lg transition-colors"
                      >
                        Confirm Reopen
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* STAGE 5: RESOLVED */}
              {complaint.status === 'Resolved' && (
                <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-emerald-900">
                      Ticket Officially Verified & Resolved
                    </h4>
                    <p className="text-xs text-emerald-700 mt-1 max-w-md mx-auto">
                      All repair work has been inspected by municipal authorities and verified clean.
                      The citizen has received automated resolution notification.
                    </p>
                  </div>
                  {complaint.verificationDetails?.remarks && (
                    <div className="p-3 rounded-lg bg-white border border-emerald-200 text-xs text-slate-700 text-left max-w-md mx-auto">
                      <span className="font-bold block text-emerald-900 mb-0.5">
                        Verification Remark:
                      </span>
                      {complaint.verificationDetails.remarks}
                    </div>
                  )}
                </div>
              )}

              {/* STAGE 6: REJECTED */}
              {complaint.status === 'Rejected' && (
                <div className="p-5 rounded-xl bg-rose-50 border border-rose-200 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
                    <XCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-rose-900">Complaint Rejected</h4>
                    <p className="text-xs text-rose-700 mt-1">
                      Reason: {complaint.rejectionReason}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
          <span className="text-slate-500 font-mono">
            {complaint.id} · MBMC SCADA
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-xl transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
