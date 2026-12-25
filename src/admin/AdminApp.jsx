import React, { useState, Suspense, lazy } from 'react';
import { useAdmin } from './context/AdminContext';
import AdminLogin from './components/AdminLogin';
import AdminSidebar from './components/AdminSidebar';
import AdminModals from './components/AdminModals';

const DashboardTab = lazy(() => import('./tabs/DashboardTab'));
const LoanApplyTab = lazy(() => import('./tabs/LoanApplyTab'));
const CashoutsTab = lazy(() => import('./tabs/CashoutsTab'));
const SavingsTab = lazy(() => import('./tabs/SavingsTab'));
const UsersTab = lazy(() => import('./tabs/UsersTab'));
const FeesTab = lazy(() => import('./tabs/FeesTab'));
const BrandTab = lazy(() => import('./tabs/BrandTab'));
const BannerTab = lazy(() => import('./tabs/BannerTab'));
const SettingsTab = lazy(() => import('./tabs/SettingsTab'));
const NotificationsTab = lazy(() => import('./tabs/NotificationsTab'));
const SecurityTab = lazy(() => import('./tabs/SecurityTab'));

function AdminLoader({ brandName }) {
  return (
    <div className="min-h-[60vh] w-full flex flex-col items-center justify-center">
      <div className="spin-loader mb-3" />
      <span className="text-xs font-extrabold text-emerald-400 tracking-wider animate-pulse">
        {brandName || 'allbnk7.com'}
      </span>
    </div>
  );
}

export default function AdminApp() {
  const { adminUser, authReady, brandName, activeTab } = useAdmin();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!authReady) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#0f172a]">
        <div className="spin-loader mb-3" />
        <span className="text-xs font-extrabold text-emerald-400 tracking-wider animate-pulse">
          {brandName}
        </span>
      </div>
    );
  }

  if (!adminUser) {
    return (
      <>
        <AdminLogin />
        <AdminModals />
      </>
    );
  }

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardTab />;
      case 'loan-apply':
        return <LoanApplyTab />;
      case 'cashouts':
        return <CashoutsTab />;
      case 'savings':
        return <SavingsTab />;
      case 'users':
        return <UsersTab />;
      case 'fees':
        return <FeesTab />;
      case 'brand':
        return <BrandTab />;
      case 'banner':
        return <BannerTab />;
      case 'settings':
        return <SettingsTab />;
      case 'notifications':
        return <NotificationsTab />;
      case 'security':
        return <SecurityTab />;
      default:
        return <DashboardTab />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen pt-16 md:pt-0 bg-[#0f172a] text-[#f8fafc]">
      <AdminSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <main className="flex-1 w-full md:ml-64 p-4 md:p-8 overflow-x-hidden">
        <Suspense fallback={<AdminLoader brandName={brandName} />}>{renderActiveTab()}</Suspense>
      </main>
      <AdminModals />
    </div>
  );
}
