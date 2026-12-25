import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import CustomSelectModal from '../components/CustomSelectModal';
import { BD_PHONE_REGEX, parseAmountToNumber } from '../../shared/helpers';
import { AMOUNT_VALUES, METHOD_LABELS } from '../../shared/translations';

export default function SavingsPage() {
  const {
    settings,
    currentUser,
    userLoans,
    navigate,
    showPopup,
    firebaseActions,
    lang,
    t,
    formatNum,
    formatStatus,
  } = useApp();

  const [selectedPkg, setSelectedPkg] = useState('10000');
  const [payMethod, setPayMethod] = useState('bKash');
  const [mobileNum, setMobileNum] = useState(currentUser?.phone || '');
  const [trxId, setTrxId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const methodLabels = METHOD_LABELS[lang === 'en' ? 'en' : 'bn'];

  const packageOptions = useMemo(
    () =>
      AMOUNT_VALUES.map((amt) => ({
        value: String(amt),
        label: `${formatNum(amt)} ${t.taka}`,
      })),
    [formatNum, t.taka]
  );

  const pkgNum = parseInt(selectedPkg, 10) || 10000;
  const monthlyProfit = Math.round(pkgNum * 0.045);

  const gatewayInfo = {
    bKash: { number: settings.app_bkash || '01351365314', label: methodLabels.bKash },
    Nagad: { number: settings.app_nagad || '01356032642', label: methodLabels.Nagad },
    Rocket: { number: settings.app_rocket || '018103462879', label: methodLabels.Rocket },
  };
  const activeInfo = gatewayInfo[payMethod] || gatewayInfo.bKash;

  const mySavingsList = useMemo(
    () => (userLoans || []).filter((l) => l.type === 'SAVINGS'),
    [userLoans]
  );

  const copyNumber = () => {
    navigator.clipboard.writeText(activeInfo.number).then(() => {
      showPopup(t.copiedTitle, t.copiedMsg + activeInfo.number, 'success');
    });
  };

  const handleSubmitSavings = async (e) => {
    e.preventDefault();
    const cleanPhone = (mobileNum || currentUser?.phone || '').trim();
    const cleanTrx = trxId.trim();

    if (!BD_PHONE_REGEX.test(cleanPhone)) {
      showPopup(t.error, t.aInvalidPhone, 'error');
      return;
    }
    if (!cleanTrx || cleanTrx.length < 4) {
      showPopup(t.error, t.depNoTrx, 'error');
      return;
    }

    setSubmitting(true);
    try {
      const newSavings = {
        id: Date.now(),
        name: currentUser?.name || t.guestUser,
        phone: currentUser?.phone || cleanPhone,
        userPhone: currentUser?.phone || cleanPhone,
        amount: String(pkgNum),
        duration: `${payMethod} (${cleanPhone})`,
        paymentMethod: payMethod,
        trx: `${cleanTrx.toUpperCase()} (SAVINGS / ৪.৫%)`,
        status: 'পেন্ডিং',
        type: 'SAVINGS',
      };

      await firebaseActions.createLoanOrCashout(newSavings);
      setTrxId('');
      showPopup(t.svOkTitle, t.svOkMsg, 'success');
    } catch {
      showPopup(t.connErrorTitle, t.connErrorMsg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col bg-[#f4f5f7] min-h-screen pb-32 animate-fadeIn">
      {/* Header */}
      <div
        className="w-full bg-primary-800 text-white px-4 pb-4 flex items-center justify-between shadow-md sticky top-0 z-40"
        style={{ paddingTop: 'calc(1rem + env(safe-area-inset-top, 0px))' }}
      >
        <button type="button" onClick={() => navigate('home-page')}>
          <i className="bx bx-arrow-back text-2xl" />
        </button>
        <span className="font-bold text-base tracking-wide">{t.svHeader}</span>
        <button type="button" onClick={() => navigate('profile-page')}>
          <i className="bx bx-user text-2xl" />
        </button>
      </div>

      <div className="max-w-md mx-auto pt-4 px-4 w-full space-y-4">
        {/* Premium 4.5% Monthly Savings Profit Banner */}
        <div className="relative overflow-hidden rounded-3xl p-5 text-white shadow-xl border-2 border-amber-300/70 bg-gradient-to-br from-[#022c22] via-[#065f46] to-[#047857] text-left">
          <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-amber-400/20 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-emerald-300/20 blur-2xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 bg-amber-400/20 border border-amber-300/70 text-amber-200 text-[10.5px] font-extrabold px-3 py-1 rounded-full">
                <i className="bx bxs-sparkles" /> {t.coProfitBadge}
              </span>
              <div className="bg-gradient-to-br from-amber-300 to-amber-500 text-emerald-950 font-black px-3 py-1 rounded-xl text-sm shadow-md shrink-0">
                +{formatNum(4.5)}%
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-extrabold leading-snug text-white mb-2">
              {t.coProfitTitle}
            </h3>

            <p className="text-xs text-emerald-50/95 leading-relaxed mb-4">
              {t.coProfitDesc}
            </p>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white/10 backdrop-blur border border-white/20 rounded-xl py-2.5 px-1.5 flex flex-col items-center gap-1">
                <i className="bx bxs-shield-check text-xl text-emerald-300" />
                <span className="text-[10px] font-extrabold leading-tight text-white">
                  {t.coProfitP1}
                </span>
              </div>
              <div className="bg-white/10 backdrop-blur border border-amber-300/40 rounded-xl py-2.5 px-1.5 flex flex-col items-center gap-1">
                <i className="bx bx-trending-up text-xl text-amber-300" />
                <span className="text-[10px] font-extrabold leading-tight text-amber-200">
                  {t.coProfitP2}
                </span>
              </div>
              <div className="bg-white/10 backdrop-blur border border-white/20 rounded-xl py-2.5 px-1.5 flex flex-col items-center gap-1">
                <i className="bx bxs-zap text-xl text-emerald-300" />
                <span className="text-[10px] font-extrabold leading-tight text-white">
                  {t.coProfitP3}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Live 4.5% Profit Calculator + Package Picker */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 text-left space-y-4">
          <h3 className="text-sm font-extrabold text-gray-800 flex items-center gap-2 border-b pb-2.5">
            <i className="bx bx-calculator text-primary-600 text-xl" /> {t.svCalcTitle}
          </h3>

          <CustomSelectModal
            label={t.svSelectPkg}
            icon="bx-wallet"
            placeholder={t.select}
            value={selectedPkg}
            options={packageOptions}
            onChange={setSelectedPkg}
          />

          <div className="bg-primary-50 border border-primary-200 rounded-2xl p-4 space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-gray-700">{t.svMonthlyProfit}</span>
              <span className="text-xl font-black text-emerald-700">
                + ৳ {formatNum(monthlyProfit)}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-primary-200 text-center">
              <div className="bg-white rounded-xl p-2 border border-primary-100 shadow-sm">
                <p className="text-[10px] text-gray-500 font-bold">{t.svProfit3m}</p>
                <p className="text-xs font-black text-primary-800 mt-0.5">
                  ৳{formatNum(pkgNum + monthlyProfit * 3)}
                </p>
              </div>
              <div className="bg-white rounded-xl p-2 border border-primary-100 shadow-sm">
                <p className="text-[10px] text-gray-500 font-bold">{t.svProfit6m}</p>
                <p className="text-xs font-black text-primary-800 mt-0.5">
                  ৳{formatNum(pkgNum + monthlyProfit * 6)}
                </p>
              </div>
              <div className="bg-white rounded-xl p-2 border border-primary-100 shadow-sm">
                <p className="text-[10px] text-gray-500 font-bold">{t.svProfit12m}</p>
                <p className="text-xs font-black text-amber-700 mt-0.5">
                  ৳{formatNum(pkgNum + monthlyProfit * 12)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Savings Deposit Payment Form */}
        <form
          onSubmit={handleSubmitSavings}
          className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 text-left space-y-4"
        >
          <h3 className="text-sm font-extrabold text-gray-800 flex items-center gap-2 border-b pb-2.5">
            <i className="bx bx-send text-primary-600 text-xl" /> {t.svPayTitle}
          </h3>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2">{t.coGwLabel}</label>
            <div className="grid grid-cols-3 gap-2.5">
              {['bKash', 'Nagad', 'Rocket'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPayMethod(m)}
                  className={`py-2.5 bg-white rounded-xl font-bold shadow-sm transition-all text-xs sm:text-sm ${
                    payMethod === m
                      ? 'border-2 border-primary-600 text-primary-800 bg-primary-50/40'
                      : 'border border-gray-200 text-gray-500'
                  }`}
                >
                  {methodLabels[m]}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-primary-50 border-2 border-dashed border-primary-600 rounded-xl p-4">
            <p className="text-xs text-gray-600 mb-1">{t.coSendTitle}</p>
            <div className="flex justify-between items-center mb-2.5">
              <span className="text-xl font-black text-primary-800 tracking-wider font-mono">
                {activeInfo.number}
              </span>
              <button
                type="button"
                onClick={copyNumber}
                className="bg-primary-700 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold active:scale-95"
              >
                {t.copy}
              </button>
            </div>
            <p className="text-[11px] text-gray-700 leading-relaxed">
              {t.coSendDesc(activeInfo.label, formatNum(pkgNum))}
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">{t.coMobileLabel}</label>
            <input
              type="tel"
              value={mobileNum}
              onChange={(e) => setMobileNum(e.target.value)}
              placeholder="01XXXXXXXXX"
              required
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary-600 font-medium text-gray-800"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">{t.depTrxLabel}</label>
            <input
              type="text"
              value={trxId}
              onChange={(e) => setTrxId(e.target.value)}
              placeholder={t.coTrxPh}
              required
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary-600 uppercase font-bold text-gray-800 tracking-wider text-center"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-gradient-to-r from-primary-800 to-primary-600 text-white font-bold py-3.5 rounded-xl shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <i className="bx bx-check-shield text-xl" /> {submitting ? t.coSubmitting : t.svSubmitBtn}
          </button>
        </form>

        {/* My Savings History */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 text-left">
          <h3 className="text-sm font-extrabold text-gray-800 mb-3 border-b pb-2 flex items-center gap-2">
            <i className="bx bx-history text-primary-600 text-lg" /> {t.svHistoryTitle}
          </h3>

          {mySavingsList.length === 0 ? (
            <p className="text-xs text-gray-400 text-center py-4">{t.svEmptyHistory}</p>
          ) : (
            <div className="space-y-3">
              {mySavingsList.map((item) => {
                const amtNum = parseAmountToNumber(item.amount);
                const estProfit = Math.round(amtNum * 0.045);
                const badgeClass =
                  item.status === 'এপ্রুভড'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : item.status === 'বাতিল'
                    ? 'bg-red-50 text-red-600 border-red-200'
                    : 'bg-amber-50 text-amber-700 border-amber-200';

                return (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/70 flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-sm font-black text-gray-900">৳ {formatNum(amtNum)}</p>
                      <p className="text-[10px] font-bold text-emerald-700">
                        +৳ {formatNum(estProfit)} ({t.svMonthlyRateTag})
                      </p>
                      <p className="text-[10px] text-gray-500 font-mono mt-0.5">TrxID: {item.trx}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${badgeClass}`}>
                      {formatStatus(item.status)}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
