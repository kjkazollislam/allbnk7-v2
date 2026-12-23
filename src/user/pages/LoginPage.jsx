import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BD_PHONE_REGEX } from '../../shared/helpers';

export default function LoginPage() {
  const { brandName, appLogo, navigate, showPopup, showSpinner, setLoggedPhone, firebaseActions } = useApp();
  const [phone, setPhone] = useState('');
  const [pass, setPass] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const checkLoginLockout = () => {
    const lockUntil = parseInt(localStorage.getItem('login_lock_until') || '0', 10);
    const now = Date.now();
    if (lockUntil && now < lockUntil) {
      const remainingSec = Math.ceil((lockUntil - now) / 1000);
      showPopup(
        'অ্যাকাউন্ট সাময়িক ব্লক!',
        `অতিরিক্ত ভুল চেষ্টার কারণে সিস্টেম সাময়িক ব্লক করা হয়েছে। অনুগ্রহ করে ${remainingSec} সেকেন্ড পর পুনরায় চেষ্টা করুন।`,
        'error'
      );
      return true;
    }
    return false;
  };

  const registerFailedAttempt = () => {
    const nextAttempts = parseInt(localStorage.getItem('failed_login_attempts') || '0', 10) + 1;
    localStorage.setItem('failed_login_attempts', String(nextAttempts));
    if (nextAttempts >= 3) {
      localStorage.setItem('login_lock_until', String(Date.now() + 60000));
      showPopup(
        'সিকিউরিটি ওয়ার্নিং!',
        'পরপর একাধিকবার ভুল চেষ্টা করায় আপনার সিস্টেম ৬০ সেকেন্ডের জন্য ব্লক করা হয়েছে।',
        'error'
      );
    }
  };

  const resetLoginAttempts = () => {
    localStorage.removeItem('failed_login_attempts');
    localStorage.removeItem('login_lock_until');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (checkLoginLockout()) return;

    const cleanPhone = phone.trim();
    if (!BD_PHONE_REGEX.test(cleanPhone)) {
      registerFailedAttempt();
      showPopup('ত্রুটি!', 'অনুগ্রহ করে সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নাম্বার প্রদান করুন।', 'error');
      return;
    }

    if (pass.length < 6) {
      registerFailedAttempt();
      showPopup('ত্রুটি!', 'পাসওয়ার্ড সর্বনিম্ন ৬ অক্ষরের হতে হবে।', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const matchedUser = await firebaseActions.findUserByPhone(cleanPhone);
      if (!matchedUser) {
        registerFailedAttempt();
        showPopup('লগইন ব্যর্থ!', 'এই মোবাইল নাম্বারটি দিয়ে কোনো একাউন্ট তৈরি করা হয়নি। প্রথমে রেজিস্ট্রেশন করুন।', 'error');
        return;
      }

      if (matchedUser.pass !== pass) {
        registerFailedAttempt();
        showPopup('লগইন ব্যর্থ!', 'ভুল পাসওয়ার্ড প্রদান করেছেন! সঠিক পাসওয়ার্ড দিয়ে চেষ্টা করুন।', 'error');
        return;
      }

      resetLoginAttempts();
      showSpinner(() => {
        localStorage.setItem('logged_user_phone', cleanPhone);
        setLoggedPhone(cleanPhone);
        showPopup('লগইন সফল!', `স্বাগতম ${matchedUser.name}! আপনি সফলভাবে লগইন করেছেন।`, 'success', () => {
          navigate('home-page');
        });
      });
    } catch {
      showPopup('সংযোগ ত্রুটি!', 'সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি। আবার চেষ্টা করুন।', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-[#ecfdf5] via-[#f0fdf9] to-[#f4f5f7] relative overflow-hidden animate-fadeIn">
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <i className="bx bxs-coin text-2xl text-primary-500/20 absolute top-[5%] left-[10%] floating-icon" />
        <i className="bx bx-shield-quarter text-xl text-emerald-500/20 absolute top-[8%] right-[15%] floating-icon-delay" />
        <i className="bx bxs-star text-lg text-amber-500/30 absolute top-[12%] left-[25%] floating-icon" />
        <i className="bx bxs-wallet text-3xl text-blue-500/10 absolute top-[6%] right-[35%] floating-icon-delay" />
        <i className="bx bx-check-shield text-2xl text-emerald-500/20 absolute bottom-[15%] left-[12%] floating-icon" />
        <i className="bx bxs-wallet text-xl text-blue-500/20 absolute bottom-[10%] right-[8%] floating-icon-delay" />
      </div>

      <header className="w-full ios-glass-header sticky top-0 z-50 px-4 md:px-12 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('landing-page')}>
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center p-1 shadow-md">
            <img src={appLogo} className="w-full h-full object-contain rounded-lg" alt="Logo" />
          </div>
          <span className="font-extrabold text-xl text-primary-800 tracking-tight">{brandName}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('landing-page')}
            className="px-3.5 py-2 rounded-xl font-bold text-xs text-gray-700 bg-gray-100 hover:bg-gray-200 transition-all"
          >
            <i className="bx bx-home" /> হোম
          </button>
          <button
            type="button"
            onClick={() => navigate('register-page')}
            className="px-4 py-2 rounded-xl font-bold text-xs text-primary-700 bg-primary-50 border border-primary-200 hover:bg-primary-100 transition-all"
          >
            নতুন একাউন্ট
          </button>
        </div>
      </header>

      <div className="px-4 pt-14 pb-12 flex justify-center items-center flex-1 relative z-10">
        <div className="w-full max-w-md auth-glass-card rounded-3xl p-6 sm:p-8 relative mt-6">
          <div className="absolute -top-11 left-1/2 transform -translate-x-1/2">
            <div
              className="rounded-2xl border-4 border-white shadow-xl bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center p-3"
              style={{ width: '84px', height: '84px' }}
            >
              <img src={appLogo} className="w-full h-full object-contain rounded-lg" alt="Logo" />
            </div>
          </div>

          <form onSubmit={handleLogin} className="pt-10" autoComplete="off">
            <div className="text-center mb-6">
              <span className="inline-block bg-primary-50 text-primary-700 text-[11px] font-extrabold px-3 py-1 rounded-full border border-primary-100 mb-2">
                স্বাগতম ফিরে আসায়
              </span>
              <h2 className="text-2xl font-extrabold text-gray-900">একাউন্টে লগইন করুন</h2>
              <p className="text-xs text-gray-500 mt-1">আপনার নিবন্ধিত মোবাইল নাম্বার ও পাসওয়ার্ড দিন</p>
            </div>

            <div className="mb-4 text-left">
              <label className="block text-xs text-gray-700 mb-1 font-bold">মোবাইল নাম্বার</label>
              <div className="flex items-center border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-white/90 shadow-sm">
                <span className="pl-3.5 text-primary-600"><i className="bx bx-phone text-xl" /></span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  required
                  className="w-full px-3 py-3.5 outline-none text-gray-800 text-sm bg-transparent font-medium"
                />
              </div>
            </div>

            <div className="mb-6 text-left">
              <label className="block text-xs text-gray-700 mb-1 font-bold">পাসওয়ার্ড</label>
              <div className="flex items-center border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-white/90 shadow-sm">
                <span className="pl-3.5 text-primary-600"><i className="bx bx-lock-alt text-xl" /></span>
                <input
                  type="password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  placeholder="আপনার পাসওয়ার্ড লিখুন"
                  required
                  className="w-full px-3 py-3.5 outline-none text-gray-800 text-sm bg-transparent font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-primary-800 via-primary-600 to-primary-500 text-white py-4 rounded-2xl flex justify-center items-center gap-2 shadow-lg hover:shadow-xl active:scale-95 transition-all font-extrabold text-sm disabled:opacity-60"
            >
              <i className="bx bx-log-in-circle text-xl" /> {submitting ? 'যাচাই হচ্ছে...' : 'লগইন করুন'}
            </button>

            <p className="mt-6 text-center text-xs text-gray-600">
              একাউন্ট নেই?{' '}
              <button
                type="button"
                onClick={() => navigate('register-page')}
                className="text-primary-700 hover:underline font-extrabold"
              >
                নতুন অ্যাকাউন্ট তৈরি করুন
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
