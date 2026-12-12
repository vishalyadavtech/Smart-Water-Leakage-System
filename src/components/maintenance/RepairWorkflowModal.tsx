import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MaintenanceJob } from '../../types';
import {
  X,
  Wrench,
  Camera,
  CheckCircle2,
  Clock,
  MapPin,
  Shield,
  Upload,
  AlertCircle,
  ArrowRight,
  FileText,
} from 'lucide-react';

interface RepairWorkflowModalProps {
  job: MaintenanceJob;
  onClose: () => void;
}

export const RepairWorkflowModal: React.FC<RepairWorkflowModalProps> = ({ job, onClose }) => {
  const { updateMaintenanceJob, addToast } = useApp();

  const [currentStatus, setCurrentStatus] = useState<MaintenanceJob['status']>(job.status);
  const [repairNotes, setRepairNotes] = useState(
    job.repairNotes || 'Excavated 1.2m depth trench. Replaced ruptured 100mm flange gasket with high-tensile EPDM gasket. Torqued 4x M16 bolts to 65 Nm. Leak isolated and pressure steady at 3.0 bar.'
  );
  const [partsInput, setPartsInput] = useState(
    job.partsReplaced?.join(', ') || '100mm EPDM Flange Gasket, 4x M16 Galvanized Bolts'
  );
  const [beforeImage, setBeforeImage] = useState(
    job.beforeImage ||
      'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200"><rect width="300" height="200" fill="%23475569"/><rect x="40" y="80" width="220" height="40" fill="%231e293b"/><path d="M140 80 Q150 30 160 80" stroke="%2338bdf8" stroke-width="8" fill="none"/><text x="150" y="160" font-family="sans-serif" font-size="12" fill="%23cbd5e1" text-anchor="middle">Before Repair: Ruptured Flange</text></svg>'
  );
  const [afterImage, setAfterImage] = useState(
    job.afterImage ||
      'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200"><rect width="300" height="200" fill="%23334155"/><rect x="40" y="80" width="220" height="40" fill="%230f172a"/><circle cx="150" cy="100" r="16" fill="%2310b981"/><text x="150" y="160" font-family="sans-serif" font-size="12" fill="%2386efac" text-anchor="middle">After Repair: Sealed with EPDM</text></svg>'
  );

  const workflowOrder: MaintenanceJob['status'][] = [
    'Assigned',
    'Team Accepted',
    'On the Way',
    'Repair Started',
    'Repair Completed',
    'Verified',
    'Closed',
  ];

  const currentStepIdx = workflowOrder.indexOf(currentStatus);

  const handleStatusChange = (newStatus: MaintenanceJob['status']) => {
    setCurrentStatus(newStatus);
    updateMaintenanceJob(job.id, newStatus, {
      repairNotes,
      partsReplaced: partsInput.split(',').map(s => s.trim()).filter(Boolean),
      beforeImage,
      afterImage,
    });
  };

  const handleCompleteFinal = () => {
    updateMaintenanceJob(job.id, 'Verified', {
      repairNotes,
      partsReplaced: partsInput.split(',').map(s => s.trim()).filter(Boolean),
      beforeImage,
      afterImage,
    });
    addToast('Repair Completed & Verified', `Job ${job.jobCode} marked resolved. MBMC logged.`, 'success');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-slate-900 text-sm">{job.jobCode}</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-900">
                {job.complaintId}
              </span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  job.severity === 'Critical'
                    ? 'bg-rose-100 text-rose-800'
                    : 'bg-orange-100 text-orange-800'
                }`}
              >
                {job.severity}
              </span>
            </div>
            <h3 className="text-xs font-semibold text-slate-600 mt-0.5">{job.location}</h3>
          </div>

          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Workflow Sequence Steps */}
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">
              Standard Municipal Field Ops Protocol
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {workflowOrder.slice(1, 5).map((step, idx) => {
                const isCurrent = currentStatus === step;
                const isPassed = workflowOrder.indexOf(currentStatus) >= workflowOrder.indexOf(step);

                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => handleStatusChange(step)}
                    className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                      isCurrent
                        ? 'bg-cyan-600 text-white border-cyan-600 font-bold shadow-xs'
                        : isPassed
                        ? 'bg-cyan-50 border-cyan-200 text-cyan-900 font-semibold'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-[10px] opacity-75 font-mono">Stage 0{idx + 1}</div>
                    <div className="truncate">{step}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Job Overview Details */}
          <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-500">Problem:</span>
              <span className="font-semibold text-slate-800 text-right">{job.problem}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Assigned Team:</span>
              <span className="font-semibold text-slate-800">{job.team} (Lead: {job.teamLead})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Hotline Contact:</span>
              <span className="font-mono text-slate-800">{job.contact}</span>
            </div>
          </div>

          {/* Before & After Photo Evidence */}
          <div>
            <span className="text-xs font-bold text-slate-800 block mb-2">
              Excavation & Verification Evidence
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="text-[11px] font-semibold text-slate-500 block mb-1">
                  Before Repair (Site Arrival)
                </span>
                <div className="h-32 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center">
                  <img src={beforeImage} alt="Before" className="w-full h-full object-cover" />
                </div>
              </div>

              <div>
                <span className="text-[11px] font-semibold text-slate-500 block mb-1">
                  After Repair (Flange Sealed)
                </span>
                <div className="h-32 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center">
                  <img src={afterImage} alt="After" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>

          {/* Replacement Parts Used */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Parts Replaced & Specifications
            </label>
            <input
              type="text"
              value={partsInput}
              onChange={e => setPartsInput(e.target.value)}
              placeholder="e.g. 100mm EPDM Flange Gasket, 4x M16 Bolts"
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600"
            />
          </div>

          {/* Field Log Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Field Technician Repair Log
            </label>
            <textarea
              rows={3}
              value={repairNotes}
              onChange={e => setRepairNotes(e.target.value)}
              className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600 leading-relaxed"
            />
          </div>
        </div>

        {/* Modal Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
          >
            Cancel
          </button>

          <button
            onClick={handleCompleteFinal}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Complete Repair & Verify</span>
          </button>
        </div>
      </div>
    </div>
  );
};
