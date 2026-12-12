import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Complaint } from '../../types';
import {
  Search,
  CheckCircle2,
  Clock,
  Wrench,
  MapPin,
  Phone,
  Calendar,
  AlertCircle,
  Shield,
  Droplet,
  ArrowRight,
  User,
  Share2,
  Truck,
  Sparkles,
  XCircle,
  RotateCcw,
  Camera,
} from 'lucide-react';

export const ComplaintTracker: React.FC = () => {
  const { complaints, viewParams, addToast, navigateTo } = useApp();

  const [searchId, setSearchId] = useState(viewParams.complaintId || 'WL-2026-1049');
  const [activeComplaint, setActiveComplaint] = useState<Complaint | null>(null);

  useEffect(() => {
    const idToFind = viewParams.complaintId || searchId;
    const found = complaints.find(
      c => c.id.toLowerCase() === idToFind.trim().toLowerCase()
    );
    if (found) {
      setActiveComplaint(found);
      setSearchId(found.id);
    } else if (complaints.length > 0) {
      setActiveComplaint(complaints[0]);
      setSearchId(complaints[0].id);
    }
  }, [complaints, viewParams.complaintId]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = complaints.find(
      c => c.id.toLowerCase() === searchId.trim().toLowerCase()
    );
    if (found) {
      setActiveComplaint(found);
      addToast('Complaint Located', `Loaded timeline for ${found.id}`, 'info');
    } else {
      addToast('Not Found', `Complaint ID "${searchId}" does not exist in registry.`, 'error');
    }
  };

  // Determine dynamic milestone timeline steps based on status
  // Required:
  // Submitted -> Admin Review -> Approved / Rejected -> Vendor Assigned ->
  // Accepted -> Team On The Way -> Repair In Progress -> Repair Completed ->
  // Admin Verification -> Resolved (or Reopened)
  // Only display stages relevant to the current complaint progress
  const buildTimelineSteps = (complaint: Complaint) => {
    const st = complaint.status;
    const isRejected = st === 'Rejected';
    const isReopened = st === 'Reopened';

    // Standard sequential milestones
    const allWorkflowMilestones = [
      {
        id: 'submitted',
        label: 'Submitted',
        activeAt: true,
        isCompleted: true,
        timestamp: complaint.timeline.submittedAt || complaint.timeline.reportedAt || 'Just now',
        description: `Citizen report logged by ${complaint.userName}.`,
      },
      {
        id: 'admin_review',
        label: 'Admin Review',
        activeAt: true,
        isCompleted: st !== 'Submitted',
        isCurrent: st === 'Submitted',
        timestamp: complaint.timeline.adminReviewAt || (st !== 'Submitted' ? 'Completed' : 'Pending review'),
        description: 'Municipal Ward Engineer verifying site coordinates and pressure data.',
      },
      ...(isRejected
        ? [
            {
              id: 'rejected',
              label: 'Rejected',
              activeAt: true,
              isCompleted: true,
              isCurrent: true,
              isError: true,
              timestamp: complaint.timeline.rejectedAt || 'Recorded',
              description: `Rejected: ${complaint.rejectionReason || 'Does not qualify for municipal work order.'}`,
            },
          ]
        : [
            {
              id: 'approved',
              label: 'Approved',
              activeAt: st !== 'Submitted',
              isCompleted: st !== 'Submitted',
              isCurrent: st === 'Approved',
              timestamp: complaint.timeline.approvedAt || (st !== 'Submitted' ? 'Approved' : 'Awaiting approval'),
              description: complaint.adminRemark || 'Ward engineer authorized field dispatch.',
            },
            {
              id: 'assigned',
              label: 'Vendor Assigned',
              activeAt:
                st === 'Vendor Assigned' ||
                st === 'Accepted' ||
                st === 'Team On The Way' ||
                st === 'Repair In Progress' ||
                st === 'Repair Completed' ||
                st === 'Admin Verification' ||
                st === 'Resolved' ||
                isReopened,
              isCompleted:
                st !== 'Submitted' &&
                st !== 'Approved' &&
                st !== 'Vendor Assigned',
              isCurrent: st === 'Vendor Assigned',
              timestamp:
                complaint.assignedAt ||
                complaint.timeline.assignedAt ||
                (complaint.assignedTeam ? 'Assigned' : 'Awaiting vendor allocation'),
              description: complaint.assignedTeam
                ? `Dispatched to ${complaint.assignedTeam}. Target: ${complaint.expectedRepairDate || 'Within 24 Hours'}.`
                : 'Awaiting vendor selection.',
            },
            {
              id: 'accepted',
              label: 'Accepted by Vendor',
              activeAt:
                st === 'Accepted' ||
                st === 'Team On The Way' ||
                st === 'Repair In Progress' ||
                st === 'Repair Completed' ||
                st === 'Admin Verification' ||
                st === 'Resolved' ||
                isReopened,
              isCompleted:
                st !== 'Submitted' &&
                st !== 'Approved' &&
                st !== 'Vendor Assigned' &&
                st !== 'Accepted',
              isCurrent: st === 'Accepted',
              timestamp: complaint.timeline.acceptedAt || (st === 'Accepted' ? 'Work acknowledged' : 'Pending'),
              description: `${complaint.assignedTeam || 'Vendor'} confirmed work order.`,
            },
            {
              id: 'team_on_the_way',
              label: 'Team On The Way',
              activeAt:
                st === 'Team On The Way' ||
                st === 'Repair In Progress' ||
                st === 'Repair Completed' ||
                st === 'Admin Verification' ||
                st === 'Resolved' ||
                isReopened,
              isCompleted:
                st === 'Repair In Progress' ||
                st === 'Repair Completed' ||
                st === 'Admin Verification' ||
                st === 'Resolved',
              isCurrent: st === 'Team On The Way',
              timestamp: complaint.timeline.teamOnTheWayAt || (st === 'Team On The Way' ? 'In transit' : 'Pending departure'),
              description: 'Utility repair crew en route to site location.',
            },
            {
              id: 'repair_in_progress',
              label: 'Repair In Progress',
              activeAt:
                st === 'Repair In Progress' ||
                st === 'Repair Completed' ||
                st === 'Admin Verification' ||
                st === 'Resolved' ||
                isReopened,
              isCompleted:
                st === 'Repair Completed' ||
                st === 'Admin Verification' ||
                st === 'Resolved',
              isCurrent: st === 'Repair In Progress' || isReopened,
              timestamp: complaint.timeline.inProgressAt || (st === 'Repair In Progress' ? 'Excavating' : 'Pending start'),
              description: isReopened
                ? `Reopened rework in progress: ${complaint.reopenReason || 'Refining repair'}`
                : 'Pipe isolation, trenching and gasket installation underway.',
            },
            {
              id: 'repair_completed',
              label: 'Repair Completed',
              activeAt:
                st === 'Repair Completed' ||
                st === 'Admin Verification' ||
                st === 'Resolved',
              isCompleted: st === 'Resolved',
              isCurrent: st === 'Repair Completed' || st === 'Admin Verification',
              timestamp:
                complaint.repairDetails?.completedAt ||
                complaint.timeline.repairCompletedAt ||
                'Pending completion',
              description: complaint.repairDetails?.repairNotes
                ? `Vendor notes: ${complaint.repairDetails.repairNotes}`
                : 'Vendor finished field work and submitted before/after photos.',
            },
            {
              id: 'resolved',
              label: 'Resolved & Closed',
              activeAt: st === 'Resolved',
              isCompleted: st === 'Resolved',
              isCurrent: st === 'Resolved',
              timestamp:
                complaint.verificationDetails?.verifiedAt ||
                complaint.timeline.resolvedAt ||
                'Pending verification',
              description:
                complaint.verificationDetails?.remarks ||
                'Repairs officially inspected and verified by Municipal Authorities.',
            },
          ]),
    ];

    // Filter to only display stages relevant to the current complaint progress
    // If not rejected, we show stages up to current + next preview stage
    return allWorkflowMilestones.filter(step => step.activeAt);
  };

  const activeSteps = activeComplaint ? buildTimelineSteps(activeComplaint) : [];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Search Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Live Complaint Progress Tracker</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Real-time milestone transparency from Citizen Submission to Municipal Verification.
            </p>
          </div>

          <form onSubmit={handleSearch} className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchId}
                onChange={e => setSearchId(e.target.value)}
                placeholder="e.g. WL-2026-1049"
                className="w-full pl-8 pr-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600 font-mono uppercase"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-colors"
            >
              Track
            </button>
          </form>
        </div>

        {/* Quick select pills */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-[11px] text-slate-400">Sample tracking tickets:</span>
          {complaints.slice(0, 5).map(c => (
            <button
              key={c.id}
              onClick={() => {
                setSearchId(c.id);
                setActiveComplaint(c);
              }}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-lg border transition-colors flex items-center gap-1.5 ${
                activeComplaint?.id === c.id
                  ? 'bg-cyan-50 border-cyan-400 text-cyan-900 font-bold'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span>{c.id}</span>
              <span className="text-[9px] text-slate-400">({c.status})</span>
            </button>
          ))}
        </div>
      </div>

      {activeComplaint ? (
        <div className="space-y-6">
          {/* Main Info Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-6 border-b border-slate-100 gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-base font-bold text-slate-900">
                    {activeComplaint.id}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      activeComplaint.severity === 'Critical'
                        ? 'bg-rose-100 text-rose-800'
                        : activeComplaint.severity === 'High'
                        ? 'bg-orange-100 text-orange-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {activeComplaint.severity} Priority
                  </span>
                  <span className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">
                    {activeComplaint.source}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-900 mt-1">
                  {activeComplaint.leakageType} · {activeComplaint.location}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-600" />
                  {activeComplaint.address} (Landmark: {activeComplaint.landmark})
                </p>
                <div className="text-[11px] text-slate-400 mt-1">
                  Submitted: <strong>{activeComplaint.timeline.submittedAt || activeComplaint.timeline.reportedAt}</strong> by {activeComplaint.userName}
                </div>
              </div>

              <div className="text-left sm:text-right sm:border-l sm:border-slate-100 sm:pl-6 shrink-0">
                <span className="text-[11px] text-slate-400 block">Current Live Status</span>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold mt-1 ${
                    activeComplaint.status === 'Resolved'
                      ? 'bg-emerald-100 text-emerald-800'
                      : activeComplaint.status === 'Repair Completed'
                      ? 'bg-teal-100 text-teal-800'
                      : activeComplaint.status === 'Repair In Progress'
                      ? 'bg-sky-100 text-sky-800 animate-pulse'
                      : activeComplaint.status === 'Team On The Way'
                      ? 'bg-cyan-100 text-cyan-800'
                      : activeComplaint.status === 'Accepted'
                      ? 'bg-indigo-100 text-indigo-800'
                      : activeComplaint.status === 'Vendor Assigned'
                      ? 'bg-purple-100 text-purple-800'
                      : activeComplaint.status === 'Approved'
                      ? 'bg-blue-100 text-blue-800'
                      : activeComplaint.status === 'Rejected'
                      ? 'bg-rose-100 text-rose-800'
                      : activeComplaint.status === 'Reopened'
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {activeComplaint.status}
                </span>
                <span className="text-[10px] text-slate-400 block mt-1">
                  Expected Resolution: {activeComplaint.expectedRepairDate || 'Within 24 Hours'}
                </span>
              </div>
            </div>

            {/* Rejection Alert Banner if Rejected */}
            {activeComplaint.status === 'Rejected' && (
              <div className="my-6 p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3">
                <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="text-xs font-bold text-rose-900">
                    Complaint Rejected by Municipal Authority
                  </h3>
                  <p className="text-xs text-rose-800 leading-relaxed">
                    <strong>Rejection Reason:</strong> {activeComplaint.rejectionReason}
                  </p>
                  <p className="text-[11px] text-rose-700">
                    If this decision was made in error or water conditions have worsened, please submit a new report with updated photo evidence.
                  </p>
                </div>
              </div>
            )}

            {/* Reopened Alert Banner if Reopened */}
            {activeComplaint.status === 'Reopened' && (
              <div className="my-6 p-4 rounded-xl bg-orange-50 border border-orange-200 flex items-start gap-3">
                <RotateCcw className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="text-xs font-bold text-orange-900">
                    Complaint Reopened for Additional Field Rework
                  </h3>
                  <p className="text-xs text-orange-800 leading-relaxed">
                    <strong>Admin Reason:</strong> {activeComplaint.reopenReason}
                  </p>
                  <p className="text-[11px] text-orange-700">
                    The maintenance vendor has been re-dispatched to resolve ongoing seepage.
                  </p>
                </div>
              </div>
            )}

            {/* Dynamic Step-by-Step Progress Timeline */}
            <div className="py-8">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6 flex items-center justify-between">
                <span>Active Resolution Progress Timeline</span>
                <span className="text-[11px] font-mono text-cyan-800 lowercase">
                  {activeSteps.length} milestone stages active
                </span>
              </h3>

              <div className="space-y-4">
                {activeSteps.map((step, idx) => (
                  <div
                    key={step.id}
                    className={`flex items-start gap-4 p-3.5 rounded-xl border transition-all ${
                      step.isCurrent
                        ? 'bg-cyan-50/70 border-cyan-300 ring-2 ring-cyan-500/20 shadow-xs'
                        : step.isCompleted
                        ? 'bg-slate-50/70 border-slate-200'
                        : 'bg-white border-slate-100 opacity-60'
                    }`}
                  >
                    {/* Icon circle */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                        step.isError
                          ? 'bg-rose-600 text-white'
                          : step.isCompleted
                          ? 'bg-emerald-600 text-white'
                          : step.isCurrent
                          ? 'bg-cyan-600 text-white animate-pulse'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {step.isError ? (
                        <XCircle className="w-4 h-4" />
                      ) : step.isCompleted ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        idx + 1
                      )}
                    </div>

                    {/* Step description */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <span className="text-xs font-bold text-slate-900">
                          {step.label}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500">
                          {step.timestamp}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Vendor Repair Notes and Photos Section */}
            {activeComplaint.repairDetails && (
              <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-200 text-xs space-y-3 mt-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-teal-900 font-bold">
                    <Wrench className="w-4 h-4 text-teal-600" />
                    <span>Vendor Repair Evidence & Documentation</span>
                  </div>
                  <span className="font-mono text-[10px] text-teal-700">
                    Completed: {activeComplaint.repairDetails.completedAt}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <span className="text-[10px] text-slate-500 font-semibold block mb-1">
                      Before Repair (Arrival)
                    </span>
                    <div className="h-32 rounded-lg bg-slate-900 overflow-hidden border border-slate-200">
                      {activeComplaint.repairDetails.beforeImage ? (
                        <img
                          src={activeComplaint.repairDetails.beforeImage}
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
                      After Repair (Sealed Pipeline)
                    </span>
                    <div className="h-32 rounded-lg bg-slate-900 overflow-hidden border border-teal-300">
                      {activeComplaint.repairDetails.afterImage ? (
                        <img
                          src={activeComplaint.repairDetails.afterImage}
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
                  <p className="text-slate-600">{activeComplaint.repairDetails.repairNotes}</p>
                  <span className="font-bold text-slate-800 block mt-2 mb-0.5">
                    Materials Used:
                  </span>
                  <p className="font-mono text-[11px] text-slate-600">
                    {activeComplaint.repairDetails.materialsUsed}
                  </p>
                </div>
              </div>
            )}

            {/* Team Assignment Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs mt-6">
              <div>
                <span className="text-slate-400 block">Assigned Maintenance Vendor</span>
                <span className="font-bold text-slate-900 flex items-center gap-1.5 mt-0.5">
                  <Shield className="w-3.5 h-3.5 text-cyan-600" />
                  {activeComplaint.assignedTeam || 'Awaiting Admin Assignment'}
                </span>
              </div>

              <div>
                <span className="text-slate-400 block">Vendor Hotline Contact</span>
                <span className="font-mono font-semibold text-slate-800 flex items-center gap-1.5 mt-0.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
                  {activeComplaint.assignedTeamPhone || '+91 22 2811 0000'}
                </span>
              </div>

              <div>
                <span className="text-slate-400 block">Estimated Water Loss Rate</span>
                <span className="font-mono font-bold text-rose-600 flex items-center gap-1.5 mt-0.5">
                  <Droplet className="w-3.5 h-3.5 text-rose-500" />
                  ~{activeComplaint.estimatedWaterLossPerHourLiters.toLocaleString()} L/hour
                </span>
              </div>
            </div>

            {/* Citizen Original Photo */}
            {activeComplaint.image && (
              <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span className="font-bold text-slate-700 block mb-2">
                  Citizen Uploaded Evidence Photo:
                </span>
                <img
                  src={activeComplaint.image}
                  alt="Original leak"
                  className="h-36 rounded-lg object-cover border border-slate-300"
                />
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
          <AlertCircle className="w-10 h-10 mx-auto mb-2 text-slate-300" />
          <p className="font-semibold text-slate-700">No complaint loaded</p>
          <p className="text-xs text-slate-400 mt-1">Please enter a valid complaint ticket ID above.</p>
        </div>
      )}
    </div>
  );
};
