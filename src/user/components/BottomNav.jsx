import React from 'react';
import { useApp } from '../context/AppContext';

export default function BottomNav() {
  const { activePage, navigate, setQrOpen, unreadInboxCount } = useApp();

  return (
    <nav className="fixed bottom-0 left-0 right-0 ios-glass-nav z-50 rounded-t-3xl px-2">
      <div className="max-w-xl mx-auto grid grid-cols-5 items-center text-xs text-gray-600">
        <button
          type="button"
          onClick={() => navigate('home-page')}
          className={`py-2.5 flex flex-col items-center transition-colors duration-200 ${
            activePage === 'home-page'
              ? 'text-primary-700 font-extrabold'
              : 'hover:text-primary-700 font-semibold'
          }`}
        >
          <i className={`bx ${activePage === 'home-page' ? 'bxs-home' : 'bx-home'} text-2xl`} />
          <span className="text-[10px] mt-0.5">হোম</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('apply-page')}
          className={`py-2.5 flex flex-col items-center transition-colors duration-200 ${
            activePage === 'apply-page'
              ? 'text-primary-700 font-extrabold'
              : 'hover:text-primary-700 font-semibold'
          }`}
        >
          <i className={`bx ${activePage === 'apply-page' ? 'bxs-wallet' : 'bx-money'} text-2xl`} />
          <span className="text-[10px] mt-0.5">লোন</span>
        </button>

        <div className="flex flex-col items-center justify-center relative -top-5">
          <button
            type="button"
            onClick={() => setQrOpen(true)}
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary-800 to-primary-500 text-white shadow-[0_8px_20px_rgba(5,150,105,0.45)] border-4 border-white flex items-center justify-center active:scale-90 transition-transform"
          >
            <i className="bx bx-qr-scan text-2xl" />
          </button>
          <span className="text-[10px] font-bold text-primary-800 mt-1">স্ক্যান QR</span>
        </div>

        <button
          type="button"
          onClick={() => navigate('inbox-page')}
          className={`py-2.5 flex flex-col items-center relative transition-colors duration-200 ${
            activePage === 'inbox-page'
              ? 'text-primary-700 font-extrabold'
              : 'hover:text-primary-700 font-semibold'
          }`}
        >
          <i className={`bx ${activePage === 'inbox-page' ? 'bxs-envelope' : 'bx-envelope'} text-2xl`} />
          <span className="text-[10px] mt-0.5">ইনবক্স</span>
          {unreadInboxCount > 0 && (
            <span className="absolute top-1 right-2 bg-emerald-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-pulse">
              {unreadInboxCount > 9 ? '9+' : unreadInboxCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => navigate('profile-page')}
          className={`py-2.5 flex flex-col items-center transition-colors duration-200 ${
            activePage === 'profile-page'
              ? 'text-primary-700 font-extrabold'
              : 'hover:text-primary-700 font-semibold'
          }`}
        >
          <i className={`bx ${activePage === 'profile-page' ? 'bxs-user' : 'bx-user'} text-2xl`} />
          <span className="text-[10px] mt-0.5">প্রোফাইল</span>
        </button>
      </div>
    </nav>
  );
}
