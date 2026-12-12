export type UserRole = 'citizen' | 'admin' | 'maintenance';

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: UserRole;
  department?: string;
  avatar?: string;
  address?: string;
  reportsCount?: number;
  status: 'active' | 'suspended';
  createdAt: string;
}

export type LeakageType =
  | 'Pipeline Leakage'
  | 'Roadside Leakage'
  | 'Water Tank Leakage'
  | 'Valve Leakage'
  | 'Main Distribution Burst'
  | 'Unknown';

export type SeverityLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export type ComplaintStatus =
  | 'Submitted'
  | 'Admin Review'
  | 'Approved'
  | 'Vendor Assigned'
  | 'Accepted'
  | 'Team On The Way'
  | 'Repair In Progress'
  | 'Repair Completed'
  | 'Admin Verification'
  | 'Resolved'
  | 'Rejected'
  | 'Reopened'
  // Legacy aliases for backward compatibility
  | 'Pending'
  | 'Assigned'
  | 'In Progress'
  | 'Verified';

export interface RepairDetails {
  beforeImage?: string;
  afterImage?: string;
  repairNotes?: string;
  materialsUsed?: string;
  partsReplaced?: string[];
  completedAt?: string;
  completedBy?: string;
}

export interface VerificationDetails {
  verifiedAt?: string;
  verifiedBy?: string;
  remarks?: string;
}

export interface PreviousRepairRecord {
  beforeImage?: string;
  afterImage?: string;
  repairNotes?: string;
  materialsUsed?: string;
  partsReplaced?: string[];
  completedAt?: string;
  completedBy?: string;
  reopenedAt?: string;
  reopenReason?: string;
}

export interface Complaint {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  location: string;
  area: string;
  address: string;
  landmark: string;
  latitude: number;
  longitude: number;
  leakageType: LeakageType;
  severity: SeverityLevel;
  description: string;
  image?: string;
  status: ComplaintStatus;
  source: 'Citizen' | 'IoT Sensor' | 'Field Inspector';
  sensorId?: string;

  // Admin Review & Assignment
  adminRemark?: string;
  rejectionReason?: string;
  reopenReason?: string;
  assignedVendorId?: string;
  assignedTeam?: string;
  assignedTeamPhone?: string;
  assignedAt?: string;
  expectedRepairDate?: string;

  // Vendor Repair Details
  repairDetails?: RepairDetails;
  previousRepairs?: PreviousRepairRecord[];

  // Admin Verification
  verificationDetails?: VerificationDetails;

  estimatedWaterLossPerHourLiters: number;
  createdAt: string;
  updatedAt: string;
  timeline: {
    reportedAt?: string;
    submittedAt?: string;
    adminReviewAt?: string;
    approvedAt?: string;
    assignedAt?: string;
    acceptedAt?: string;
    teamOnTheWayAt?: string;
    inProgressAt?: string;
    repairCompletedAt?: string;
    adminVerificationAt?: string;
    verifiedAt?: string;
    resolvedAt?: string;
    rejectedAt?: string;
    reopenedAt?: string;
    expectedResolutionDate?: string;
    notes?: string;
  };
}

export interface VendorTeam {
  id: string;
  name: string;
  teamLead: string;
  phone: string;
  email: string;
  specialization: string;
  activeJobsCount: number;
}

export interface Sensor {
  id: string;
  sensorId: string;
  name: string;
  location: string;
  area: string;
  pipelineDiameterInches: number;
  type: 'Water Flow' | 'Acoustic Leakage' | 'Pressure Transducer';
  flowRate: number; // in L/min
  expectedFlowRate: number; // in L/min
  pressure: number; // in bar
  expectedPressure: number; // in bar
  temperature: number; // in °C
  batteryLevel: number; // percentage
  status: 'Normal' | 'Abnormal' | 'Critical Leak' | 'Offline';
  signalQuality: 'Strong' | 'Good' | 'Weak';
  lastUpdated: string;
  lastMaintenance: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  telemetryHistory: {
    time: string;
    flowRate: number;
    pressure: number;
  }[];
}

export interface Alert {
  id: string;
  sensorId?: string;
  complaintId?: string;
  type:
    | 'Abnormal Flow'
    | 'Leakage Detected'
    | 'Pressure Surge'
    | 'Sensor Offline'
    | 'Citizen Emergency'
    | 'Maintenance Overdue';
  severity: SeverityLevel;
  title: string;
  message: string;
  location: string;
  status: 'Active' | 'Investigating' | 'Resolved';
  createdAt: string;
  resolvedAt?: string;
  assignedTo?: string;
}

export interface MaintenanceJob {
  id: string;
  complaintId: string;
  jobCode: string;
  location: string;
  area: string;
  problem: string;
  leakageType: LeakageType;
  severity: SeverityLevel;
  team: string;
  teamLead: string;
  contact: string;
  status:
    | 'Vendor Assigned'
    | 'Accepted'
    | 'Team On The Way'
    | 'Repair In Progress'
    | 'Repair Completed'
    | 'Admin Verification'
    | 'Resolved'
    | 'Reopened'
    | 'Assigned'
    | 'Team Accepted'
    | 'On the Way'
    | 'Repair Started'
    | 'Verified'
    | 'Closed';
  assignedAt: string;
  expectedRepairDate?: string;
  adminRemark?: string;
  reopenReason?: string;
  citizenName?: string;
  citizenPhone?: string;
  address?: string;
  landmark?: string;
  latitude?: number;
  longitude?: number;
  leakagePhoto?: string;
  etaMinutes?: number;
  startedAt?: string;
  completedAt?: string;
  repairNotes?: string;
  materialsUsed?: string;
  beforeImage?: string;
  afterImage?: string;
  partsReplaced?: string[];
  waterSavedEstimateLiters?: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'critical' | 'alert' | 'success' | 'info';
  linkTarget?: string;
}

export interface AnalyticsSummary {
  activeLeakages: number;
  criticalAlerts: number;
  pendingComplaints: number;
  resolvedToday: number;
  waterLossEstimateHourlyLiters: number;
  sensorsOnlinePercentage: number;
  totalWaterSavedM3: number;
}
