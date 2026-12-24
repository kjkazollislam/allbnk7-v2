import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BANKS_CONFIG, svgPlaceholder } from '../../shared/helpers';
import { BANK_NAMES_EN, METHOD_LABELS } from '../../shared/translations';

export default function DepositPage() {
  const {
    settings,
    currentUser,
    currentLoan,
    updateCurrentLoan,
    selectedBank,
    navigate,
    showPopup,
    firebaseActions,
    lang,
    t,
    formatNum,
  } = useApp();

  const [activeMethod, setActiveMethod] = useState('');
  const [trxId, setTrxId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loanFeePercent = parseFloat(settings.app_loan_fee_percent || '5');
  const fee =
    currentLoan.calculatedFee ||
    (currentLoan.amount ? Math.ceil(Number(currentLoan.amount) * (loanFeePercent / 100)) : 0);

  const gatewayNumbers = {
    bKash: settings.app_bkash || '01351365314',
    Nagad: settings.app_nagad || '01356032642',
    Rocket: settings.app_rocket || '018103462879',
  };

  const methodLabels = METHOD_LABELS[lang === 'en' ? 'en' : 'bn'];
  const activePaymentNumber = activeMethod ? gatewayNumbers[activeMethod] : '';

  const matchedBank = BANKS_CONFIG.find(
    (b) => b.bn === selectedBank || (settings['bank_name_' + b.key] && settings['bank_name_' + b.key] === selectedBank)
  );
  const displayBankName =
    lang === 'en'
      ? (matchedBank ? BANK_NAMES_EN[matchedBank.key] : selectedBank) || 'Pubali Bank'
      : selectedBank || 'পূবালী ব্যাংক';

  const copyToClipboard = () => {
    if (!activePaymentNumber) return;
    navigator.clipboard.writeText(activePaymentNumber).then(() => {
      showPopup(t.copiedTitle, t.copiedMsg + activePaymentNumber, 'success');
    });
  };

  const handleDeposit = async (e) => {
    e.preventDefault();

    if (!currentLoan.amount || parseInt(currentLoan.amount, 10) === 0) {
      showPopup(t.error, t.depNoAmount, 'error');
      return;
    }
    if (!currentLoan.nidFront || !currentLoan.nidBack) {
      showPopup(t.error, t.depNoNid, 'error');
      return;
    }
    if (!activeMethod) {
      showPopup(t.warning, t.depNoMethod, 'error');
      return;
    }

    const cleanTrx = trxId.trim();
    if (!cleanTrx) {
      showPopup(t.warning, t.depNoTrx, 'error');
      return;
    }

    setSubmitting(true);
    try {
      const newLoan = {
        id: Date.now(),
        name: currentUser?.name || t.guestUser,
        phone: currentUser?.phone || '',
        userPhone: currentUser?.phone || '',
        amount: String(currentLoan.amount),
        duration: `${currentLoan.duration} মাস`,
        trx: cleanTrx.toUpperCase(),
        status: 'পেন্ডিং',
        type: 'LOAN',
        depositFee: String(fee || 500),
        reason: currentLoan.reason || '',
        paymentMethod: activeMethod,
      };

      await firebaseActions.createLoanOrCashout(newLoan);

      showPopup(t.depOkTitle, t.depOkMsg, 'success', () => {
        setTrxId('');
        updateCurrentLoan({
          amount: 0,
          duration: 0,
          reason: '',
          calculatedFee: 0,
          nidFront: '',
          nidBack: '',
        });
        navigate('my-loans-page');
      });
    } catch {
      showPopup(t.connErrorTitle, t.connErrorMsg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col bg-[#f4f5f7] h-screen overflow-hidden animate-fadeIn">
      <header
        className="bg-primary-800 text-white px-4 pb-3 flex items-center justify-between shadow-md z-50 shrink-0"
        style={{ paddingTop: 'calc(0.85rem + env(safe-area-inset-top, 0px))' }}
      >
        <button type="button" onClick={() => navigate('summary-page')} className="text-2xl">
          <i className="ri-arrow-left-line" />
        </button>
        <h1 className="text-base font-bold tracking-wide">{t.depHeader}</h1>
        <button type="button" onClick={() => navigate('profile-page')} className="text-2xl">
          <i className="ri-user-line" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-4 hide-scrollbar ios-scroll flex justify-center">
        <div className="w-full max-w-md mx-auto">
          <div className="bg-white border border-primary-200 rounded-xl p-3 mb-4 flex items-start gap-3 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary-700" />
            <i className="ri-information-fill text-primary-700 text-xl mt-0.5" />
            <p className="text-[12px] font-medium text-gray-700 leading-relaxed text-left">
              {t.depNotice1}{' '}
              <span className="font-bold text-primary-600 text-sm">
                {formatNum(fee)} {t.taka}
              </span>{' '}
              {t.depNotice2}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-4 shadow-md">
            <h3 className="text-center text-gray-800 text-sm mb-3 font-bold border-b pb-2">
              {t.depChooseMethod}
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { key: 'bKash', logo: settings.app_bkash_logo || svgPlaceholder('bKash', '#e2136e'), color: 'text-pink-600' },
                { key: 'Nagad', logo: settings.app_nagad_logo || svgPlaceholder('Nagad', '#ed1c24'), color: 'text-orange-600' },
                { key: 'Rocket', logo: settings.app_rocket_logo || svgPlaceholder('Rocket', '#8c159e'), color: 'text-purple-700' },
              ].map((gw) => (
                <label key={gw.key} className="cursor-pointer">
                  <input
                    type="radio"
                    name="gateway"
                    checked={activeMethod === gw.key}
                    onChange={() => setActiveMethod(gw.key)}
                    className="hidden gateway-radio"
                  />
                  <div className="border-2 rounded-xl p-2 flex flex-col items-center justify-center transition-all hover:-translate-y-1 bg-gray-50 h-20">
                    <img src={gw.logo} className="w-8 h-8 rounded-full mb-1 object-cover shadow-sm" alt={gw.key} />
                    <span className={`text-[10px] font-bold ${gw.color}`}>{methodLabels[gw.key]}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {activeMethod && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-md text-center space-y-3">
                <p className="text-sm md:text-base font-medium text-gray-700 leading-relaxed">
                  {t.depSendIntro(displayBankName, formatNum(fee), methodLabels[activeMethod])}
                </p>
                <div className="flex items-center justify-between bg-primary-50 border-2 border-primary-200 py-3 px-4 rounded-xl shadow-inner">
                  <span className="text-xl md:text-2xl font-black text-primary-900 tracking-wider font-mono">
                    {activePaymentNumber}
                  </span>
                  <button
                    type="button"
                    onClick={copyToClipboard}
                    className="bg-primary-700 hover:bg-primary-800 text-white px-4 py-2 rounded-xl text-xs md:text-sm font-bold shadow-md transition-all active:scale-95 flex items-center gap-1.5"
                  >
                    <i className="bx bx-copy text-base" /> {t.copy}
                  </button>
                </div>
              </div>

              <form onSubmit={handleDeposit} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-md text-left">
                <label className="block text-gray-800 font-bold mb-2 text-[13px]">
                  <i className="bx bx-hash text-primary-700" /> {t.depTrxLabel}
                </label>
                <input
                  type="text"
                  value={trxId}
                  onChange={(e) => setTrxId(e.target.value)}
                  placeholder={t.depTrxPh}
                  required
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-sm outline-none focus:border-primary-700 focus:ring-1 focus:ring-primary-700 uppercase font-medium text-gray-700"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gradient-to-r from-primary-800 to-primary-600 text-white font-bold py-3.5 rounded-xl shadow-md mt-4 active:scale-95 transition-transform flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <i className="bx bx-check-shield text-xl" /> {submitting ? t.depSubmitting : t.depSubmit}
                </button>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
