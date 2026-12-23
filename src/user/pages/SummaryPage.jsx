import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';

export default function SummaryPage() {
  const { settings, currentLoan, navigate, showPopup } = useApp();

  const amount = Number(currentLoan.amount) || 0;
  const duration = Number(currentLoan.duration) || 1;
  const interestRatePercent = parseFloat(settings.app_interest_rate || '3');
  const interest = Math.round(amount * (interestRatePercent / 100));
  const total = amount + interest;
  const monthlyInstallment = Math.ceil(total / duration);

  const scheduleList = useMemo(() => {
    const items = [];
    const base = new Date();
    for (let i = 1; i <= duration; i++) {
      const d = new Date(base.getFullYear(), base.getMonth() + i, base.getDate());
      items.push({
        idx: i,
        dateLabel: d.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }),
      });
    }
    return items;
  }, [duration]);

  const handleProceed = () => {
    if (!currentLoan.amount || !currentLoan.nidFront || !currentLoan.nidBack) {
      showPopup('সতর্কতা', 'অনুগ্রহ করে প্রথমে আইডি কার্ড ভেরিফিকেশন সম্পন্ন করুন।', 'error');
      navigate('nid-verify-page');
      return;
    }
    navigate('deposit-page');
  };

  return (
    <div className="flex flex-col bg-gray-50 h-screen overflow-hidden animate-fadeIn">
      <div className="w-full bg-primary-800 text-white px-4 py-3.5 flex items-center justify-between shadow-md z-50 shrink-0">
        <button type="button" onClick={() => navigate('nid-verify-page')}>
          <i className="bx bx-arrow-back text-2xl" />
        </button>
        <span className="font-bold text-base tracking-wide">লোন বিস্তারিত ও কিস্তির শিডিউল</span>
        <button type="button" onClick={() => navigate('profile-page')}>
          <i className="bx bx-user text-2xl" />
        </button>
      </div>

      <div className="flex-1 overflow-hidden px-4 py-4 flex justify-center">
        <div className="w-full max-w-md mx-auto bg-white shadow-xl rounded-2xl flex flex-col overflow-hidden border-t-4 border-primary-700">
          <div className="flex-1 overflow-y-auto p-4 space-y-4 hide-scrollbar">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 font-bold">
                <i className="bx bx-check text-xl" />
              </div>
              <div className="text-left">
                <p className="text-xs font-extrabold text-emerald-900">আইডি কার্ড ভেরিফিকেশন সম্পন্ন</p>
                <p className="text-[10px] text-emerald-700">আপনার এনআইডি সামনের ও পেছনের ছবি যুক্ত করা হয়েছে।</p>
              </div>
            </div>

            <div className="bg-primary-50 p-4 rounded-xl border border-primary-100 space-y-1.5">
              <div className="flex items-center gap-2 text-primary-800 text-xs font-bold mb-2 border-b border-primary-200 pb-1.5">
                <i className="bx bx-receipt text-base" /> লোন বিস্তারিত
              </div>
              <div className="flex justify-between text-xs py-1 text-gray-700">
                <span>লোন নিয়েছেন:</span>
                <span className="font-bold text-gray-900">৳{amount.toLocaleString('bn-BD')}</span>
              </div>
              <div className="flex justify-between text-xs py-1 text-gray-700">
                <span>ইন্টারেস্ট ({interestRatePercent}%):</span>
                <span className="font-bold text-gray-900">৳{interest.toLocaleString('bn-BD')}</span>
              </div>
              <div className="flex justify-between text-sm py-1 text-gray-900 font-bold border-t border-primary-200 mt-1 pt-1.5">
                <span>মোট পরিশোধযোগ্য:</span>
                <span className="text-primary-700">৳{total.toLocaleString('bn-BD')}</span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-primary-700 text-xs font-bold mb-2">
                <i className="bx bx-calendar-check text-base" /> কিস্তির শিডিউল
              </div>
              <div className="bg-white p-3 rounded-xl border border-gray-200 space-y-1.5 max-h-56 overflow-y-auto hide-scrollbar shadow-inner">
                {scheduleList.map((row) => (
                  <div
                    key={row.idx}
                    className="flex justify-between items-center text-xs py-1.5 border-b border-gray-200 last:border-0"
                  >
                    <span className="text-gray-600 font-medium">
                      <i className="bx bx-calendar text-primary-700 mr-1" /> {row.dateLabel}
                    </span>
                    <span className="font-bold text-gray-800 bg-gray-50 px-2 py-0.5 rounded shadow-sm">
                      ৳ {monthlyInstallment.toLocaleString('bn-BD')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-gray-100 bg-gray-50 shrink-0">
            <button
              type="button"
              onClick={handleProceed}
              className="w-full bg-gradient-to-r from-primary-800 to-primary-600 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all"
            >
              আমি শর্তাবলী মেনে লোন নিতে প্রস্তুত। <i className="bx bx-right-arrow-alt text-xl" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
