import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserRole,
  Complaint,
  Sensor,
  Alert,
  MaintenanceJob,
  NotificationItem,
  AnalyticsSummary,
  ComplaintStatus,
} from '../types';
import {
  DEMO_USERS,
  INITIAL_COMPLAINTS,
  INITIAL_SENSORS,
  INITIAL_ALERTS,
  INITIAL_MAINTENANCE_JOBS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ANALYTICS,
  VENDOR_TEAMS,
  SAMPLE_BEFORE_IMAGE,
} from '../services/dataService';

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

interface AppContextType {
  currentUser: User | null;
  currentRole: UserRole;
  currentView: string;
  viewParams: Record<string, any>;
  complaints: Complaint[];
  sensors: Sensor[];
  alerts: Alert[];
  maintenanceJobs: MaintenanceJob[];
  notifications: NotificationItem[];
  users: User[];
  analytics: AnalyticsSummary;
  toasts: ToastMessage[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  // Auth methods
  loginAs: (role: UserRole) => void;
  loginWithCredentials: (email: string, pass: string) => boolean;
  logout: () => void;
  updateCurrentUserProfile: (profile: Partial<User>) => void;
  // Navigation
  navigateTo: (view: string, params?: Record<string, any>) => void;
  // Actions
  submitComplaint: (data: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt' | 'timeline'> & { timeline?: any }) => Complaint;
  updateComplaintStatus: (id: string, status: ComplaintStatus, notes?: string) => void;
  assignTeamToComplaint: (complaintId: string, team: string, teamLeadPhone?: string) => void;
  updateMaintenanceJob: (jobId: string, status: MaintenanceJob['status'], updates?: Partial<MaintenanceJob>) => void;
  // Complete Workflow Actions
  adminApproveComplaint: (complaintId: string, adminRemark?: string, expectedRepairDate?: string) => void;
  adminRejectComplaint: (complaintId: string, reason: string) => void;
  adminAssignVendor: (complaintId: string, vendorTeamName: string, expectedRepairDate?: string, adminRemark?: string) => void;
  vendorAcceptJob: (jobIdOrComplaintId: string) => void;
  vendorStartTravel: (jobIdOrComplaintId: string) => void;
  vendorStartRepair: (jobIdOrComplaintId: string, beforeImage?: string) => void;
  vendorCompleteRepair: (jobIdOrComplaintId: string, details: { beforeImage?: string; afterImage: string; repairNotes: string; materialsUsed: string; partsReplaced?: string[] }) => void;
  adminVerifyAndClose: (complaintId: string, remarks?: string) => void;
  adminReopenComplaint: (complaintId: string, reopenReason: string) => void;
  selectedVendorTeam: string;
  setSelectedVendorTeam: (team: string) => void;
  resolveAlert: (alertId: string) => void;
  recalibrateSensor: (sensorId: string) => void;
  triggerEmergencyValveShutoff: (sensorId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  simulateBurstAlert: () => void;
  addToast: (title: string, message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
  resetAllDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY_PREFIX = 'aquaguard_v1_';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load from local storage or defaults
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'user');
    return saved ? JSON.parse(saved) : null;
  });

  const [currentRole, setCurrentRole] = useState<UserRole>(() => {
    return currentUser ? currentUser.role : 'citizen';
  });

  const [currentView, setCurrentView] = useState<string>(() => {
    return currentUser ? (currentUser.role === 'citizen' ? 'citizen-dashboard' : currentUser.role === 'admin' ? 'admin-dashboard' : 'maintenance') : 'landing';
  });

  const [viewParams, setViewParams] = useState<Record<string, any>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const [complaints, setComplaints] = useState<Complaint[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'complaints');
    return saved ? JSON.parse(saved) : INITIAL_COMPLAINTS;
  });

  const [sensors, setSensors] = useState<Sensor[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'sensors');
    return saved ? JSON.parse(saved) : INITIAL_SENSORS;
  });

  const [alerts, setAlerts] = useState<Alert[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'alerts');
    return saved ? JSON.parse(saved) : INITIAL_ALERTS;
  });

  const [maintenanceJobs, setMaintenanceJobs] = useState<MaintenanceJob[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'jobs');
    return saved ? JSON.parse(saved) : INITIAL_MAINTENANCE_JOBS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'users');
    return saved ? JSON.parse(saved) : DEMO_USERS;
  });

  const [analytics, setAnalytics] = useState<AnalyticsSummary>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PREFIX + 'analytics');
    return saved ? JSON.parse(saved) : INITIAL_ANALYTICS;
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'complaints', JSON.stringify(complaints));
  }, [complaints]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'sensors', JSON.stringify(sensors));
  }, [sensors]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'alerts', JSON.stringify(alerts));
  }, [alerts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'jobs', JSON.stringify(maintenanceJobs));
  }, [maintenanceJobs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PREFIX + 'user', JSON.stringify(currentUser));
  }, [currentUser]);

  // Recalculate dynamic analytics counts
  useEffect(() => {
    const activeComplaints = complaints.filter(c => c.status !== 'Resolved' && c.status !== 'Rejected').length;
    const critAlerts = alerts.filter(a => a.severity === 'Critical' && a.status === 'Active').length;
    const pendingCount = complaints.filter(c => c.status === 'Pending').length;
    const resolvedTodayCount = complaints.filter(c => c.status === 'Resolved').length + 26; // base historical + recent
    const onlineSensors = sensors.filter(s => s.status !== 'Offline').length;
    const onlinePercentage = Math.round((onlineSensors / sensors.length) * 100);

    const hourlyLoss = complaints
      .filter(c => c.status !== 'Resolved' && c.status !== 'Rejected')
      .reduce((sum, c) => sum + (c.estimatedWaterLossPerHourLiters || 0), 0);

    setAnalytics(prev => ({
      ...prev,
      activeLeakages: activeComplaints,
      criticalAlerts: critAlerts,
      pendingComplaints: pendingCount,
      resolvedToday: resolvedTodayCount,
      waterLossEstimateHourlyLiters: hourlyLoss,
      sensorsOnlinePercentage: onlinePercentage,
    }));
  }, [complaints, alerts, sensors]);

  const addToast = (title: string, message: string, type: ToastMessage['type'] = 'info') => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6);
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const loginAs = (role: UserRole) => {
    const matched = users.find(u => u.role === role) || DEMO_USERS.find(u => u.role === role) || DEMO_USERS[0];
    setCurrentUser(matched);
    setCurrentRole(role);
    if (role === 'citizen') {
      setCurrentView('citizen-dashboard');
    } else if (role === 'admin') {
      setCurrentView('admin-dashboard');
    } else {
      setCurrentView('maintenance');
    }
    addToast('Logged in as ' + matched.name, `Role: ${role.toUpperCase()} access granted.`, 'success');
  };

  const loginWithCredentials = (email: string, pass: string): boolean => {
    const normalized = email.trim().toLowerCase();
    const matched = users.find(u => u.email.toLowerCase() === normalized);
    if (!matched) {
      // Check default demo credentials
      if (normalized === 'citizen@aquaguard.com' && pass === 'citizen123') {
        loginAs('citizen');
        return true;
      }
      if (normalized === 'admin@aquaguard.com' && pass === 'admin123') {
        loginAs('admin');
        return true;
      }
      if (normalized === 'vendor@aquaguard.com' && pass === 'vendor123') {
        loginAs('maintenance');
        return true;
      }
      return false;
    }
    setCurrentUser(matched);
    setCurrentRole(matched.role);
    if (matched.role === 'citizen') setCurrentView('citizen-dashboard');
    else if (matched.role === 'admin') setCurrentView('admin-dashboard');
    else setCurrentView('maintenance');
    addToast('Welcome back, ' + matched.name, 'Signed in successfully.', 'success');
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentView('landing');
    localStorage.removeItem(STORAGE_KEY_PREFIX + 'user');
    addToast('Logged Out', 'You have been safely signed out.', 'info');
  };

  const updateCurrentUserProfile = (profile: Partial<User>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...profile };
    setCurrentUser(updated);
    setUsers(prev => prev.map(u => (u.id === updated.id ? updated : u)));
    addToast('Profile Updated', 'Your contact details have been saved.', 'success');
  };

  const navigateTo = (view: string, params: Record<string, any> = {}) => {
    setCurrentView(view);
    setViewParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitComplaint = (
    data: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt' | 'timeline'> & { timeline?: any }
  ): Complaint => {
    const year = new Date().getFullYear();
    const randomSeq = Math.floor(1000 + Math.random() * 9000);
    const newId = `WL-${year}-${randomSeq}`;
    const nowIso = new Date().toISOString();
    const dateFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newComplaint: Complaint = {
      ...data,
      id: newId,
      createdAt: nowIso,
      updatedAt: nowIso,
      status: 'Submitted',
      timeline: {
        submittedAt: dateFormatted,
        reportedAt: dateFormatted,
        expectedResolutionDate: 'Within 24 Hours',
        notes: 'Complaint logged into municipal portal. Awaiting review in Admin New Complaints.',
      },
    };

    setComplaints(prev => [newComplaint, ...prev]);

    // Also create a notification
    const newNotif: NotificationItem = {
      id: 'notif-' + Date.now(),
      title: 'New Leakage Report: ' + newComplaint.location,
      message: `${newComplaint.leakageType} (${newComplaint.severity} priority) submitted by ${newComplaint.userName}.`,
      time: 'Just now',
      read: false,
      type: newComplaint.severity === 'Critical' ? 'critical' : 'info',
      linkTarget: 'complaints',
    };
    setNotifications(prev => [newNotif, ...prev]);

    // If critical or high, create an alert automatically
    if (newComplaint.severity === 'Critical' || newComplaint.severity === 'High') {
      const newAlert: Alert = {
        id: 'alt-' + Date.now(),
        complaintId: newId,
        type: 'Citizen Emergency',
        severity: newComplaint.severity,
        title: `Citizen Alert: ${newComplaint.leakageType}`,
        message: `${newComplaint.description.slice(0, 80)}... Location: ${newComplaint.location}`,
        location: newComplaint.location,
        status: 'Active',
        createdAt: 'Just now',
      };
      setAlerts(prev => [newAlert, ...prev]);
    }

    addToast(
      'Report Submitted Successfully',
      `Complaint ID: ${newId}. Ward municipal engineers notified.`,
      'success'
    );

    return newComplaint;
  };

  const updateComplaintStatus = (id: string, status: ComplaintStatus, notes?: string) => {
    const nowFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    setComplaints(prev =>
      prev.map(c => {
        if (c.id !== id) return c;
        const updatedTimeline = { ...c.timeline };
        if (status === 'Verified') updatedTimeline.verifiedAt = nowFormatted;
        if (status === 'Assigned') updatedTimeline.assignedAt = nowFormatted;
        if (status === 'In Progress') updatedTimeline.inProgressAt = nowFormatted;
        if (status === 'Resolved') updatedTimeline.resolvedAt = nowFormatted;
        if (status === 'Rejected') updatedTimeline.rejectedAt = nowFormatted;
        if (notes) updatedTimeline.notes = notes;

        return {
          ...c,
          status,
          updatedAt: new Date().toISOString(),
          timeline: updatedTimeline,
        };
      })
    );

    addToast('Complaint Updated', `${id} status changed to ${status}`, 'info');
  };

  const assignTeamToComplaint = (complaintId: string, team: string, teamLeadPhone = '+91 98205 11984') => {
    const nowFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const targetComplaint = complaints.find(c => c.id === complaintId);

    setComplaints(prev =>
      prev.map(c => {
        if (c.id !== complaintId) return c;
        return {
          ...c,
          status: 'Assigned',
          assignedTeam: team,
          assignedTeamPhone: teamLeadPhone,
          updatedAt: new Date().toISOString(),
          timeline: {
            ...c.timeline,
            assignedAt: nowFormatted,
            notes: `Assigned to ${team}. Deployment order authorized.`,
          },
        };
      })
    );

    // Create or update maintenance job
    if (targetComplaint) {
      const existingJob = maintenanceJobs.find(j => j.complaintId === complaintId);
      if (!existingJob) {
        const newJob: MaintenanceJob = {
          id: 'job-' + Date.now(),
          complaintId,
          jobCode: 'MBMC-JOB-' + Math.floor(100 + Math.random() * 900),
          location: targetComplaint.location,
          area: targetComplaint.area,
          problem: targetComplaint.description,
          leakageType: targetComplaint.leakageType,
          severity: targetComplaint.severity,
          team,
          teamLead: team.includes('Alpha') ? 'Anil Jadhav' : team.includes('Beta') ? 'Vikram Sethi' : 'Pradeep Salvi',
          contact: teamLeadPhone,
          status: 'Assigned',
          assignedAt: nowFormatted,
          etaMinutes: 30,
        };
        setMaintenanceJobs(prev => [newJob, ...prev]);
      }
    }

    addToast('Crew Dispatched', `Complaint ${complaintId} assigned to ${team}`, 'success');
  };

  const updateMaintenanceJob = (
    jobId: string,
    status: MaintenanceJob['status'],
    updates: Partial<MaintenanceJob> = {}
  ) => {
    const nowFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    let targetComplaintId = '';

    setMaintenanceJobs(prev =>
      prev.map(j => {
        if (j.id !== jobId) return j;
        targetComplaintId = j.complaintId;
        const updated = { ...j, status, ...updates };
        if (status === 'Repair Started' && !updated.startedAt) {
          updated.startedAt = nowFormatted;
        }
        if ((status === 'Repair Completed' || status === 'Closed' || status === 'Verified') && !updated.completedAt) {
          updated.completedAt = nowFormatted;
        }
        return updated;
      })
    );

    // Sync complaint status
    if (targetComplaintId) {
      if (status === 'Repair Started') {
        updateComplaintStatus(targetComplaintId, 'In Progress', updates.repairNotes);
      } else if (status === 'Repair Completed' || status === 'Verified' || status === 'Closed') {
        updateComplaintStatus(targetComplaintId, 'Resolved', updates.repairNotes || 'Repair verified by field crew.');
      }
    }

    addToast('Maintenance Status Updated', `Job marked as "${status}"`, 'info');
  };

  const resolveAlert = (alertId: string) => {
    const nowFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    setAlerts(prev =>
      prev.map(a => (a.id === alertId ? { ...a, status: 'Resolved', resolvedAt: nowFormatted } : a))
    );
    addToast('Alert Cleared', 'Alert marked as resolved.', 'success');
  };

  const recalibrateSensor = (sensorId: string) => {
    setSensors(prev =>
      prev.map(s => {
        if (s.sensorId !== sensorId) return s;
        return {
          ...s,
          flowRate: s.expectedFlowRate,
          pressure: s.expectedPressure,
          status: 'Normal',
          lastUpdated: 'Just now',
          telemetryHistory: [
            ...s.telemetryHistory,
            { time: 'Now', flowRate: s.expectedFlowRate, pressure: s.expectedPressure },
          ],
        };
      })
    );
    addToast('Sensor Recalibrated', `Sensor ${sensorId} telemetry aligned to expected baseline.`, 'success');
  };

  const triggerEmergencyValveShutoff = (sensorId: string) => {
    setSensors(prev =>
      prev.map(s => {
        if (s.sensorId !== sensorId) return s;
        return {
          ...s,
          flowRate: 0,
          pressure: 0.2,
          status: 'Normal',
          lastUpdated: 'Shutoff active',
        };
      })
    );
    addToast('Emergency Shutoff Activated', `Isolation valve on sector ${sensorId} closed to isolate pipeline break.`, 'warning');
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    addToast('Notifications Cleared', 'All notifications marked as read', 'info');
  };

  const simulateBurstAlert = () => {
    const newSensorAlert: Alert = {
      id: 'alt-' + Date.now(),
      sensorId: 'FS-1024',
      type: 'Pressure Surge',
      severity: 'Critical',
      title: 'Sudden Pipeline Rupture Alert!',
      message: 'Sudden pressure drop of 2.1 bar detected at Mira Road Sector 4 Feeder. Emergency valve isolation recommended.',
      location: 'Mira Road Sector 4 Main Junction',
      status: 'Active',
      createdAt: 'Just now',
    };

    setAlerts(prev => [newSensorAlert, ...prev]);

    setSensors(prev =>
      prev.map(s => {
        if (s.sensorId === 'FS-1024') {
          return {
            ...s,
            flowRate: 88.5,
            pressure: 0.8,
            status: 'Critical Leak',
            lastUpdated: '1s ago',
          };
        }
        return s;
      })
    );

    const newNotif: NotificationItem = {
      id: 'notif-' + Date.now(),
      title: 'EMERGENCY: Sudden Pressure Drop',
      message: 'Sensor FS-1024 triggered Critical Pipe Rupture threshold.',
      time: 'Just now',
      read: false,
      type: 'critical',
      linkTarget: 'sensors',
    };
    setNotifications(prev => [newNotif, ...prev]);

    addToast('CRITICAL ALERT DETECTED', 'Sensor FS-1024 triggered burst alert! Open Alert Center to dispatch.', 'error');
  };

  const [selectedVendorTeam, setSelectedVendorTeam] = useState<string>('Team Alpha');

  // Complete Workflow Actions
  const adminApproveComplaint = (
    complaintId: string,
    adminRemark?: string,
    expectedRepairDate?: string
  ) => {
    const nowFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    setComplaints(prev =>
      prev.map(c => {
        if (c.id !== complaintId) return c;
        return {
          ...c,
          status: 'Approved',
          adminRemark: adminRemark || c.adminRemark || 'Reviewed and approved by Municipal Ward Engineer.',
          expectedRepairDate: expectedRepairDate || c.expectedRepairDate || 'Within 24 Hours',
          updatedAt: new Date().toISOString(),
          timeline: {
            ...c.timeline,
            approvedAt: nowFormatted,
            adminReviewAt: c.timeline.adminReviewAt || nowFormatted,
            expectedResolutionDate: expectedRepairDate || c.timeline.expectedResolutionDate || 'Within 24 Hours',
            notes: adminRemark
              ? `Approved: ${adminRemark}`
              : 'Complaint verified and approved. Ready for vendor allocation.',
          },
        };
      })
    );

    addToast('Complaint Approved', `${complaintId} has been approved. You can now assign a vendor.`, 'success');
  };

  const adminRejectComplaint = (complaintId: string, reason: string) => {
    const nowFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    setComplaints(prev =>
      prev.map(c => {
        if (c.id !== complaintId) return c;
        return {
          ...c,
          status: 'Rejected',
          rejectionReason: reason,
          updatedAt: new Date().toISOString(),
          timeline: {
            ...c.timeline,
            rejectedAt: nowFormatted,
            adminReviewAt: c.timeline.adminReviewAt || nowFormatted,
            notes: `Rejected by Admin: ${reason}`,
          },
        };
      })
    );

    const newNotif: NotificationItem = {
      id: 'notif-' + Date.now(),
      title: `Complaint ${complaintId} Rejected`,
      message: `Reason: ${reason}`,
      time: 'Just now',
      read: false,
      type: 'alert',
      linkTarget: 'track-complaint',
    };
    setNotifications(prev => [newNotif, ...prev]);

    addToast('Complaint Rejected', `${complaintId} marked as Rejected. Reason recorded.`, 'info');
  };

  const adminAssignVendor = (
    complaintId: string,
    vendorTeamName: string,
    expectedRepairDate?: string,
    adminRemark?: string
  ) => {
    const nowFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const targetComplaint = complaints.find(c => c.id === complaintId);
    const targetVendor = VENDOR_TEAMS.find(v => v.name === vendorTeamName) || VENDOR_TEAMS[0];

    setComplaints(prev =>
      prev.map(c => {
        if (c.id !== complaintId) return c;
        return {
          ...c,
          status: 'Vendor Assigned',
          assignedVendorId: targetVendor.id,
          assignedTeam: targetVendor.name,
          assignedTeamPhone: targetVendor.phone,
          adminRemark: adminRemark || c.adminRemark,
          expectedRepairDate: expectedRepairDate || c.expectedRepairDate || 'Within 24 Hours',
          assignedAt: nowFormatted,
          updatedAt: new Date().toISOString(),
          timeline: {
            ...c.timeline,
            assignedAt: nowFormatted,
            expectedResolutionDate: expectedRepairDate || c.timeline.expectedResolutionDate || 'Within 24 Hours',
            notes: `Assigned to ${targetVendor.name}. Expected completion: ${expectedRepairDate || 'Within 24 Hours'}.`,
          },
        };
      })
    );

    // Sync or create corresponding Maintenance Job
    if (targetComplaint) {
      const existingJob = maintenanceJobs.find(j => j.complaintId === complaintId);
      if (existingJob) {
        setMaintenanceJobs(prev =>
          prev.map(j =>
            j.complaintId === complaintId
              ? {
                  ...j,
                  team: targetVendor.name,
                  teamLead: targetVendor.teamLead,
                  contact: targetVendor.phone,
                  status: 'Assigned',
                  assignedAt: nowFormatted,
                }
              : j
          )
        );
      } else {
        const newJob: MaintenanceJob = {
          id: 'job-' + Date.now(),
          complaintId,
          jobCode: 'MBMC-JOB-' + Math.floor(100 + Math.random() * 900),
          location: targetComplaint.location,
          area: targetComplaint.area,
          problem: targetComplaint.description,
          leakageType: targetComplaint.leakageType,
          severity: targetComplaint.severity,
          team: targetVendor.name,
          teamLead: targetVendor.teamLead,
          contact: targetVendor.phone,
          status: 'Assigned',
          assignedAt: nowFormatted,
          etaMinutes: 30,
        };
        setMaintenanceJobs(prev => [newJob, ...prev]);
      }
    }

    // Notify vendor
    const newNotif: NotificationItem = {
      id: 'notif-' + Date.now(),
      title: `New Job Assigned: ${complaintId}`,
      message: `${targetComplaint?.leakageType || 'Leakage'} at ${targetComplaint?.location || 'Location'} assigned to ${targetVendor.name}.`,
      time: 'Just now',
      read: false,
      type: 'info',
      linkTarget: 'maintenance',
    };
    setNotifications(prev => [newNotif, ...prev]);

    addToast('Vendor Assigned', `${complaintId} assigned to ${targetVendor.name}. Visible in vendor dashboard.`, 'success');
  };

  const vendorAcceptJob = (jobIdOrComplaintId: string) => {
    const nowFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const isJobId = jobIdOrComplaintId.startsWith('job-');
    const targetCompId = isJobId
      ? maintenanceJobs.find(j => j.id === jobIdOrComplaintId)?.complaintId
      : jobIdOrComplaintId;

    if (targetCompId) {
      setComplaints(prev =>
        prev.map(c => {
          if (c.id !== targetCompId) return c;
          return {
            ...c,
            status: 'Accepted',
            updatedAt: new Date().toISOString(),
            timeline: {
              ...c.timeline,
              acceptedAt: nowFormatted,
              notes: `Vendor accepted work order. Preparing field equipment.`,
            },
          };
        })
      );
    }

    setMaintenanceJobs(prev =>
      prev.map(j => {
        if (j.id === jobIdOrComplaintId || j.complaintId === jobIdOrComplaintId) {
          return { ...j, status: 'Team Accepted' };
        }
        return j;
      })
    );

    addToast('Job Accepted', `Work order acknowledged. Status updated to Accepted.`, 'success');
  };

  const vendorStartTravel = (jobIdOrComplaintId: string) => {
    const nowFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const isJobId = jobIdOrComplaintId.startsWith('job-');
    const targetCompId = isJobId
      ? maintenanceJobs.find(j => j.id === jobIdOrComplaintId)?.complaintId
      : jobIdOrComplaintId;

    if (targetCompId) {
      setComplaints(prev =>
        prev.map(c => {
          if (c.id !== targetCompId) return c;
          return {
            ...c,
            status: 'Team On The Way',
            updatedAt: new Date().toISOString(),
            timeline: {
              ...c.timeline,
              teamOnTheWayAt: nowFormatted,
              notes: `Maintenance crew in transit to site with utility repair van.`,
            },
          };
        })
      );
    }

    setMaintenanceJobs(prev =>
      prev.map(j => {
        if (j.id === jobIdOrComplaintId || j.complaintId === jobIdOrComplaintId) {
          return { ...j, status: 'On the Way' };
        }
        return j;
      })
    );

    addToast('En Route', `Crew is on the way to site. Real-time ETA broadcasted.`, 'info');
  };

  const vendorStartRepair = (jobIdOrComplaintId: string, beforeImage?: string) => {
    const nowFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const isJobId = jobIdOrComplaintId.startsWith('job-');
    const targetCompId = isJobId
      ? maintenanceJobs.find(j => j.id === jobIdOrComplaintId)?.complaintId
      : jobIdOrComplaintId;

    if (targetCompId) {
      setComplaints(prev =>
        prev.map(c => {
          if (c.id !== targetCompId) return c;
          return {
            ...c,
            status: 'Repair In Progress',
            repairDetails: {
              ...c.repairDetails,
              beforeImage: beforeImage || c.repairDetails?.beforeImage || SAMPLE_BEFORE_IMAGE,
            },
            updatedAt: new Date().toISOString(),
            timeline: {
              ...c.timeline,
              inProgressAt: nowFormatted,
              notes: `Excavation and pipe isolation started on site.`,
            },
          };
        })
      );
    }

    setMaintenanceJobs(prev =>
      prev.map(j => {
        if (j.id === jobIdOrComplaintId || j.complaintId === jobIdOrComplaintId) {
          return {
            ...j,
            status: 'Repair Started',
            startedAt: j.startedAt || nowFormatted,
            beforeImage: beforeImage || j.beforeImage || SAMPLE_BEFORE_IMAGE,
          };
        }
        return j;
      })
    );

    addToast('Repair Started', `Job marked as Repair In Progress.`, 'info');
  };

  const vendorCompleteRepair = (
    jobIdOrComplaintId: string,
    details: {
      beforeImage?: string;
      afterImage: string;
      repairNotes: string;
      materialsUsed: string;
      partsReplaced?: string[];
    }
  ) => {
    const nowFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const isJobId = jobIdOrComplaintId.startsWith('job-');
    const targetCompId = isJobId
      ? maintenanceJobs.find(j => j.id === jobIdOrComplaintId)?.complaintId
      : jobIdOrComplaintId;

    if (targetCompId) {
      setComplaints(prev =>
        prev.map(c => {
          if (c.id !== targetCompId) return c;
          return {
            ...c,
            status: 'Repair Completed',
            repairDetails: {
              beforeImage: details.beforeImage || c.repairDetails?.beforeImage || SAMPLE_BEFORE_IMAGE,
              afterImage: details.afterImage,
              repairNotes: details.repairNotes,
              materialsUsed: details.materialsUsed,
              partsReplaced: details.partsReplaced || ['Flange Gasket', 'Fastener Clamps'],
              completedAt: nowFormatted,
              completedBy: c.assignedTeam || 'Vendor Field Crew',
            },
            updatedAt: new Date().toISOString(),
            timeline: {
              ...c.timeline,
              repairCompletedAt: nowFormatted,
              adminVerificationAt: 'Pending Verification by Admin',
              notes: `Vendor finished work: ${details.repairNotes}. Submitted for Admin Verification.`,
            },
          };
        })
      );
    }

    setMaintenanceJobs(prev =>
      prev.map(j => {
        if (j.id === jobIdOrComplaintId || j.complaintId === jobIdOrComplaintId) {
          return {
            ...j,
            status: 'Repair Completed',
            completedAt: nowFormatted,
            beforeImage: details.beforeImage || j.beforeImage,
            afterImage: details.afterImage,
            repairNotes: details.repairNotes,
            materialsUsed: details.materialsUsed,
          };
        }
        return j;
      })
    );

    // Notify Admin
    const newNotif: NotificationItem = {
      id: 'notif-' + Date.now(),
      title: `Repair Completed: ${targetCompId}`,
      message: `Vendor submitted repair notes and photo evidence. Awaiting Admin Verification.`,
      time: 'Just now',
      read: false,
      type: 'info',
      linkTarget: 'admin-dashboard',
    };
    setNotifications(prev => [newNotif, ...prev]);

    addToast('Repair Completed', `${targetCompId} marked as Repair Completed. Moved to Admin Pending Verification.`, 'success');
  };

  const adminVerifyAndClose = (complaintId: string, remarks?: string) => {
    const nowFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    setComplaints(prev =>
      prev.map(c => {
        if (c.id !== complaintId) return c;
        return {
          ...c,
          status: 'Resolved',
          verificationDetails: {
            verifiedAt: nowFormatted,
            verifiedBy: currentUser?.name || 'Municipal Ward Engineer',
            remarks: remarks || 'Repairs inspected, pressure testing nominal, site backfilled.',
          },
          updatedAt: new Date().toISOString(),
          timeline: {
            ...c.timeline,
            verifiedAt: nowFormatted,
            resolvedAt: nowFormatted,
            notes: remarks
              ? `Verified & Resolved: ${remarks}`
              : 'Repair verified and signed off by Municipal Authority. Ticket closed.',
          },
        };
      })
    );

    setMaintenanceJobs(prev =>
      prev.map(j => {
        if (j.complaintId === complaintId) {
          return { ...j, status: 'Closed', completedAt: j.completedAt || nowFormatted };
        }
        return j;
      })
    );

    // Notify citizen
    const newNotif: NotificationItem = {
      id: 'notif-' + Date.now(),
      title: `Complaint ${complaintId} Resolved`,
      message: `Your leakage report has been verified and fully resolved. Thank you for helping save water!`,
      time: 'Just now',
      read: false,
      type: 'success',
      linkTarget: 'track-complaint',
    };
    setNotifications(prev => [newNotif, ...prev]);

    addToast('Complaint Resolved', `${complaintId} has been verified and officially marked as Resolved.`, 'success');
  };

  const adminReopenComplaint = (complaintId: string, reopenReason: string) => {
    const nowFormatted = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    setComplaints(prev =>
      prev.map(c => {
        if (c.id !== complaintId) return c;
        const currentRepairRecord = c.repairDetails
          ? [
              ...(c.previousRepairs || []),
              {
                ...c.repairDetails,
                reopenedAt: nowFormatted,
                reopenReason,
              },
            ]
          : c.previousRepairs;

        return {
          ...c,
          status: 'Reopened',
          reopenReason,
          previousRepairs: currentRepairRecord,
          updatedAt: new Date().toISOString(),
          timeline: {
            ...c.timeline,
            reopenedAt: nowFormatted,
            notes: `Reopened by Admin: ${reopenReason}. Requires vendor rework.`,
          },
        };
      })
    );

    setMaintenanceJobs(prev =>
      prev.map(j => {
        if (j.complaintId === complaintId) {
          return {
            ...j,
            status: 'Assigned',
            repairNotes: `REOPENED: ${reopenReason}. Previous work was not approved.`,
          };
        }
        return j;
      })
    );

    const newNotif: NotificationItem = {
      id: 'notif-' + Date.now(),
      title: `Complaint ${complaintId} Reopened`,
      message: `Admin requested rework: ${reopenReason}`,
      time: 'Just now',
      read: false,
      type: 'alert',
      linkTarget: 'maintenance',
    };
    setNotifications(prev => [newNotif, ...prev]);

    addToast('Complaint Reopened', `${complaintId} reopened and assigned back to vendor for rework.`, 'warning');
  };

  const resetAllDemoData = () => {
    setComplaints(INITIAL_COMPLAINTS);
    setSensors(INITIAL_SENSORS);
    setAlerts(INITIAL_ALERTS);
    setMaintenanceJobs(INITIAL_MAINTENANCE_JOBS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setUsers(DEMO_USERS);
    setAnalytics(INITIAL_ANALYTICS);
    localStorage.clear();
    addToast('Reset Complete', 'All demo datasets reloaded to initial state.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentRole,
        currentView,
        viewParams,
        complaints,
        sensors,
        alerts,
        maintenanceJobs,
        notifications,
        users,
        analytics,
        toasts,
        searchQuery,
        setSearchQuery,
        loginAs,
        loginWithCredentials,
        logout,
        updateCurrentUserProfile,
        navigateTo,
        submitComplaint,
        updateComplaintStatus,
        assignTeamToComplaint,
        updateMaintenanceJob,
        adminApproveComplaint,
        adminRejectComplaint,
        adminAssignVendor,
        vendorAcceptJob,
        vendorStartTravel,
        vendorStartRepair,
        vendorCompleteRepair,
        adminVerifyAndClose,
        adminReopenComplaint,
        selectedVendorTeam,
        setSelectedVendorTeam,
        resolveAlert,
        recalibrateSensor,
        triggerEmergencyValveShutoff,
        markNotificationRead,
        markAllNotificationsRead,
        simulateBurstAlert,
        addToast,
        removeToast,
        resetAllDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
