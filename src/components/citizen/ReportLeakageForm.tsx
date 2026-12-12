import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LeakageType, SeverityLevel } from '../../types';
import {
  MapPin,
  Camera,
  AlertCircle,
  FileCheck,
  Upload,
  CheckCircle2,
  Navigation,
  ArrowRight,
  ArrowLeft,
  X,
  Droplet,
  Info,
  Sparkles,
  Shield,
  Wrench,
} from 'lucide-react';

const SAMPLE_EVIDENCE_PRESETS = [
  {
    name: 'Roadside Pavement Leak',
    desc: 'Pressurized water bubbling from asphalt seam',
    svgData:
      'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23334155"/><path d="M50 200 Q200 180 350 200 L350 300 L50 300 Z" fill="%231e293b"/><circle cx="200" cy="190" r="35" fill="%2338bdf8" opacity="0.8"/><circle cx="200" cy="190" r="60" fill="%230284c7" opacity="0.4"/><path d="M195 190 Q200 130 205 190" stroke="%23e0f2fe" stroke-width="6" fill="none"/><text x="200" y="270" font-family="sans-serif" font-size="14" fill="%2394a3b8" text-anchor="middle">Evidence: Asphalt Joint Pipe Leak (Mira Road)</text></svg>',
  },
  {
    name: 'Exposed Main Pipe Rupture',
    desc: 'Underground conduit rupture pooling in trench',
    svgData:
      'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23475569"/><rect x="80" y="140" width="240" height="50" rx="6" fill="%230f172a"/><path d="M180 140 Q200 80 220 140" stroke="%2338bdf8" stroke-width="12" fill="none"/><ellipse cx="200" cy="220" rx="90" ry="25" fill="%230284c7" opacity="0.7"/><text x="200" y="275" font-family="sans-serif" font-size="14" fill="%23cbd5e1" text-anchor="middle">Evidence: 200mm Flange Fissure</text></svg>',
  },
  {
    name: 'Chamber Valve Leakage',
    desc: 'Gland seal failure leaking through inspection cover',
    svgData:
      'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%2364748b"/><circle cx="200" cy="150" r="80" fill="%231e293b" stroke="%2394a3b8" stroke-width="4"/><circle cx="200" cy="150" r="30" fill="%230284c7"/><path d="M200 150 L280 220" stroke="%2338bdf8" stroke-width="8"/><text x="200" y="270" font-family="sans-serif" font-size="14" fill="%23f1f5f9" text-anchor="middle">Evidence: Sluice Valve Chamber Seepage</text></svg>',
  },
];

export const ReportLeakageForm: React.FC = () => {
  const {
    currentUser,
    submitComplaint,
    navigateTo,
    loginAs,
    adminAssignVendor,
    setSelectedVendorTeam,
    addToast,
  } = useApp();

  const [currentStep, setCurrentStep] = useState(1);
  const [submittedComplaint, setSubmittedComplaint] = useState<any>(null);

  // Step 1: Location state
  const [area, setArea] = useState('Mira Road');
  const [address, setAddress] = useState('Sector 4, Near Shanti Nagar Gate 3');
  const [landmark, setLandmark] = useState('Opposite State Bank ATM');
  const [latitude, setLatitude] = useState(19.2812);
  const [longitude, setLongitude] = useState(72.8561);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  // Step 2: Leakage info state
  const [leakageType, setLeakageType] = useState<LeakageType>('Pipeline Leakage');
  const [severity, setSeverity] = useState<SeverityLevel>('High');
  const [description, setDescription] = useState(
    'Water is continuously leaking from an underground pipeline near the main road. The potable water has been pooling for the past 2 hours and is spilling across the pedestrian footpath.'
  );

  // Step 3: Evidence state
  const [imagePreview, setImagePreview] = useState<string>(SAMPLE_EVIDENCE_PRESETS[0].svgData);
  const [imageFileName, setImageFileName] = useState('leakage_evidence_photo.jpg');

  // Step 1 handlers
  const handleUseMyLocation = () => {
    setIsGettingLocation(true);
    setTimeout(() => {
      // Simulate real GPS location in Mira-Bhayandar zone
      setLatitude(19.2834);
      setLongitude(72.8592);
      setAddress('Current GPS: Shanti Park Circle, Mira Road');
      setLandmark('Near Ward 6 Municipal Office');
      setIsGettingLocation(false);
    }, 700);
  };

  const handleMiniMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Convert pixel to slight coordinate offsets
    const latDelta = (y / rect.height - 0.5) * 0.04;
    const lonDelta = (x / rect.width - 0.5) * 0.04;

    setLatitude(parseFloat((19.2812 - latDelta).toFixed(4)));
    setLongitude(parseFloat((72.8561 + lonDelta).toFixed(4)));
  };

  // Step 3 file handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFileName(file.name);
      const reader = new FileReader();
      reader.onload = ev => {
        if (ev.target?.result) {
          setImagePreview(ev.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Submission handler
  const handleSubmit = () => {
    const newReport = submitComplaint({
      userId: currentUser?.id || 'usr-1',
      userName: currentUser?.name || 'Vishal Yadav',
      userPhone: currentUser?.mobile || '+91 98201 88342',
      location: `${area} (${landmark})`,
      area,
      address,
      landmark,
      latitude,
      longitude,
      leakageType,
      severity,
      description,
      image: imagePreview,
      status: 'Submitted',
      source: 'Citizen',
      estimatedWaterLossPerHourLiters:
        severity === 'Critical' ? 4500 : severity === 'High' ? 1800 : severity === 'Medium' ? 700 : 250,
    });

    setSubmittedComplaint(newReport);
  };

  // Success view with clear, interactive end-to-end workflow bridge
  if (submittedComplaint) {
    const handleQuickAssignToVendor = (teamName: 'Team Alpha' | 'Team Beta') => {
      adminAssignVendor(
        submittedComplaint.id,
        teamName,
        'Within 24 Hours',
        `Assigned by Municipal Admin. Dispatched immediately to ${teamName} for urgent site resolution.`
      );
      loginAs('maintenance');
      setSelectedVendorTeam(teamName);
      addToast(
        `Dispatched to ${teamName}!`,
        `${submittedComplaint.id} has entered the ${teamName} execution queue.`,
        'success'
      );
      navigateTo('maintenance');
    };

    const handleGoToAdmin = () => {
      loginAs('admin');
      addToast('Switched to Admin Role', 'Opening Admin Dashboard to review new complaints.', 'info');
      navigateTo('admin-dashboard');
    };

    return (
      <div className="max-w-2xl mx-auto py-10 px-4">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 text-center animate-in zoom-in-95 duration-200">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 flex items-center justify-center mx-auto mb-4 shadow-xs">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full uppercase tracking-wider">
            Complaint Registered
          </span>

          <h2 className="text-2xl font-extrabold text-slate-900 mt-3 mb-2 tracking-tight">
            Leakage Report Successfully Submitted
          </h2>

          <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
            Report recorded by <strong>{submittedComplaint.userName}</strong>. It is now registered in the municipal database with status <span className="font-semibold text-amber-700">Submitted</span> and awaits Admin review.
          </p>

          {/* Complaint Details Card */}
          <div className="my-5 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-2 text-xs">
            <div className="flex justify-between items-center pb-2 border-b border-slate-200">
              <span className="text-slate-500 font-medium">Complaint ID</span>
              <span className="font-mono font-bold text-slate-900 text-sm bg-white px-2 py-0.5 rounded border border-slate-200">
                {submittedComplaint.id}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Citizen Reporter</span>
              <span className="font-semibold text-slate-800">{submittedComplaint.userName}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Location</span>
              <span className="font-medium text-slate-800">{submittedComplaint.location}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Severity</span>
              <span className="font-bold text-rose-600">{submittedComplaint.severity} Priority</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Current Phase</span>
              <span className="font-semibold text-amber-800 bg-amber-100 px-2 py-0.5 rounded text-[11px]">
                Phase 1: Submitted (Pending Admin Review)
              </span>
            </div>
          </div>

          {/* Interactive Workflow Guidance Bridge: Solves "User submits to Admin but not going to vendor / alpha clearly" */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-50/80 to-blue-50/60 border border-cyan-200 text-left mb-6">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-cyan-700" />
              <h4 className="text-xs font-bold text-slate-900">
                End-to-End Workflow: What Happens Next?
              </h4>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed mb-3">
              Per municipal protocol, this complaint does not go directly to field crews. It must first be <strong>reviewed by Admin</strong> and assigned to a vendor (e.g. <strong>Team Alpha</strong>). Choose your next action below:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {/* Option A: Admin Dashboard */}
              <button
                onClick={handleGoToAdmin}
                className="p-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-xs transition-all text-left flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                    <span className="flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-indigo-600" />
                      1. Go to Admin Desk
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Act as Admin Officer Dr. Kulkarni to review and assign to Team Alpha or Beta.
                  </p>
                </div>
                <span className="text-[10px] font-bold text-indigo-600 mt-2 block">
                  Open Admin Dashboard →
                </span>
              </button>

              {/* Option B: Fast-forward to Team Alpha */}
              <button
                onClick={() => handleQuickAssignToVendor('Team Alpha')}
                className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white transition-all text-left flex flex-col justify-between group shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-white">
                    <span className="flex items-center gap-1.5">
                      <Wrench className="w-3.5 h-3.5 text-cyan-400" />
                      2. Fast-Track to Team Alpha
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-[10px] text-slate-300 mt-1">
                    Instant 1-click assign to Team Alpha (Rapid Action) & switch to Vendor Desk.
                  </p>
                </div>
                <span className="text-[10px] font-bold text-cyan-400 mt-2 block">
                  Assign & Open Alpha Phase →
                </span>
              </button>
            </div>
          </div>

          {/* Citizen Options */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1 border-t border-slate-100">
            <button
              onClick={() => navigateTo('track-complaint', { complaintId: submittedComplaint.id })}
              className="w-full sm:w-auto px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5"
            >
              <span>View Live Progress Tracker</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                setSubmittedComplaint(null);
                setCurrentStep(1);
              }}
              className="w-full sm:w-auto px-4 py-2.5 text-xs text-slate-500 hover:text-slate-800"
            >
              Report Another Leak
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Report Water Leakage
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Help prevent municipal water loss by providing incident location, photo evidence, and severity.
        </p>
      </div>

      {/* 4-Step Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-slate-200 z-0" />
          <div
            className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-cyan-600 z-0 transition-all duration-300"
            style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
          />

          {[
            { num: 1, title: 'Location' },
            { num: 2, title: 'Details' },
            { num: 3, title: 'Evidence' },
            { num: 4, title: 'Review' },
          ].map(step => (
            <div key={step.num} className="relative z-10 flex flex-col items-center">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  currentStep >= step.num
                    ? 'bg-cyan-600 text-white ring-4 ring-cyan-100'
                    : 'bg-white border-2 border-slate-300 text-slate-500'
                }`}
              >
                {step.num}
              </div>
              <span
                className={`text-[11px] font-semibold mt-1.5 ${
                  currentStep >= step.num ? 'text-slate-900' : 'text-slate-400'
                }`}
              >
                {step.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Form Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
        {/* Step 1: Location */}
        {currentStep === 1 && (
          <div className="space-y-5 animate-in fade-in-50 duration-200">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-600" />
                Step 1: Pinpoint Leakage Location
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Accurate coordinates ensure rapid excavation and valve isolation by field crews.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleUseMyLocation}
                disabled={isGettingLocation}
                className="px-3.5 py-2 bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 text-cyan-800 text-xs font-semibold rounded-xl flex items-center gap-2 transition-colors"
              >
                <Navigation className={`w-3.5 h-3.5 ${isGettingLocation ? 'animate-spin' : ''}`} />
                {isGettingLocation ? 'Acquiring GPS...' : 'Use My GPS Location'}
              </button>
              <span className="text-xs text-slate-400">or click the map below to position marker</span>
            </div>

            {/* Interactive Location Picker Mini-Map */}
            <div
              onClick={handleMiniMapClick}
              className="relative h-44 w-full rounded-xl overflow-hidden border border-slate-300 bg-slate-100 cursor-crosshair group shadow-inner"
            >
              {/* Map background grid */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(#0284c7 1px, transparent 1px), linear-gradient(90deg, #0284c7 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />

              {/* Water pipelines overlay */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" opacity="0.6">
                <line x1="20" y1="50" x2="380" y2="70" stroke="#0284c7" strokeWidth="4" />
                <line x1="120" y1="20" x2="160" y2="160" stroke="#0284c7" strokeWidth="3" />
                <line x1="250" y1="30" x2="280" y2="160" stroke="#0284c7" strokeWidth="3" />
              </svg>

              {/* Pin marker */}
              <div
                className="absolute transform -translate-x-1/2 -translate-y-full transition-all pointer-events-none"
                style={{ left: '50%', top: '55%' }}
              >
                <div className="flex flex-col items-center">
                  <div className="px-2 py-0.5 bg-rose-600 text-white text-[10px] font-bold rounded-md shadow-md whitespace-nowrap mb-0.5 animate-bounce">
                    Target Leakage
                  </div>
                  <div className="w-5 h-5 rounded-full bg-rose-500 border-2 border-white shadow-md flex items-center justify-center text-white">
                    <Droplet className="w-3 h-3 fill-white" />
                  </div>
                </div>
              </div>

              <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur px-2.5 py-1 rounded-md text-[10px] font-mono text-slate-700 border border-slate-200">
                Lat: {latitude} | Long: {longitude}
              </div>

              <div className="absolute top-2 right-2 bg-slate-900/80 text-white px-2 py-0.5 rounded text-[10px] font-medium pointer-events-none">
                Click anywhere to adjust
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Municipal Ward / Area <span className="text-rose-500">*</span>
                </label>
                <select
                  value={area}
                  onChange={e => setArea(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600"
                >
                  <option value="Mira Road">Mira Road (East & West)</option>
                  <option value="Bhayandar East">Bhayandar East</option>
                  <option value="Bhayandar West">Bhayandar West</option>
                  <option value="Kashimira">Kashimira</option>
                  <option value="Dahisar">Dahisar Check Naka</option>
                  <option value="Borivali">Borivali Link Road</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Notable Landmark <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={landmark}
                  onChange={e => setLandmark(e.target.value)}
                  placeholder="e.g. Opposite State Bank ATM / Metro Pillar"
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Street Address / Crossroad <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="e.g. Sector 4, Near Shanti Nagar Gate 3"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600"
              />
            </div>
          </div>
        )}

        {/* Step 2: Leakage Details */}
        {currentStep === 2 && (
          <div className="space-y-5 animate-in fade-in-50 duration-200">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-cyan-600" />
                Step 2: Leakage Classification
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Categorizing the leak helps dispatch the appropriate pipe welding or valve crew.
              </p>
            </div>

            {/* Leakage Type Selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Leakage Type <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {(
                  [
                    'Pipeline Leakage',
                    'Roadside Leakage',
                    'Water Tank Leakage',
                    'Valve Leakage',
                    'Unknown',
                  ] as LeakageType[]
                ).map(t => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setLeakageType(t)}
                    className={`p-3 text-left rounded-xl border text-xs transition-colors ${
                      leakageType === t
                        ? 'border-cyan-600 bg-cyan-50/70 text-cyan-950 font-semibold ring-1 ring-cyan-600'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="font-semibold">{t}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Severity Level */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Estimated Severity <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {(['Low', 'Medium', 'High', 'Critical'] as SeverityLevel[]).map(sev => {
                  const colors = {
                    Low: 'border-emerald-300 text-emerald-800 bg-emerald-50/60',
                    Medium: 'border-amber-300 text-amber-800 bg-amber-50/60',
                    High: 'border-orange-300 text-orange-800 bg-orange-50/60',
                    Critical: 'border-rose-400 text-rose-800 bg-rose-50/60',
                  };
                  return (
                    <button
                      key={sev}
                      type="button"
                      onClick={() => setSeverity(sev)}
                      className={`p-2.5 text-center rounded-xl border text-xs font-medium transition-all ${
                        severity === sev
                          ? `${colors[sev]} ring-2 ring-slate-900 font-bold scale-[1.02]`
                          : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      {sev}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Description with quick templates */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Detailed Description <span className="text-rose-500">*</span>
                </label>
                <span className="text-[11px] text-slate-400">Min 20 characters</span>
              </div>
              <textarea
                rows={4}
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Water is continuously leaking from an underground pipeline near the main road..."
                className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600 leading-relaxed"
              />

              {/* Quick suggestion chips */}
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  Quick templates:
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setDescription(
                      'High-pressure water jet bursting through tarmac seam, flowing directly toward residential basement.'
                    )
                  }
                  className="px-2 py-0.5 text-[11px] bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md"
                >
                  Pressure Burst
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setDescription(
                      'Pavement pavers sinking and muddy potable water flowing continuously into storm drain.'
                    )
                  }
                  className="px-2 py-0.5 text-[11px] bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md"
                >
                  Subsurface Seepage
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setDescription(
                      'Sluice valve chamber overflowing with audible hissing vibration under iron manhole cover.'
                    )
                  }
                  className="px-2 py-0.5 text-[11px] bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md"
                >
                  Chamber Overflow
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Evidence Upload */}
        {currentStep === 3 && (
          <div className="space-y-5 animate-in fade-in-50 duration-200">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Camera className="w-4 h-4 text-cyan-600" />
                Step 3: Photographic Evidence
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Visual proof enables engineers to verify pipe diameter and pre-pack required gasket seals.
              </p>
            </div>

            {/* Upload Area / Dropzone */}
            <div className="border-2 border-dashed border-slate-300 hover:border-cyan-500 rounded-2xl p-6 text-center transition-colors bg-slate-50/50">
              <div className="w-12 h-12 rounded-full bg-cyan-50 text-cyan-700 flex items-center justify-center mx-auto mb-3">
                <Upload className="w-6 h-6" />
              </div>
              <p className="text-xs font-semibold text-slate-800">
                Drag and drop leakage photo here, or browse files
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">Supports PNG, JPG up to 10MB</p>

              <label className="mt-3.5 inline-block px-4 py-2 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl cursor-pointer shadow-2xs transition-colors">
                Browse Files
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Quick Presets for Demo */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-700">
                  Or pick a realistic demo photograph:
                </span>
                <span className="text-[11px] text-cyan-700 font-medium">Ready for evaluation</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SAMPLE_EVIDENCE_PRESETS.map((preset, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setImagePreview(preset.svgData);
                      setImageFileName(preset.name + '.jpg');
                    }}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                      imageFileName.includes(preset.name)
                        ? 'border-cyan-600 ring-2 ring-cyan-500/20 bg-cyan-50/30'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="h-20 w-full rounded-lg overflow-hidden bg-slate-200 mb-2">
                      <img
                        src={preset.svgData}
                        alt={preset.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-xs font-semibold text-slate-800 truncate">
                      {preset.name}
                    </div>
                    <div className="text-[10px] text-slate-500 line-clamp-1">{preset.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image Preview Box */}
            {imagePreview && (
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-200 bg-white shrink-0">
                    <img src={imagePreview} alt="Evidence preview" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-slate-800 block truncate max-w-xs">
                      {imageFileName}
                    </span>
                    <span className="text-[11px] text-emerald-600 flex items-center gap-1 font-medium">
                      <CheckCircle2 className="w-3 h-3" />
                      Evidence attached
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview('');
                    setImageFileName('');
                  }}
                  className="text-slate-400 hover:text-rose-600 p-1.5"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Review and Submit */}
        {currentStep === 4 && (
          <div className="space-y-5 animate-in fade-in-50 duration-200">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-cyan-600" />
                Step 4: Review Leakage Report
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Please verify the information before official municipal registry transmission.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 divide-y divide-slate-100 text-xs">
              <div className="p-3.5 flex justify-between">
                <span className="text-slate-500 font-medium">Location</span>
                <span className="font-semibold text-slate-800 text-right">
                  {area} · {landmark}
                </span>
              </div>
              <div className="p-3.5 flex justify-between">
                <span className="text-slate-500 font-medium">Address</span>
                <span className="text-slate-700 text-right">{address}</span>
              </div>
              <div className="p-3.5 flex justify-between">
                <span className="text-slate-500 font-medium">GPS Coordinates</span>
                <span className="font-mono text-cyan-800">
                  {latitude}° N, {longitude}° E
                </span>
              </div>
              <div className="p-3.5 flex justify-between">
                <span className="text-slate-500 font-medium">Leakage Type</span>
                <span className="font-semibold text-slate-800">{leakageType}</span>
              </div>
              <div className="p-3.5 flex justify-between items-center">
                <span className="text-slate-500 font-medium">Reported Severity</span>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                    severity === 'Critical'
                      ? 'bg-rose-100 text-rose-800'
                      : severity === 'High'
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {severity}
                </span>
              </div>
              <div className="p-3.5">
                <span className="text-slate-500 font-medium block mb-1">Description</span>
                <p className="text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200/60 leading-relaxed">
                  {description}
                </p>
              </div>
              {imagePreview && (
                <div className="p-3.5 flex items-center justify-between">
                  <span className="text-slate-500 font-medium">Evidence Photo</span>
                  <div className="w-10 h-10 rounded border border-slate-200 overflow-hidden">
                    <img src={imagePreview} alt="Evidence" className="w-full h-full object-cover" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-3 rounded-xl bg-cyan-50 border border-cyan-100 flex items-start gap-2.5 text-xs text-cyan-900">
              <Info className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
              <p>
                Once submitted, a unique tracking code (WL-2026-XXXX) will be assigned. The Mira-Bhayandar
                Water Authority dispatch team is monitored on a 24-hour SLA.
              </p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={() => setCurrentStep(prev => prev - 1)}
              className="px-4 py-2 border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {currentStep < 4 ? (
            <button
              type="button"
              onClick={() => setCurrentStep(prev => prev + 1)}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-md shadow-cyan-600/25 transition-all hover:scale-[1.02]"
            >
              <span>Submit Leakage Report</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
