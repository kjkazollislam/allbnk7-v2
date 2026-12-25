import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { BANKS_CONFIG } from '../../shared/helpers';
import { BANK_NAMES_EN } from '../../shared/translations';

export default function SummaryPage() {
  const {
    settings,
    currentLoan,
    selectedBank,
    selectedBankRate,
    navigate,
    showPopup,
    lang,
    t,
    formatNum,
  } = useApp();

  const amount = Number(currentLoan.amount) || 0;
  const duration = Number(currentLoan.duration) || 1;
  const isHotBank = selectedBankRate !== null && selectedBankRate !== undefined;
  const interestRatePercent = isHotBank
    ? Number(selectedBankRate)
    : parseFloat(settings.app_interest_rate || '3');
  const interest = Math.round(amount * (interestRatePercent / 100));
  const total = amount + interest;
  const monthlyInstallment = Math.ceil(total / duration);

  const matchedBank = BANKS_CONFIG.find(
    (b) =>
      b.bn === selectedBank ||
      (settings['bank_name_' + b.key] && settings['bank_name_' + b.key] === selectedBank)
  );
  const displayBankName =
    lang === 'en'
      ? (matchedBank ? BANK_NAMES_EN[matchedBank.key] : selectedBank) || 'Pubali Bank'
      : selectedBank || 'পূবালী ব্যাংক';

  const scheduleList = useMemo(() => {
    const items = [];
    const base = new Date();
    const locale = lang === 'en' ? 'en-US' : 'bn-BD';
    for (let i = 1; i <= duration; i++) {
      const d = new Date(base.getFullYear(), base.getMonth() + i, base.getDate());
      items.push({
        idx: i,
        dateLabel: d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' }),
      });
    }
    return items;
  }, [duration, lang]);

  const handleProceed = () => {
    if (!currentLoan.amount || !currentLoan.nidFront || !currentLoan.nidBack) {
      showPopup(t.warning, t.sumNeedNid, 'error');
      navigate('nid-verify-page');
      return;
    }
    navigate('deposit-page');
  };

  return (
    <div
      className="flex flex-col bg-gray-50 overflow-hidden animate-fadeIn"
      style={{ height: '100dvh' }}
    >
      {/* Header */}
      <div
        className="w-full bg-primary-800 text-white px-4 pb-3 flex items-center justify-between shadow-md z-50 shrink-0"
        style={{ paddingTop: 'calc(0.85rem + env(safe-area-inset-top, 0px))' }}
      >
        <button type="button" onClick={() => navigate('nid-verify-page')}>
          <i className="bx bx-arrow-back text-2xl" />
        </button>
        <span className="font-bold text-base tracking-wide">{t.sumHeader}</span>
        <button type="button" onClick={() => navigate('profile-page')}>
          <i className="bx bx-user text-2xl" />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 min-h-0 px-3 sm:px-4 py-3 flex justify-center items-start overflow-hidden">
        <div className="w-full max-w-md max-h-full mx-auto bg-white shadow-xl rounded-2xl flex flex-col overflow-hidden border-t-4 border-primary-700">
          <div className="flex-1 min-h-0 overflow-y-auto custom-scroll ios-scroll p-3.5 space-y-3">
            {/* NID Confirmed Badge */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 font-bold">
                <i className="bx bx-check text-lg" />
              </div>
              <div className="text-left">
                <p className="text-xs font-extrabold text-emerald-900 leading-tight">{t.sumNidOk}</p>
                <p className="text-[10px] text-emerald-700">{t.sumNidSub}</p>
              </div>
            </div>

            {/* Loan Details */}
            <div className="bg-primary-50 p-3.5 rounded-xl border border-primary-100 space-y-1">
              <div className="flex items-center justify-between gap-2 text-primary-800 text-xs font-bold mb-1.5 border-b border-primary-200 pb-1.5">
                <span className="flex items-center gap-1.5">
                  <i className="bx bx-receipt text-base" /> {t.sumDetailsTitle}
                </span>
                <span className="flex items-center gap-1 bg-white border border-primary-200 px-2 py-0.5 rounded-full text-[10px] font-extrabold text-primary-800">
                  {displayBankName}
                  {isHotBank && (
                    <span className="hot-fire-badge px-1.5 py-0.5 rounded-full text-[8.5px] font-black leading-none">
                      {lang === 'en' ? 'HOT' : 'হট'}
                    </span>
                  )}
                </span>
              </div>
              <div className="flex justify-between text-xs py-0.5 text-gray-700">
                <span>{t.sumBorrowed}</span>
                <span className="font-bold text-gray-900">৳{formatNum(amount)}</span>
              </div>
              <div className="flex justify-between text-xs py-0.5 text-gray-700">
                <span>{t.sumInterest(formatNum(interestRatePercent))}</span>
                <span className="font-bold text-gray-900">৳{formatNum(interest)}</span>
              </div>
              <div className="flex justify-between text-sm py-1 text-gray-900 font-bold border-t border-primary-200 mt-1 pt-1.5">
                <span>{t.sumTotal}</span>
                <span className="text-primary-700">৳{formatNum(total)}</span>
              </div>
            </div>

            {/* Installment Schedule */}
            <div>
              <div className="flex items-center gap-2 text-primary-700 text-xs font-bold mb-1.5">
                <i className="bx bx-calendar-check text-base" /> {t.sumScheduleTitle}
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-gray-200 space-y-1 max-h-40 overflow-y-auto custom-scroll ios-scroll shadow-inner">
                {scheduleList.map((row) => (
                  <div
                    key={row.idx}
                    className="flex justify-between items-center text-xs py-1.5 border-b border-gray-200 last:border-0"
                  >
                    <span className="text-gray-600 font-medium">
                      <i className="bx bx-calendar text-primary-700 mr-1" /> {row.dateLabel}
                    </span>
                    <span className="font-bold text-gray-800 bg-gray-50 px-2 py-0.5 rounded shadow-sm">
                      ৳ {formatNum(monthlyInstallment)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Always-Visible Action Button */}
          <div
            className="p-3.5 border-t border-gray-100 bg-gray-50 shrink-0"
            style={{ paddingBottom: 'calc(0.85rem + env(safe-area-inset-bottom, 0px))' }}
          >
            <button
              type="button"
              onClick={handleProceed}
              className="w-full bg-gradient-to-r from-primary-800 to-primary-600 text-white py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all"
            >
              {t.sumProceed} <i className="bx bx-right-arrow-alt text-xl" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
