import React from 'react';
import { useAdmin } from '../context/AdminContext';

export default function AdminSidebar({ sidebarOpen, setSidebarOpen }) {
  const {
    brandName,
    activeTab,
    switchTab,
    pendingLoansCount,
    pendingCashoutsCount,
    pendingSavingsCount,
    logoutAdmin,
  } = useAdmin();

  const navItems = [
    { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: 'bx-grid-alt' },
    {
      id: 'loan-apply',
      label: 'লোন আবেদন',
      icon: 'bx-money',
      badge: pendingLoansCount,
      badgeClass: 'bg-amber-500/20 text-amber-400',
    },
    {
      id: 'cashouts',
      label: 'ক্যাশআউট (জামানত)',
      icon: 'bx-wallet',
      badge: pendingCashoutsCount,
      badgeClass: 'bg-purple-500/20 text-purple-400',
    },
    {
      id: 'savings',
      label: 'সঞ্চয় জমা',
      icon: 'bx-trending-up',
      badge: pendingSavingsCount,
      badgeClass: 'bg-emerald-500/20 text-emerald-400',
    },
    { id: 'users', label: 'ইউজার ও ভেরিফিকেশন', icon: 'bx-group' },
    { id: 'fees', label: 'ফি, সুদ ও পেমেন্ট সেটিং', icon: 'bx-calculator' },
    { id: 'brand', label: 'নাম, লোগো ও ব্যাংক', icon: 'bx-purchase-tag' },
    { id: 'banner', label: 'ব্যানার এড সেটআপ', icon: 'bx-slideshow' },
    { id: 'settings', label: 'হোয়াটসঅ্যাপ, ভিডিও ও সার্টিফিকেট', icon: 'bx-video' },
    { id: 'notifications', label: 'ইনবক্স নোটিফিকেশন পাঠান', icon: 'bx-bell' },
    { id: 'security', label: 'সিকিউরিটি সেটিং', icon: 'bx-lock-alt' },
  ];

  const handleNavClick = (id) => {
    switchTab(id);
    setSidebarOpen(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-16 bg-admin-card border-b border-slate-700 z-50 flex items-center px-4 justify-between shadow-md">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen((p) => !p)}
            className="text-white focus:outline-none p-1 bg-slate-800 rounded-lg active:scale-95 transition-transform"
          >
            <i className="bx bx-menu text-3xl" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center font-bold text-white text-sm shadow-sm">
              <i className="bx bx-shield-quarter" />
            </div>
            <h1 className="font-bold text-base text-emerald-400">{brandName}</h1>
          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-[90] md:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-[100] w-64 bg-admin-card border-r border-slate-700 transform transition-transform duration-300 ease-in-out flex flex-col shadow-2xl md:shadow-none ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-5 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-700 to-primary-500 flex items-center justify-center font-bold text-white text-xl shadow-md">
              <i className="bx bx-shield-quarter" />
            </div>
            <div>
              <h1 className="font-bold text-base text-emerald-400">{brandName}</h1>
              <p className="text-[10px] text-slate-400">কন্ট্রোল প্যানেল v6.0</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800"
          >
            <i className="bx bx-x text-2xl" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto admin-scroll">
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors text-left ${
                    isActive
                      ? 'bg-primary-700 text-white'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <i className={`bx ${item.icon} text-lg shrink-0`} />
                  <span className="truncate">{item.label}</span>
                  {typeof item.badge === 'number' && (
                    <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${item.badgeClass}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-6 pb-4">
              <button
                type="button"
                onClick={logoutAdmin}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-bold text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition-colors"
              >
                <i className="bx bx-log-out text-base" /> লগ আউট করুন
              </button>
            </div>
          </nav>
        </div>
      </aside>
    </>
  );
}
