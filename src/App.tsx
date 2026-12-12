/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { ToastContainer } from './components/layout/Toast';
import { LoginModal } from './components/auth/LoginModal';
import { LandingPage } from './components/landing/LandingPage';
import { HowItWorksView } from './components/landing/HowItWorksView';
import { CitizenDashboard } from './components/citizen/CitizenDashboard';
import { ReportLeakageForm } from './components/citizen/ReportLeakageForm';
import { ComplaintTracker } from './components/citizen/ComplaintTracker';
import { LiveWaterMap } from './components/map/LiveWaterMap';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { SensorDashboard } from './components/sensors/SensorDashboard';
import { AlertCenter } from './components/alerts/AlertCenter';
import { MaintenanceDashboard } from './components/maintenance/MaintenanceDashboard';
import { AnalyticsView } from './components/admin/AnalyticsView';
import { UserManagementView } from './components/admin/UserManagementView';
import { UserProfile } from './components/profile/UserProfile';
import {
  LayoutDashboard,
  Droplet,
  MapPin,
  Activity,
  Wrench,
  Search,
  User as UserIcon,
} from 'lucide-react';

const AppContent: React.FC = () => {
  const { currentView, currentRole, currentUser, navigateTo } = useApp();
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const isPublicPage = currentView === 'landing' || currentView === 'how-it-works';

  const renderCurrentView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage onOpenLogin={() => setLoginModalOpen(true)} />;
      case 'how-it-works':
        return <HowItWorksView />;
      case 'citizen-dashboard':
      case 'my-complaints':
        return <CitizenDashboard />;
      case 'report-leakage':
        return <ReportLeakageForm />;
      case 'track-complaint':
        return <ComplaintTracker />;
      case 'live-map':
        return <LiveWaterMap />;
      case 'admin-dashboard':
        return <AdminDashboard />;
      case 'sensor-monitoring':
        return <SensorDashboard />;
      case 'alerts':
        return <AlertCenter />;
      case 'maintenance':
        return <MaintenanceDashboard />;
      case 'analytics':
        return <AnalyticsView />;
      case 'users':
        return <UserManagementView />;
      case 'profile':
        return <UserProfile />;
      default:
        return <LandingPage onOpenLogin={() => setLoginModalOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-cyan-500 selection:text-white">
      {/* Top Bar Header */}
      <Header onOpenLogin={() => setLoginModalOpen(true)} />

      {/* Main View Area */}
      {isPublicPage ? (
        <main className="flex-1 w-full">{renderCurrentView()}</main>
      ) : (
        <div className="flex-1 flex max-w-7xl w-full mx-auto pb-16 md:pb-0">
          {/* Dashboard Sidebar */}
          <Sidebar />

          {/* Main Dashboard Content */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 overflow-y-auto">
            {renderCurrentView()}
          </main>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar (Visible on mobile/tablet screens in dashboard) */}
      {!isPublicPage && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 flex items-center justify-around">
          <button
            onClick={() =>
              navigateTo(
                currentRole === 'citizen'
                  ? 'citizen-dashboard'
                  : currentRole === 'admin'
                  ? 'admin-dashboard'
                  : 'maintenance'
              )
            }
            className={`flex flex-col items-center gap-1 text-[10px] font-medium ${
              currentView.includes('dashboard') || currentView === 'maintenance'
                ? 'text-cyan-700 font-semibold'
                : 'text-slate-500'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => navigateTo('report-leakage')}
            className={`flex flex-col items-center gap-1 text-[10px] font-medium ${
              currentView === 'report-leakage' ? 'text-cyan-700 font-semibold' : 'text-slate-500'
            }`}
          >
            <Droplet className="w-4 h-4" />
            <span>Report</span>
          </button>

          <button
            onClick={() => navigateTo('live-map')}
            className={`flex flex-col items-center gap-1 text-[10px] font-medium ${
              currentView === 'live-map' ? 'text-cyan-700 font-semibold' : 'text-slate-500'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>GIS Map</span>
          </button>

          <button
            onClick={() => navigateTo('sensor-monitoring')}
            className={`flex flex-col items-center gap-1 text-[10px] font-medium ${
              currentView === 'sensor-monitoring' ? 'text-cyan-700 font-semibold' : 'text-slate-500'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Sensors</span>
          </button>

          <button
            onClick={() => navigateTo('profile')}
            className={`flex flex-col items-center gap-1 text-[10px] font-medium ${
              currentView === 'profile' ? 'text-cyan-700 font-semibold' : 'text-slate-500'
            }`}
          >
            <UserIcon className="w-4 h-4" />
            <span>Profile</span>
          </button>
        </div>
      )}

      {/* Modals & Floating Toasts */}
      <LoginModal isOpen={loginModalOpen} onClose={() => setLoginModalOpen(false)} />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
