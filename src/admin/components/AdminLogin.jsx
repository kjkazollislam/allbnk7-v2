import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';

export default function AdminLogin() {
  const { brandName, loginAdmin, logDeviceLogin, openAlert } = useAdmin();
  const [emailInput, setEmailInput] = useState('');
  const [passInput, setPassInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = emailInput.trim();
    if (!cleanEmail || !passInput) {
      openAlert('সতর্কতা', 'অনুগ্রহ করে ইমেইল এবং পাসওয়ার্ড প্রদান করুন।', 'error');
      return;
    }

    setLoading(true);
    try {
      await loginAdmin(cleanEmail, passInput);
    } catch (err) {
      logDeviceLogin('Failed');
      let errMsg = 'ভুল ইমেইল অথবা পাসওয়ার্ড দেওয়া হয়েছে।';
      if (err.message === 'UNAUTHORIZED_UID') {
        errMsg = 'এই অ্যাকাউন্টটি অনুমোদিত এডমিন UID নয়!';
      } else if (err.code === 'auth/too-many-requests') {
        errMsg = 'অতিরিক্ত ভুল চেষ্টার কারণে সাময়িকভাবে ব্লক করা হয়েছে। কিছুক্ষণ পর চেষ্টা করুন।';
      } else if (err.code === 'auth/network-request-failed') {
        errMsg = 'ইন্টারনেট সংযোগ সমস্যা! নেটওয়ার্ক চেক করে আবার চেষ্টা করুন।';
      }
      openAlert('লগইন ব্যর্থ!', errMsg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/90 z-[1000] flex items-center justify-center p-4 backdrop-blur-md">
      <div className="bg-admin-card border border-slate-700 p-8 rounded-3xl max-w-md w-full shadow-2xl relative overflow-hidden">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-700 to-primary-500 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-emerald-900/40">
            <i className="bx bx-shield-quarter text-3xl text-white" />
          </div>
          <h2 className="text-2xl font-black text-white">এডমিন লগইন</h2>
          <p className="text-xs text-slate-400 mt-1">{brandName} কন্ট্রোল প্যানেলে প্রবেশ করুন</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              এডমিন ইমেইল / ইউজার আইডি (Firebase Auth)
            </label>
            <div className="flex items-center bg-slate-900 border border-slate-700 rounded-xl px-3 py-3 focus-within:border-primary-500">
              <i className="bx bx-user text-slate-400 text-lg mr-2" />
              <input
                type="text"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="ফায়ারবেসে দেওয়া ইমেইল লিখুন"
                required
                className="bg-transparent w-full outline-none text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">পাসওয়ার্ড (Password)</label>
            <div className="flex items-center bg-slate-900 border border-slate-700 rounded-xl px-3 py-3 focus-within:border-primary-500">
              <i className="bx bx-lock-alt text-slate-400 text-lg mr-2" />
              <input
                type="password"
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                placeholder="পাসওয়ার্ড লিখুন"
                required
                className="bg-transparent w-full outline-none text-sm text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-primary-700 to-primary-500 hover:from-primary-600 hover:to-primary-400 text-white font-bold py-3.5 rounded-xl shadow-lg transition-transform active:scale-95 flex justify-center items-center gap-2 disabled:opacity-60"
          >
            {loading ? (
              <>
                <i className="bx bx-loader-alt bx-spin text-xl" /> যাচাই হচ্ছে...
              </>
            ) : (
              <>
                <i className="bx bx-log-in-circle text-xl" /> প্রবেশ করুন
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
