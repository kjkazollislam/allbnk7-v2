import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BD_PHONE_REGEX } from '../../shared/helpers';

export default function RegisterPage() {
  const { brandName, appLogo, navigate, showPopup, showSpinner, setLoggedPhone, firebaseActions } = useApp();

  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [phone, setPhone] = useState('');
  const [pass, setPass] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleRegistration = async (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    if (!cleanName || !gender || !cleanPhone || !pass) {
      showPopup('সতর্কতা', 'অনুগ্রহ করে ফর্মের সমস্ত তথ্য সঠিকভাবে পূরণ করুন।', 'error');
      return;
    }

    if (!agreedTerms) {
      showPopup('সতর্কতা', 'অনুগ্রহ করে ওয়েবসাইটের টার্মস অ্যান্ড কন্ডিশন ও নীতিমালায় টিক দিন।', 'error');
      return;
    }

    if (!BD_PHONE_REGEX.test(cleanPhone)) {
      showPopup('ত্রুটি!', 'অনুগ্রহ করে সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নাম্বার প্রদান করুন।', 'error');
      return;
    }

    if (pass.length < 6) {
      showPopup('ত্রুটি!', 'পাসওয়ার্ড সর্বনিম্ন ৬ অক্ষরের হতে হবে।', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const existingUser = await firebaseActions.findUserByPhone(cleanPhone);
      if (existingUser) {
        showPopup(
          'সতর্কতা!',
          'এই মোবাইল নাম্বারটি দিয়ে ইতোমধ্যে একাউন্ট খোলা হয়েছে। অনুগ্রহ করে লগইন করুন।',
          'error'
        );
        return;
      }

      const newUser = {
        id: Date.now(),
        name: cleanName,
        phone: cleanPhone,
        gender,
        pass,
        verified: false,
      };
      await firebaseActions.createUser(newUser);

      showSpinner(() => {
        localStorage.setItem('logged_user_phone', cleanPhone);
        setLoggedPhone(cleanPhone);
        showPopup('অভিনন্দন!', 'আপনার একাউন্ট সফলভাবে তৈরি হয়েছে!', 'success', () => {
          navigate('home-page');
        });
      });
    } catch {
      showPopup('সংযোগ ত্রুটি!', 'রেজিস্ট্রেশন সম্পন্ন করা যায়নি। আবার চেষ্টা করুন।', 'error');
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
            onClick={() => navigate('login-page')}
            className="px-4 py-2 rounded-xl font-bold text-xs text-primary-700 bg-primary-50 border border-primary-200 hover:bg-primary-100 transition-all"
          >
            লগইন করুন
          </button>
        </div>
      </header>

      <div className="px-4 pt-12 pb-12 flex justify-center items-center flex-1 relative z-10">
        <div className="w-full max-w-md auth-glass-card rounded-3xl p-6 sm:p-8 relative mt-6">
          <div className="absolute -top-11 left-1/2 transform -translate-x-1/2">
            <div
              className="rounded-2xl border-4 border-white shadow-xl bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center p-3"
              style={{ width: '84px', height: '84px' }}
            >
              <img src={appLogo} className="w-full h-full object-contain rounded-lg" alt="Logo" />
            </div>
          </div>

          <form onSubmit={handleRegistration} className="pt-10" autoComplete="off">
            <div className="text-center mb-6">
              <span className="inline-block bg-primary-50 text-primary-700 text-[11px] font-extrabold px-3 py-1 rounded-full border border-primary-100 mb-2">
                স্মার্ট ডিজিটাল ব্যাংকিং
              </span>
              <h2 className="text-2xl font-extrabold text-gray-900">নতুন একাউন্ট তৈরি করুন</h2>
              <p className="text-xs text-gray-500 mt-1">সঠিক তথ্য দিয়ে নিচের ফর্মটি পূরণ করুন</p>
            </div>

            <div className="mb-3.5 text-left">
              <label className="block text-xs text-gray-700 mb-1 font-bold">পুরো নাম</label>
              <div className="flex items-center border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-white/90 shadow-sm">
                <span className="pl-3.5 text-primary-600"><i className="bx bx-user text-xl" /></span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="আপনার নাম লিখুন"
                  required
                  minLength={3}
                  className="w-full px-3 py-3.5 outline-none text-gray-800 text-sm bg-transparent font-medium"
                />
              </div>
            </div>

            <div className="mb-3.5 text-left">
              <label className="block text-xs text-gray-700 mb-1 font-bold">লিঙ্গ (Gender)</label>
              <div className="flex items-center border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-white/90 shadow-sm">
                <span className="pl-3.5 text-primary-600"><i className="bx bx-male-female text-xl" /></span>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  required
                  className="w-full px-3 py-3.5 outline-none text-gray-800 text-sm bg-transparent font-medium"
                >
                  <option value="" disabled>নির্বাচন করুন</option>
                  <option value="Male">পুরুষ</option>
                  <option value="Female">মহিলা</option>
                  <option value="Other">অন্যান্য</option>
                </select>
              </div>
            </div>

            <div className="mb-3.5 text-left">
              <label className="block text-xs text-gray-700 mb-1 font-bold">মোবাইল নাম্বার</label>
              <div className="flex items-center border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-white/90 shadow-sm">
                <span className="pl-3.5 text-primary-600"><i className="bx bx-phone text-xl" /></span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="যেমন: 017XXXXXXXX"
                  required
                  className="w-full px-3 py-3.5 outline-none text-gray-800 text-sm bg-transparent font-medium"
                />
              </div>
            </div>

            <div className="mb-4 text-left">
              <label className="block text-xs text-gray-700 mb-1 font-bold">পাসওয়ার্ড</label>
              <div className="flex items-center border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-white/90 shadow-sm">
                <span className="pl-3.5 text-primary-600"><i className="bx bx-lock-alt text-xl" /></span>
                <input
                  type="password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  placeholder="পাসওয়ার্ড তৈরি করুন (সর্বনিম্ন ৬ অক্ষর)"
                  required
                  minLength={6}
                  className="w-full px-3 py-3.5 outline-none text-gray-800 text-sm bg-transparent font-medium"
                />
              </div>
            </div>

            {/* Clean Terms & Conditions Checkbox (No Fake Cloudflare Verification) */}
            <div className="mb-5 flex justify-center">
              <label className="flex items-center gap-3 border border-primary-200 rounded-2xl px-4 py-3 bg-primary-50/70 cursor-pointer w-full hover:bg-primary-50 transition-colors select-none">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="w-5 h-5 accent-primary-600 rounded cursor-pointer"
                />
                <span className="text-xs text-gray-800 font-bold flex-1 text-left">
                  আমি ওয়েবসাইটের টার্মস অ্যান্ড কন্ডিশন ও নীতিমালা মেনে নিলাম
                </span>
                <i
                  className={`bx text-2xl transition-transform ${
                    agreedTerms ? 'bxs-check-shield text-emerald-600 scale-110' : 'bx-shield-quarter text-primary-600'
                  }`}
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting || !agreedTerms}
              className={`w-full bg-gradient-to-r from-primary-800 via-primary-600 to-primary-500 text-white py-4 rounded-2xl flex justify-center items-center gap-2 shadow-lg transition-all font-extrabold text-sm ${
                !agreedTerms || submitting ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl active:scale-95'
              }`}
            >
              <i className="bx bx-user-plus text-xl" /> {submitting ? 'অপেক্ষা করুন...' : 'রেজিস্ট্রেশন সম্পন্ন করুন'}
            </button>

            <p className="mt-5 text-center text-xs text-gray-600">
              আগে থেকে একাউন্ট আছে?{' '}
              <button
                type="button"
                onClick={() => navigate('login-page')}
                className="text-primary-700 hover:underline font-extrabold"
              >
                লগইন করুন
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
