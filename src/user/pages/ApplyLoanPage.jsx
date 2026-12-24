import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import CustomSelectModal from '../components/CustomSelectModal';
import { AMOUNT_VALUES, DURATION_VALUES, LOAN_REASONS } from '../../shared/translations';

export default function ApplyLoanPage() {
  const { settings, navigate, updateCurrentLoan, showPopup, lang, t, formatNum } = useApp();
  const [amount, setAmount] = useState('');
  const [duration, setDuration] = useState('');
  const [reason, setReason] = useState('');

  const amountOptions = useMemo(
    () =>
      AMOUNT_VALUES.map((amt) => ({
        value: String(amt),
        label: `${formatNum(amt)} ${t.taka}`,
      })),
    [formatNum, t.taka]
  );

  const durationOptions = useMemo(
    () =>
      DURATION_VALUES.map((d) => ({
        value: String(d),
        label: `${formatNum(d)} ${t.month}`,
      })),
    [formatNum, t.month]
  );

  const reasonOptions = useMemo(() => {
    const list = LOAN_REASONS[lang === 'en' ? 'en' : 'bn'];
    return list.map((label, idx) => ({
      value: LOAN_REASONS.bn[idx],
      label: `${formatNum(idx + 1)}. ${label}`,
    }));
  }, [lang, formatNum]);

  const handleApply = (e) => {
    e.preventDefault();
    const numAmount = parseInt(amount, 10);
    const numDuration = parseInt(duration, 10);

    if (!numAmount || !numDuration || !reason) {
      showPopup(t.error, t.applyMissing, 'error');
      return;
    }

    const loanFeePercent = parseFloat(settings.app_loan_fee_percent || '5');
    const calculatedFee = Math.ceil(numAmount * (loanFeePercent / 100));

    updateCurrentLoan({
      amount: numAmount,
      duration: numDuration,
      reason,
      calculatedFee,
      nidFront: '',
      nidBack: '',
    });

    navigate('nid-verify-page');
  };

  return (
    <div className="flex flex-col min-h-screen bg-body animate-fadeIn">
      <div
        className="w-full bg-primary-800 text-white px-4 pb-4 flex items-center justify-between shadow-md z-40 shrink-0 sticky top-0"
        style={{ paddingTop: 'calc(1rem + env(safe-area-inset-top, 0px))' }}
      >
        <button type="button" onClick={() => navigate('home-page')} className="hover:-translate-y-1 transition-transform">
          <i className="bx bx-arrow-back text-2xl" />
        </button>
        <span className="font-bold text-base tracking-wide">{t.applyHeader}</span>
        <button type="button" onClick={() => navigate('profile-page')} className="hover:-translate-y-1 transition-transform">
          <i className="bx bx-user text-2xl" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto ios-scroll px-4 pt-6 pb-28 flex justify-center">
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6 border-t-4 border-primary-700 h-fit">
          <h2 className="text-center text-xl font-bold text-gray-800 mb-6 flex justify-center items-center gap-2">
            <i className="bx bx-edit text-primary-700" /> {t.applyFormTitle}
          </h2>

          <form onSubmit={handleApply} className="space-y-5 text-left">
            <CustomSelectModal
              label={t.applyAmountLabel}
              icon="bx-money"
              placeholder={t.select}
              value={amount}
              options={amountOptions}
              onChange={setAmount}
            />

            <CustomSelectModal
              label={t.applyDurationLabel}
              icon="bx-time-five"
              placeholder={t.select}
              value={duration}
              options={durationOptions}
              onChange={setDuration}
            />

            <CustomSelectModal
              label={t.applyReasonLabel}
              icon="bx-list-ul"
              placeholder={t.applyReasonPh}
              value={reason}
              options={reasonOptions}
              onChange={setReason}
            />

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary-800 to-primary-600 text-white py-3.5 rounded-xl flex justify-center items-center gap-2 shadow-lg font-bold mt-6 active:scale-95 transition-transform"
            >
              <i className="bx bx-check-circle text-xl" /> {t.applySubmit}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
