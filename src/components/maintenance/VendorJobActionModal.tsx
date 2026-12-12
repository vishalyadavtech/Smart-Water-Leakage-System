import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Complaint } from '../../types';
import { SAMPLE_BEFORE_IMAGE, SAMPLE_AFTER_IMAGE } from '../../services/dataService';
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
  Truck,
  Sparkles,
  Phone,
  Calendar,
} from 'lucide-react';

interface VendorJobActionModalProps {
  complaint: Complaint;
  onClose: () => void;
}

export const VendorJobActionModal: React.FC<VendorJobActionModalProps> = ({
  complaint,
  onClose,
}) => {
  const {
    vendorAcceptJob,
    vendorStartTravel,
    vendorStartRepair,
    vendorCompleteRepair,
    navigateTo,
  } = useApp();

  // Repair Completion Form state
  const [beforeImage, setBeforeImage] = useState<string>(
    complaint.repairDetails?.beforeImage || SAMPLE_BEFORE_IMAGE
  );
  const [afterImage, setAfterImage] = useState<string>(
    complaint.repairDetails?.afterImage || SAMPLE_AFTER_IMAGE
  );
  const [repairNotes, setRepairNotes] = useState(
    complaint.repairDetails?.repairNotes ||
      'Excavated trench, identified hairline split along pipe flange seam. Replaced with heavy-duty EPDM flange gasket and torqued to 65 Nm. Leak isolated and hydrostatic pressure verified steady at 3.0 bar.'
  );
  const [materialsUsed, setMaterialsUsed] = useState(
    complaint.repairDetails?.materialsUsed ||
      '150mm EPDM Flange Gasket, 4x M16 Galvanized High-Torque Bolts, Teflon Sealing Cord'
  );
  const [partsList, setPartsList] = useState(
    complaint.repairDetails?.partsReplaced?.join(', ') ||
      '150mm EPDM Flange Gasket, 4x M16 Galvanized Bolts'
  );

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'before' | 'after'
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = ev => {
        if (ev.target?.result) {
          if (type === 'before') setBeforeImage(ev.target.result as string);
          else setAfterImage(ev.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAccept = () => {
    vendorAcceptJob(complaint.id);
  };

  const handleStartTravel = () => {
    vendorStartTravel(complaint.id);
  };

  const handleStartRepair = () => {
    vendorStartRepair(complaint.id, beforeImage);
  };

  const handleComplete = () => {
    if (!repairNotes.trim()) {
      alert('Please enter repair notes.');
      return;
    }
    vendorCompleteRepair(complaint.id, {
      beforeImage,
      afterImage,
      repairNotes: repairNotes.trim(),
      materialsUsed: materialsUsed.trim(),
      partsReplaced: partsList
        .split(',')
        .map(s => s.trim())
        .filter(Boolean),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-3xl overflow-hidden animate-in zoom-in-95 duration-150 my-6">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400 font-mono font-bold text-sm">
              <Wrench className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-white text-base">
                  {complaint.id}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/30 text-cyan-200 border border-cyan-400/30">
                  {complaint.status}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    complaint.severity === 'Critical'
                      ? 'bg-rose-500/30 text-rose-200 border border-rose-400/30'
                      : 'bg-amber-500/30 text-amber-200 border border-amber-400/30'
                  }`}
                >
                  {complaint.severity}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">{complaint.location}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Workflow Stepper Bar */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-3">
              Standard Vendor Dispatch Lifecycle
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {/* Step 1: Accept */}
              <button
                onClick={handleAccept}
                disabled={complaint.status !== 'Vendor Assigned'}
                className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                  complaint.status === 'Vendor Assigned'
                    ? 'bg-cyan-600 text-white border-cyan-600 font-bold shadow-xs hover:bg-cyan-500 cursor-pointer animate-pulse'
                    : complaint.status === 'Accepted' ||
                      complaint.status === 'Team On The Way' ||
                      complaint.status === 'Repair In Progress' ||
                      complaint.status === 'Repair Completed' ||
                      complaint.status === 'Resolved'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-semibold'
                    : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                }`}
              >
                <div className="text-[10px] opacity-75 font-mono">Stage 1</div>
                <div className="truncate flex items-center gap-1">
                  {complaint.status !== 'Vendor Assigned' && (
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 inline" />
                  )}
                  <span>1. Accept Job</span>
                </div>
              </button>

              {/* Step 2: Start Travel */}
              <button
                onClick={handleStartTravel}
                disabled={complaint.status !== 'Accepted'}
                className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                  complaint.status === 'Accepted'
                    ? 'bg-cyan-600 text-white border-cyan-600 font-bold shadow-xs hover:bg-cyan-500 cursor-pointer animate-pulse'
                    : complaint.status === 'Team On The Way' ||
                      complaint.status === 'Repair In Progress' ||
                      complaint.status === 'Repair Completed' ||
                      complaint.status === 'Resolved'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-semibold'
                    : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                }`}
              >
                <div className="text-[10px] opacity-75 font-mono">Stage 2</div>
                <div className="truncate flex items-center gap-1">
                  <Truck className="w-3 h-3 inline" />
                  <span>2. Start Travel</span>
                </div>
              </button>

              {/* Step 3: Start Repair */}
              <button
                onClick={handleStartRepair}
                disabled={complaint.status !== 'Team On The Way'}
                className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                  complaint.status === 'Team On The Way'
                    ? 'bg-cyan-600 text-white border-cyan-600 font-bold shadow-xs hover:bg-cyan-500 cursor-pointer animate-pulse'
                    : complaint.status === 'Repair In Progress' ||
                      complaint.status === 'Repair Completed' ||
                      complaint.status === 'Resolved'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-semibold'
                    : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                }`}
              >
                <div className="text-[10px] opacity-75 font-mono">Stage 3</div>
                <div className="truncate flex items-center gap-1">
                  <Wrench className="w-3 h-3 inline" />
                  <span>3. Start Repair</span>
                </div>
              </button>

              {/* Step 4: Complete */}
              <div
                className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                  complaint.status === 'Repair Completed' || complaint.status === 'Resolved'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-semibold'
                    : complaint.status === 'Repair In Progress'
                    ? 'bg-amber-50 border-amber-300 text-amber-900 font-bold'
                    : 'bg-slate-100 text-slate-400 border-slate-200'
                }`}
              >
                <div className="text-[10px] opacity-75 font-mono">Stage 4</div>
                <div className="truncate">4. Repair Completed</div>
              </div>
            </div>
          </div>

          {/* Location & Admin Remarks Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <span className="font-bold text-slate-800 block">Site Location:</span>
              <p className="text-slate-700 flex items-start gap-1.5">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span>
                  {complaint.address} (Landmark: {complaint.landmark})
                </span>
              </p>
              <div className="text-[11px] font-mono text-slate-500 pt-1">
                Coordinates: {complaint.latitude?.toFixed(4)}, {complaint.longitude?.toFixed(4)}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-cyan-50/60 border border-cyan-200 text-xs space-y-2">
              <span className="font-bold text-cyan-900 block">Municipal Work Order:</span>
              <p className="text-cyan-950">
                {complaint.adminRemark || 'Proceed with standard excavation and valve isolation protocol.'}
              </p>
              <div className="text-[11px] font-mono text-cyan-800 pt-1">
                Expected Completion: <strong>{complaint.expectedRepairDate || 'Within 24 Hours'}</strong>
              </div>
            </div>
          </div>

          {/* Citizen Problem Description & Photo */}
          <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800">Problem Description & Evidence:</span>
              <span className="text-slate-500 font-mono text-[11px]">
                Reported by {complaint.userName} ({complaint.userPhone})
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed">{complaint.description}</p>
            {complaint.image && (
              <div className="h-36 rounded-lg bg-slate-900 overflow-hidden border border-slate-200 w-full sm:w-64">
                <img src={complaint.image} alt="Leak photo" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Active Repair Protocol (Before & After Photo Upload, Materials, Notes) */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wrench className="w-4 h-4 text-cyan-600" />
                <h4 className="text-xs font-bold text-slate-900">
                  Field Repair Documentation & Completion Form
                </h4>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">
                Required for Admin Sign-off
              </span>
            </div>

            {/* Before and After Image Uploads */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Before Photo */}
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  1. Before-Repair Photograph:
                </label>
                <div className="h-32 rounded-xl bg-slate-100 overflow-hidden border border-slate-300 relative group">
                  <img
                    src={beforeImage}
                    alt="Before"
                    className="w-full h-full object-cover"
                  />
                  <label className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-semibold cursor-pointer transition-opacity">
                    <Upload className="w-4 h-4 mr-1.5" />
                    Upload Before Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={e => handleFileUpload(e, 'before')}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* After Photo */}
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  2. After-Repair Photograph (Fixed Pipe):
                </label>
                <div className="h-32 rounded-xl bg-slate-100 overflow-hidden border border-teal-300 relative group">
                  <img
                    src={afterImage}
                    alt="After"
                    className="w-full h-full object-cover"
                  />
                  <label className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-semibold cursor-pointer transition-opacity">
                    <Upload className="w-4 h-4 mr-1.5" />
                    Upload After Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={e => handleFileUpload(e, 'after')}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Materials Used */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Materials & Equipment Consumed:
              </label>
              <input
                type="text"
                value={materialsUsed}
                onChange={e => setMaterialsUsed(e.target.value)}
                placeholder="e.g. 150mm EPDM Flange Gasket, 4x M16 Galvanized Bolts"
                className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
              />
            </div>

            {/* Repair Notes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Field Repair Log & Test Results:
              </label>
              <textarea
                value={repairNotes}
                onChange={e => setRepairNotes(e.target.value)}
                rows={3}
                placeholder="Describe the leak cause, excavation depth, pipe replacement, and hydrostatic pressure testing results..."
                className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 leading-relaxed"
              />
            </div>

            {/* Complete Repair Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
              <span className="text-[11px] text-slate-500">
                Marking repair complete moves ticket to <strong>Admin Pending Verification</strong>.
              </span>

              <button
                onClick={handleComplete}
                className="w-full sm:w-auto px-6 py-2.5 bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Mark Repair Completed</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
          <span className="text-slate-500 font-mono">
            {complaint.id} · Assigned to {complaint.assignedTeam}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-xl transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
