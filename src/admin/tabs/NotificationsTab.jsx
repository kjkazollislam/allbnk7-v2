import React, { useState, useEffect, useMemo } from 'react';
import { useAdmin } from '../context/AdminContext';

export default function NotificationsTab() {
  const { settings, saveSetting, pushUserNotification, openAlert, openConfirm } = useAdmin();

  const [sendToAll, setSendToAll] = useState(true);
  const [targetPhone, setTargetPhone] = useState('');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (settings.admin_notif_send_to_all !== undefined) {
      setSendToAll(settings.admin_notif_send_to_all === true || settings.admin_notif_send_to_all === 'true');
    }
  }, [settings.admin_notif_send_to_all]);

  const notificationsList = useMemo(() => {
    try {
      const raw = settings.user_notifications;
      if (!raw) return [];
      const arr = typeof raw === 'string' ? JSON.parse(raw) : raw;
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }, [settings.user_notifications]);

  const handleToggleSendAll = async (checked) => {
    setSendToAll(checked);
    await saveSetting('admin_notif_send_to_all', checked);
  };

  const handleSend = async () => {
    let target = 'ALL';
    if (!sendToAll) {
      target = targetPhone.trim();
      if (!target) {
        openAlert('সতর্কতা', 'অনুগ্রহ করে ইউজারের মোবাইল নাম্বার প্রদান করুন।', 'error');
        return;
      }
    }

    if (!title.trim() || !message.trim()) {
      openAlert('সতর্কতা', 'অনুগ্রহ করে নোটিফিকেশনের শিরোনাম এবং বার্তা লিখুন।', 'error');
      return;
    }

    await pushUserNotification(title.trim(), message.trim(), target);
    setTitle('');
    setMessage('');
    setTargetPhone('');
    openAlert('পাঠানো হয়েছে!', 'ইউজার ইনবক্সে নোটিফিকেশন সফলভাবে পাঠানো হয়েছে।', 'success');
  };

  const handleClearAll = () => {
    openConfirm(
      'সব নোটিফিকেশন মুছুন',
      'আপনি কি নিশ্চিত যে পাঠানো সকল কাস্টম নোটিফিকেশন মুছে ফেলতে চান?',
      async () => {
        await saveSetting('user_notifications', JSON.stringify([]));
        openAlert('সফল!', 'সকল নোটিফিকেশন মুছে ফেলা হয়েছে।', 'success');
      }
    );
  };

  const handleDeleteSingle = async (id) => {
    const filtered = notificationsList.filter((n) => String(n.id) !== String(id));
    await saveSetting('user_notifications', JSON.stringify(filtered));
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="border-b border-slate-700 pb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white">ইউজার ইনবক্স ও আনরেড নোটিফিকেশন কন্ট্রোল</h2>
        <p className="text-xs text-slate-400">
          ইউজারদের ইনবক্সে নোটিশ বা মেসেজ পাঠান (ইউজার অ্যাপের ইনবক্স আইকনে ব্যাজ শো করবে)
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full">
        <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 space-y-4">
          <h3 className="font-bold text-lg text-white flex items-center gap-2">
            <i className="bx bxs-bell-ring text-primary-500" /> নতুন নোটিফিকেশন পাঠান
          </h3>

          <div className="mb-4">
            <div className="flex items-center justify-between bg-slate-900 border border-slate-700 rounded-xl p-3 mb-3">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">সবার কাছে পাঠান (Send to ALL)</span>
                <span className="text-[10px] text-slate-400">অফ করলে নির্দিষ্ট নাম্বার দিতে পারবেন</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={sendToAll}
                  onChange={(e) => handleToggleSendAll(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500" />
              </label>
            </div>

            {!sendToAll && (
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  ইউজারের মোবাইল নাম্বার (যার কাছে পাঠাতে চান)
                </label>
                <input
                  type="text"
                  value={targetPhone}
                  onChange={(e) => setTargetPhone(e.target.value)}
                  placeholder="যেমন: 017XXXXXXXX"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-primary-500"
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">নোটিফিকেশন শিরোনাম (Title)</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="যেমন: বিশেষ লোন অফার / জরুরি বিজ্ঞপ্তি"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-primary-500"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">বিস্তারিত বার্তা (Message)</label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="আপনার মেসেজ এখানে লিখুন..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-white outline-none focus:border-primary-500"
            />
          </div>

          <button
            type="button"
            onClick={handleSend}
            className="w-full bg-gradient-to-r from-primary-700 to-primary-500 hover:opacity-95 text-white font-bold py-3.5 rounded-xl shadow-md transition-transform active:scale-95 flex items-center justify-center gap-2"
          >
            <i className="bx bx-send text-lg" /> ইনবক্সে নোটিফিকেশন পাঠান
          </button>
        </div>

        <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-700 pb-3 mb-4">
              <h3 className="font-bold text-lg text-white flex items-center gap-2">
                <i className="bx bx-history text-amber-400" /> পাঠানো নোটিফিকেশন তালিকা
              </h3>
              <button
                type="button"
                onClick={handleClearAll}
                className="text-xs text-red-400 hover:text-red-300 bg-red-500/10 border border-red-500/20 px-3 py-1.5 rounded-lg font-bold flex items-center gap-1"
              >
                <i className="bx bx-trash" /> সব মুছুন
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1 admin-scroll">
              {notificationsList.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6">কোনো কাস্টম নোটিফিকেশন পাঠানো হয়নি।</p>
              ) : (
                notificationsList.map((n) => (
                  <div
                    key={n.id}
                    className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl flex justify-between items-start gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-white">{n.title}</span>
                        <span className="text-[10px] bg-primary-700/30 text-emerald-300 border border-primary-500/30 px-2 py-0.5 rounded-full font-mono">
                          {n.target || 'ALL'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{n.message}</p>
                      {n.time && <span className="text-[10px] text-slate-500 mt-1 block">{n.time}</span>}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteSingle(n.id)}
                      className="text-red-400 hover:text-red-300 bg-red-500/10 p-1.5 rounded-lg text-xs shrink-0"
                      title="মুছে ফেলুন"
                    >
                      <i className="bx bx-trash" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
