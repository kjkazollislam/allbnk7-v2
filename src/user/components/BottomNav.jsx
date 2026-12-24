import React from 'react';
import { useApp } from '../context/AppContext';

export default function BottomNav() {
  const { activePage, navigate, setQrOpen, userBalance, showPopup } = useApp();

  const handleCashoutTab = () => {
    if (userBalance <= 0) {
      showPopup(
        'ব্যালেন্স শূন্য!',
        'আপনার একাউন্টে ক্যাশ আউট করার মতো পর্যাপ্ত ব্যালেন্স নেই। লোন অনুমোদিত (Approved) হওয়ার পর জামানত সহ ব্যালেন্স যোগ হবে।',
        'error'
      );
    } else {
      navigate('cashout-page');
    }
  };

  const tabClass = (isActive) =>
    `py-1.5 px-1 rounded-full flex flex-col items-center justify-center transition-all duration-200 border-2 border-transparent ${
      isActive ? 'liquid-tab-active font-extrabold' : 'liquid-tab-inactive font-bold'
    }`;

  return (
    <div
      className="fixed left-2.5 right-2.5 z-50 pointer-events-none flex justify-center"
      style={{ bottom: 'calc(10px + env(safe-area-inset-bottom, 0px))' }}
    >
      <nav className="pointer-events-auto w-full max-w-md rounded-full ios-glass-nav px-2.5 py-2">
        <div className="grid grid-cols-5 items-center">
          <button
            type="button"
            onClick={() => navigate('home-page')}
            className={tabClass(activePage === 'home-page')}
          >
            <i className={`bx ${activePage === 'home-page' ? 'bxs-home' : 'bx-home'} text-[24px] leading-none`} />
            <span className="text-[11px] mt-1 leading-tight">হোম</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('apply-page')}
            className={tabClass(activePage === 'apply-page')}
          >
            <i className={`bx ${activePage === 'apply-page' ? 'bxs-wallet' : 'bx-money'} text-[24px] leading-none`} />
            <span className="text-[11px] mt-1 leading-tight">লোন</span>
          </button>

          <div className="flex flex-col items-center justify-center relative -mt-10">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary-800 to-primary-500 text-white shadow-[0_8px_20px_rgba(5,150,105,0.45)] border-4 border-white flex items-center justify-center active:scale-90 transition-transform mb-1.5"
            >
              <i className="bx bx-qr-scan text-2xl" />
            </button>
            <span className="nav-qr-label text-[10.5px] font-extrabold leading-tight whitespace-nowrap">
              বাংলা QR
            </span>
          </div>

          <button
            type="button"
            onClick={handleCashoutTab}
            className={tabClass(activePage === 'cashout-page')}
          >
            <i className="bx bx-money-withdraw text-[24px] leading-none" />
            <span className="text-[11px] mt-1 leading-tight whitespace-nowrap">ক্যাশ আউট</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('profile-page')}
            className={tabClass(activePage === 'profile-page')}
          >
            <i className={`bx ${activePage === 'profile-page' ? 'bxs-user' : 'bx-user'} text-[24px] leading-none`} />
            <span className="text-[11px] mt-1 leading-tight">প্রোফাইল</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
