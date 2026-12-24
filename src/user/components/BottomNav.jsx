import React from 'react';
import { useApp } from '../context/AppContext';

export default function BottomNav() {
  const { activePage, navigate, setQrOpen, unreadInboxCount } = useApp();

  const tabClass = (isActive) =>
    `py-1.5 px-1 rounded-full flex flex-col items-center justify-center transition-all duration-200 border border-transparent ${
      isActive
        ? 'liquid-tab-active text-primary-800 dark:text-emerald-300 font-extrabold'
        : 'text-gray-800/85 hover:text-primary-700 font-semibold'
    }`;

  return (
    <div
      className="fixed left-3 right-3 z-50 pointer-events-none flex justify-center"
      style={{ bottom: 'calc(10px + env(safe-area-inset-bottom, 0px))' }}
    >
      <nav className="pointer-events-auto w-full max-w-md rounded-full ios-glass-nav px-2.5 py-1.5">
        <div className="grid grid-cols-5 items-center text-xs">
          <button
            type="button"
            onClick={() => navigate('home-page')}
            className={tabClass(activePage === 'home-page')}
          >
            <i className={`bx ${activePage === 'home-page' ? 'bxs-home' : 'bx-home'} text-[22px]`} />
            <span className="text-[10px] mt-0.5 leading-tight">হোম</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('apply-page')}
            className={tabClass(activePage === 'apply-page')}
          >
            <i className={`bx ${activePage === 'apply-page' ? 'bxs-wallet' : 'bx-money'} text-[22px]`} />
            <span className="text-[10px] mt-0.5 leading-tight">লোন</span>
          </button>

          <div className="flex flex-col items-center justify-center relative -mt-6">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary-800 to-primary-500 text-white shadow-[0_8px_20px_rgba(5,150,105,0.45)] border-4 border-white/90 flex items-center justify-center active:scale-90 transition-transform"
            >
              <i className="bx bx-qr-scan text-2xl" />
            </button>
            <span className="text-[10px] font-extrabold text-primary-900 mt-0.5 leading-tight drop-shadow-sm">
              স্ক্যান QR
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate('inbox-page')}
            className={`${tabClass(activePage === 'inbox-page')} relative`}
          >
            <i className={`bx ${activePage === 'inbox-page' ? 'bxs-envelope' : 'bx-envelope'} text-[22px]`} />
            <span className="text-[10px] mt-0.5 leading-tight">ইনবক্স</span>
            {unreadInboxCount > 0 && (
              <span className="absolute top-0.5 right-2 bg-emerald-600 text-white text-[9px] font-black min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-pulse">
                {unreadInboxCount > 9 ? '9+' : unreadInboxCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate('profile-page')}
            className={tabClass(activePage === 'profile-page')}
          >
            <i className={`bx ${activePage === 'profile-page' ? 'bxs-user' : 'bx-user'} text-[22px]`} />
            <span className="text-[10px] mt-0.5 leading-tight">প্রোফাইল</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
