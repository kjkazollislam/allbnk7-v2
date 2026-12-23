import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import BottomNav from '../components/BottomNav';

export default function InboxPage() {
  const { visibleInboxItems, navigate, setSearchOpen, markAllNotificationsAsRead } = useApp();

  useEffect(() => {
    markAllNotificationsAsRead();
  }, [markAllNotificationsAsRead]);

  return (
    <div className="flex flex-col bg-body min-h-screen pb-28 animate-fadeIn">
      <div className="w-full bg-primary-800 text-white px-4 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
        <button type="button" onClick={() => navigate('home-page')}>
          <i className="bx bx-arrow-back text-2xl" />
        </button>
        <span className="font-bold text-base tracking-wide">ইনবক্স ও নোটিফিকেশন</span>
        <button type="button" onClick={() => setSearchOpen(true)}>
          <i className="bx bx-search text-2xl" />
        </button>
      </div>

      <div className="max-w-md mx-auto w-full px-4 pt-5 space-y-4">
        {visibleInboxItems.length > 0 && (
          <div className="flex items-center justify-between bg-white px-4 py-2.5 rounded-xl border border-gray-100 shadow-sm">
            <span className="font-bold text-gray-700 text-xs flex items-center gap-1.5">
              <i className="bx bxs-bell-ring text-primary-600 text-base" /> ইনবক্স ও নোটিফিকেশন তালিকা
            </span>
            <span className="text-[11px] font-extrabold text-primary-700 bg-primary-50 px-2.5 py-0.5 rounded-full border border-primary-100">
              {visibleInboxItems.length.toLocaleString('bn-BD')} টি নোটিফিকেশন
            </span>
          </div>
        )}

        <div className="space-y-3">
          {visibleInboxItems.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl text-center text-xs text-gray-400 border border-gray-100 shadow-sm">
              কোনো নোটিফিকেশন নেই
            </div>
          ) : (
            visibleInboxItems.map((item) => {
              if (item.kind === 'ADMIN_NOTIF') {
                return (
                  <div
                    key={item.uid}
                    className="bg-white p-4 rounded-2xl shadow-sm border border-primary-100 flex items-start gap-3"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                      <i className="bx bxs-bell-ring text-xl" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-bold text-gray-800 text-xs">{item.title}</h4>
                        {item.time && <span className="text-[10px] text-gray-400">{item.time}</span>}
                      </div>
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">{item.message}</p>
                    </div>
                  </div>
                );
              }

              const isCashout = item.type === 'CASHOUT';
              const statusColor =
                item.status === 'এপ্রুভড'
                  ? 'text-emerald-600 bg-emerald-50 border-emerald-200'
                  : item.status === 'বাতিল'
                  ? 'text-red-600 bg-red-50 border-red-200'
                  : 'text-amber-600 bg-amber-50 border-amber-200';

              return (
                <div
                  key={item.uid}
                  className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 rounded-full bg-primary-50 text-primary-700 flex items-center justify-center shrink-0">
                      <i className={`bx ${isCashout ? 'bx-up-arrow-circle' : 'bx-down-arrow-circle'} text-xl`} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-xs">
                        {isCashout ? 'ক্যাশ আউট / সঞ্চয় জমা' : 'লোন আবেদন'} — ৳ {item.amount}
                      </h4>
                      <p className="text-[11px] text-gray-500">TrxID: {item.trx}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${statusColor}`}>
                    {item.status}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
