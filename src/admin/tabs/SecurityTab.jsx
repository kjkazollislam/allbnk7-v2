import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';

export default function SecurityTab() {
  const { adminUser, bannedIps, changeAdminPassword, firebaseAdminOps, openAlert } = useAdmin();
  const [newPass, setNewPass] = useState('');
  const [saving, setSaving] = useState(false);

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!newPass || newPass.length < 6) {
      openAlert('ত্রুটি', 'ফায়ারবেস অথেনটিকেশন পাসওয়ার্ড সর্বনিম্ন ৬ অক্ষরের হতে হবে।', 'error');
      return;
    }

    setSaving(true);
    try {
      const ok = await changeAdminPassword(newPass);
      if (ok) {
        setNewPass('');
        openAlert('সফল!', 'আপনার ফায়ারবেস এডমিন পাসওয়ার্ড সফলভাবে আপডেট করা হয়েছে।', 'success');
      }
    } catch (err) {
      if (err.code === 'auth/requires-recent-login') {
        openAlert(
          'পুনরায় লগইন প্রয়োজন',
          'নিরাপত্তার জন্য একবার লগ-আউট করে আবার লগইন করুন, তারপর পাসওয়ার্ড পরিবর্তন করুন।',
          'error'
        );
      } else {
        openAlert('ত্রুটি!', 'পাসওয়ার্ড পরিবর্তন করা যায়নি: ' + err.message, 'error');
      }
    } finally {
      setSaving(false);
    }
  };

  const bannedEntries = Object.entries(bannedIps || {});
  const nowSec = Math.floor(Date.now() / 1000);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="border-b border-slate-700 pb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white">এডমিন সিকিউরিটি ও পাসওয়ার্ড সেটিং</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 w-full">
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                বর্তমান ফায়ারবেস এডমিন ইমেইল
              </label>
              <input
                type="text"
                value={adminUser?.email || ''}
                readOnly
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-400 outline-none cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">নতুন পাসওয়ার্ড (Password)</label>
              <input
                type="password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                placeholder="নতুন পাসওয়ার্ড (সর্বনিম্ন ৬ অক্ষর)"
                minLength={6}
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-primary-500"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="w-full bg-primary-700 hover:bg-primary-600 text-white font-bold py-3.5 rounded-xl shadow-md transition-transform active:scale-95 disabled:opacity-60"
            >
              {saving ? 'আপডেট হচ্ছে...' : 'পাসওয়ার্ড আপডেট করুন'}
            </button>
          </form>
        </div>

        <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 w-full">
          <h3 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
            <i className="bx bx-block text-red-500" /> ব্যানড ডিভাইস (২ ঘণ্টা)
          </h3>
          <div className="space-y-2">
            {bannedEntries.length === 0 ? (
              <p className="text-xs text-slate-500">কোনো ব্যানড ডিভাইস নেই।</p>
            ) : (
              bannedEntries.map(([devId, info]) => {
                const remain = Math.max(0, Math.floor(((info?.expires_at || 0) - nowSec) / 60));
                return (
                  <div
                    key={devId}
                    className="flex justify-between items-center bg-slate-900 border border-slate-700 p-3 rounded-xl text-xs"
                  >
                    <div>
                      <span className="text-white font-bold">{info?.device || 'Unknown Device'}</span>
                      <br />
                      <span className="text-red-400 font-mono">{devId}</span>{' '}
                      <span className="text-slate-400">({remain} মিনিট বাকি)</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => firebaseAdminOps.unbanDevice(devId)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg font-bold transition-colors"
                    >
                      আনব্যান
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
