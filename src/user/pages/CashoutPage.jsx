import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import CustomSelectModal from '../components/CustomSelectModal';
import { BANKS_CONFIG, BD_PHONE_REGEX, parseAmountToNumber } from '../../shared/helpers';
import { AMOUNT_VALUES, BANK_NAMES_EN, METHOD_LABELS } from '../../shared/translations';

export default function CashoutPage() {
  const {
    settings,
    currentUser,
    userLoans,
    userBalance,
    navigate,
    showPopup,
    firebaseActions,
    lang,
    t,
    formatNum,
  } = useApp();

  const [step, setStep] = useState(0); // 0=Withdraw Form, 1=Savings Profit Banner & Package, 2=Payment, 3=Success
  const [withdrawTab, setWithdrawTab] = useState('mobile'); // 'mobile' | 'bank'

  // Common withdraw amount
  const [cashoutAmount, setCashoutAmount] = useState('');

  // Mobile Banking fields
  const [cashoutMethod, setCashoutMethod] = useState('');
  const [cashoutNumber, setCashoutNumber] = useState('');

  // Bank Transfer fields
  const [bankName, setBankName] = useState('');
  const [bankHolder, setBankHolder] = useState('');
  const [bankAccNo, setBankAccNo] = useState('');
  const [bankBranch, setBankBranch] = useState('');
  const [bankRouting, setBankRouting] = useState('');

  // Step 1 & 2 (Savings Deposit)
  const [verifyPackage, setVerifyPackage] = useState('');
  const [verifyPhone, setVerifyPhone] = useState('');
  const [verifyMethod, setVerifyMethod] = useState('bKash');
  const [verifyTrx, setVerifyTrx] = useState('');
  const [submittedTrx, setSubmittedTrx] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const methodLabels = METHOD_LABELS[lang === 'en' ? 'en' : 'bn'];

  const withdrawMethodOptions = useMemo(
    () => [
      { value: 'bKash', label: lang === 'en' ? 'bKash' : 'বিকাশ (bKash)' },
      { value: 'Nagad', label: lang === 'en' ? 'Nagad' : 'নগদ (Nagad)' },
      { value: 'Rocket', label: lang === 'en' ? 'Rocket' : 'রকেট (Rocket)' },
    ],
    [lang]
  );

  const bankOptions = useMemo(
    () =>
      BANKS_CONFIG.map((b) => ({
        value: settings['bank_name_' + b.key] || b.bn,
        label:
          lang === 'en'
            ? BANK_NAMES_EN[b.key] || b.code
            : settings['bank_name_' + b.key] || b.bn,
      })),
    [settings, lang]
  );

  const verifyPercent = parseFloat(settings.app_verify_fee_percent || '5');

  const packageOptions = useMemo(() => {
    return AMOUNT_VALUES.map((amt) => {
      const fee = Math.ceil(amt * (verifyPercent / 100));
      return {
        value: String(amt),
        label: t.coPkgItem(formatNum(amt), formatNum(fee)),
      };
    });
  }, [verifyPercent, t, formatNum]);

  const selectedPkgNum = parseInt(verifyPackage, 10) || 0;
  const selectedFee = Math.ceil(selectedPkgNum * (verifyPercent / 100));

  const verifyGatewayInfo = {
    bKash: { number: settings.app_bkash || '01351365314', label: methodLabels.bKash },
    Nagad: { number: settings.app_nagad || '01356032642', label: methodLabels.Nagad },
    Rocket: { number: settings.app_rocket || '018103462879', label: methodLabels.Rocket },
  };

  const activeVerifyInfo = verifyGatewayInfo[verifyMethod] || verifyGatewayInfo.bKash;

  const getDefaultLoanPackage = () => {
    const onlyLoans = (userLoans || []).filter((l) => !l.type || l.type === 'LOAN');
    const latestApproved = onlyLoans.find((l) => l.status === 'এপ্রুভড');
    const target = latestApproved || onlyLoans[0];
    if (!target || !target.amount) return '';
    const loanNum = parseAmountToNumber(target.amount);
    if (AMOUNT_VALUES.includes(loanNum)) {
      return String(loanNum);
    }
    return '';
  };

  const handleCashoutBack = () => {
    if (step === 3) {
      setStep(0);
      navigate('home-page');
    } else if (step === 2) {
      setStep(1);
    } else if (step === 1) {
      setStep(0);
    } else {
      navigate('home-page');
    }
  };

  const handleAllAmount = () => {
    if (userBalance > 0) {
      setCashoutAmount(String(userBalance));
    }
  };

  const handleInitCashout = (e) => {
    e.preventDefault();
    const amt = parseInt(cashoutAmount, 10);

    if (!amt || amt < 500) {
      showPopup(t.error, t.coMinErr, 'error');
      return;
    }
    if (amt > userBalance) {
      showPopup(t.error, t.coMaxErr(formatNum(userBalance)), 'error');
      return;
    }

    if (withdrawTab === 'mobile') {
      const num = cashoutNumber.trim();
      if (!cashoutMethod) {
        showPopup(t.warning, t.coMethodErr, 'error');
        return;
      }
      if (!BD_PHONE_REGEX.test(num)) {
        showPopup(t.error, t.aInvalidPhone, 'error');
        return;
      }
      setVerifyPhone(num);
      setVerifyMethod(cashoutMethod);
    } else {
      if (!bankName || !bankHolder.trim() || !bankAccNo.trim() || !bankBranch.trim()) {
        showPopup(t.warning, t.coBankErr, 'error');
        return;
      }
      setVerifyPhone(currentUser?.phone || '');
      setVerifyMethod('bKash');
    }

    const defaultPkg = getDefaultLoanPackage();
    if (defaultPkg) {
      setVerifyPackage(defaultPkg);
    }
    setStep(1);
    window.scrollTo(0, 0);
  };

  const step1Valid = Boolean(verifyPackage) && BD_PHONE_REGEX.test(verifyPhone.trim());

  const goToStep2 = (e) => {
    e.preventDefault();
    if (!step1Valid) {
      showPopup(t.error, t.coPkgErr, 'error');
      return;
    }
    setStep(2);
    window.scrollTo(0, 0);
  };

  const copyVerifyNumber = () => {
    navigator.clipboard.writeText(activeVerifyInfo.number).then(() => {
      showPopup(t.copiedTitle, t.copiedMsg + activeVerifyInfo.number, 'success');
    });
  };

  const step2Valid = verifyTrx.trim().length >= 4;

  const submitVerification = async (e) => {
    e.preventDefault();
    const cleanTrx = verifyTrx.trim();
    if (!cleanTrx) {
      showPopup(t.error, t.depNoTrx, 'error');
      return;
    }

    const withdrawDetails =
      withdrawTab === 'bank'
        ? `BANK: ${bankName} | A/C: ${bankAccNo.trim()} | ${bankHolder.trim()} | ${bankBranch.trim()}${
            bankRouting.trim() ? ` | R:${bankRouting.trim()}` : ''
          }`
        : `${verifyMethod} (${verifyPhone.trim()})`;

    setSubmitting(true);
    try {
      const newCashoutRequest = {
        id: Date.now(),
        name: currentUser?.name || t.guestUser,
        phone: currentUser?.phone || '',
        userPhone: currentUser?.phone || '',
        amount: String(cashoutAmount),
        duration: withdrawDetails,
        paymentMethod: withdrawTab === 'bank' ? 'Bank' : verifyMethod,
        trx: `${cleanTrx.toUpperCase()} (সঞ্চয় জমা / CASHOUT)`,
        status: 'পেন্ডিং',
        type: 'CASHOUT',
      };

      await firebaseActions.createLoanOrCashout(newCashoutRequest);

      setSubmittedTrx(cleanTrx);
      setCashoutAmount('');
      setCashoutMethod('');
      setCashoutNumber('');
      setBankName('');
      setBankHolder('');
      setBankAccNo('');
      setBankBranch('');
      setBankRouting('');
      setVerifyTrx('');
      setStep(3);
      window.scrollTo(0, 0);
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
        <button type="button" onClick={handleCashoutBack}>
          <i className="bx bx-arrow-back text-2xl" />
        </button>
        <span className="font-bold text-base tracking-wide">
          {step === 0 ? t.coHeader : step === 3 ? t.coHeaderOk : t.coHeaderSave}
        </span>
        <button type="button" onClick={() => navigate('profile-page')}>
          <i className="bx bx-user text-2xl" />
        </button>
      </div>

      {/* Step 0: Balance + Mobile Banking / Bank Tabs */}
      {step === 0 && (
        <div className="max-w-md mx-auto pt-4 px-4 w-full">
          <div className="bg-white border-l-4 border-primary-600 shadow-sm rounded-lg p-3 mb-4">
            <p className="text-primary-700 font-bold text-sm text-center">{t.coTopNote}</p>
          </div>

          <div className="mb-4 text-left">
            <label className="block text-xs font-bold text-gray-500 mb-1">{t.coAvailBal}</label>
            <div className="bg-primary-50 rounded-2xl py-5 text-center border-2 border-primary-100 shadow-inner">
              <h2 className="text-3xl font-black text-primary-700">৳ {formatNum(userBalance)}</h2>
            </div>
          </div>

          {/* 2-Tab Selector: Left = Mobile Banking, Right = Bank */}
          <div className="grid grid-cols-2 gap-2.5 mb-4 bg-white p-1.5 rounded-2xl border border-gray-200 shadow-sm">
            <button
              type="button"
              onClick={() => setWithdrawTab('mobile')}
              className={`py-3 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all ${
                withdrawTab === 'mobile'
                  ? 'bg-gradient-to-r from-primary-800 to-primary-600 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <i className="bx bx-mobile-alt text-lg" /> {t.coTabMobile}
            </button>

            <button
              type="button"
              onClick={() => setWithdrawTab('bank')}
              className={`py-3 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all ${
                withdrawTab === 'bank'
                  ? 'bg-gradient-to-r from-primary-800 to-primary-600 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <i className="bx bxs-bank text-lg" /> {t.coTabBank}
            </button>
          </div>

          {/* Withdraw Form */}
          <form
            onSubmit={handleInitCashout}
            className="space-y-4 text-left bg-white p-5 rounded-2xl shadow-md border border-gray-100 animate-fadeIn"
          >
            {/* Common Amount Input + ALL Button */}
            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-1.5">
                {t.coAmountLabel}
              </label>
              <div className="flex items-center border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-gray-50 pr-2 shadow-sm">
                <span className="pl-4 text-primary-600">
                  <i className="bx bx-money text-xl" />
                </span>
                <input
                  type="number"
                  value={cashoutAmount}
                  onChange={(e) => setCashoutAmount(e.target.value)}
                  placeholder={t.coAmountPh}
                  required
                  className="w-full px-3 py-3.5 text-sm outline-none font-bold text-gray-800 bg-transparent"
                />
                <button
                  type="button"
                  onClick={handleAllAmount}
                  className="shrink-0 bg-primary-700 hover:bg-primary-800 text-white text-xs font-extrabold px-3.5 py-2 rounded-xl shadow-sm active:scale-95 transition-all"
                >
                  {t.allBtn}
                </button>
              </div>
              <p className="text-[10.5px] text-primary-600 font-bold mt-1.5 italic">{t.coMinNote}</p>
            </div>

            {withdrawTab === 'mobile' ? (
              <>
                <CustomSelectModal
                  label={t.coMethodLabel}
                  icon="bx-transfer-alt"
                  placeholder={t.select}
                  value={cashoutMethod}
                  options={withdrawMethodOptions}
                  onChange={setCashoutMethod}
                />

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-1.5">
                    {t.coNumLabel}
                  </label>
                  <div className="relative border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-gray-50 shadow-sm">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary-600">
                      <i className="bx bx-user-pin text-xl" />
                    </span>
                    <input
                      type="tel"
                      value={cashoutNumber}
                      onChange={(e) => setCashoutNumber(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      required
                      className="w-full pl-11 pr-4 py-3.5 text-sm outline-none bg-transparent font-medium text-gray-800"
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <CustomSelectModal
                  label={t.coBankNameLabel}
                  icon="bxs-bank"
                  placeholder={t.select}
                  value={bankName}
                  options={bankOptions}
                  onChange={setBankName}
                />

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-1.5">
                    {t.coBankHolderLabel}
                  </label>
                  <div className="relative border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-gray-50 shadow-sm">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary-600">
                      <i className="bx bx-user text-xl" />
                    </span>
                    <input
                      type="text"
                      value={bankHolder}
                      onChange={(e) => setBankHolder(e.target.value)}
                      placeholder={t.coBankHolderPh}
                      required
                      className="w-full pl-11 pr-4 py-3.5 text-sm outline-none bg-transparent font-medium text-gray-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-1.5">
                    {t.coBankAccLabel}
                  </label>
                  <div className="relative border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-gray-50 shadow-sm">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary-600">
                      <i className="bx bx-credit-card text-xl" />
                    </span>
                    <input
                      type="text"
                      value={bankAccNo}
                      onChange={(e) => setBankAccNo(e.target.value)}
                      placeholder={t.coBankAccPh}
                      required
                      className="w-full pl-11 pr-4 py-3.5 text-sm outline-none bg-transparent font-medium text-gray-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-1.5">
                    {t.coBankBranchLabel}
                  </label>
                  <div className="relative border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-gray-50 shadow-sm">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary-600">
                      <i className="bx bx-map text-xl" />
                    </span>
                    <input
                      type="text"
                      value={bankBranch}
                      onChange={(e) => setBankBranch(e.target.value)}
                      placeholder={t.coBankBranchPh}
                      required
                      className="w-full pl-11 pr-4 py-3.5 text-sm outline-none bg-transparent font-medium text-gray-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-1.5">
                    {t.coBankRoutingLabel}
                  </label>
                  <div className="relative border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-gray-50 shadow-sm">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary-600">
                      <i className="bx bx-hash text-xl" />
                    </span>
                    <input
                      type="text"
                      value={bankRouting}
                      onChange={(e) => setBankRouting(e.target.value)}
                      placeholder={t.coBankRoutingPh}
                      className="w-full pl-11 pr-4 py-3.5 text-sm outline-none bg-transparent font-medium text-gray-800"
                    />
                  </div>
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary-800 to-primary-600 text-white font-bold py-3.5 rounded-2xl shadow-md mt-4 active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              <i className="bx bx-save text-xl" /> {t.coSubmit}
            </button>
          </form>
        </div>
      )}

      {/* Step 1: Attractive 4.5% Monthly Profit Savings Banner (Replaces Video) + Package Picker */}
      {step === 1 && (
        <div>
          <div className="bg-white py-3 shadow-sm flex justify-center items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-primary-700 text-white flex items-center justify-center font-bold text-sm">
              {formatNum(1)}
            </div>
            <div className="w-12 h-1 bg-gray-200" />
            <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold text-sm">
              {formatNum(2)}
            </div>
            <div className="w-12 h-1 bg-gray-200" />
            <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold text-sm">
              {formatNum(3)}
            </div>
          </div>

          <div className="max-w-md mx-auto pt-5 px-4 space-y-4">
            {/* Premium HTML/CSS 4.5% Monthly Savings Profit Banner */}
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

            <div className="bg-primary-50 border border-primary-200 rounded-xl p-4 text-center">
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{t.coSaveNote}</p>
            </div>

            <form
              onSubmit={goToStep2}
              className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 text-left space-y-4"
            >
              <p className="text-sm font-bold text-gray-600">{t.coPkgIntro}</p>

              <CustomSelectModal
                label={t.coPkgLabel}
                icon="bx-wallet"
                placeholder={t.choose}
                value={verifyPackage}
                options={packageOptions}
                onChange={setVerifyPackage}
              />

              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-1.5">
                  {t.coMobileLabel}
                </label>
                <div className="relative border border-gray-200 rounded-2xl overflow-hidden bg-gray-50 focus-within:ring-2 focus-within:ring-primary-600">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary-600">
                    <i className="bx bx-phone-call text-xl" />
                  </span>
                  <input
                    type="tel"
                    value={verifyPhone}
                    onChange={(e) => setVerifyPhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    required
                    className="w-full pl-11 pr-4 py-3.5 text-sm outline-none bg-transparent font-medium text-gray-800"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={!step1Valid}
                className={`w-full font-bold py-3.5 rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2 ${
                  step1Valid
                    ? 'bg-primary-800 hover:bg-primary-900 text-white cursor-pointer active:scale-95'
                    : 'bg-gray-400 text-white cursor-not-allowed'
                }`}
              >
                {t.coNextStep} <i className="bx bx-right-arrow-alt text-xl" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Step 2: Payment & TrxID (Unchanged) */}
      {step === 2 && (
        <div>
          <div className="bg-white py-3 shadow-sm flex justify-center items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-sm">
              <i className="bx bx-check" />
            </div>
            <div className="w-12 h-1 bg-primary-600" />
            <div className="w-8 h-8 rounded-full bg-primary-800 text-white flex items-center justify-center font-bold text-sm">
              {formatNum(2)}
            </div>
            <div className="w-12 h-1 bg-gray-200" />
            <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold text-sm">
              {formatNum(3)}
            </div>
          </div>

          <div className="max-w-md mx-auto pt-5 px-4 text-left">
            <div className="bg-primary-800 rounded-2xl p-5 text-white shadow-md mb-6 relative overflow-hidden">
              <div className="flex justify-between items-center border-b border-primary-600 pb-2 mb-2">
                <span className="text-sm text-emerald-100">{t.coMobileRow}</span>
                <span className="font-bold">{verifyPhone}</span>
              </div>
              <div className="flex justify-between items-center border-b border-primary-600 pb-3 mb-3">
                <span className="text-sm text-emerald-100">{t.coPkgRow}</span>
                <span className="font-bold">৳{formatNum(selectedPkgNum)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-emerald-50">{t.coFeeRow}</span>
                <span className="text-2xl font-black">৳{formatNum(selectedFee)}</span>
              </div>
              <p className="text-[11px] text-emerald-200 mt-2 border-t border-primary-700 pt-2">
                {t.coFeeFootnote}
              </p>
            </div>

            <div className="mb-5">
              <label className="block text-sm font-bold text-gray-700 mb-3">{t.coGwLabel}</label>
              <div className="grid grid-cols-3 gap-3">
                {['bKash', 'Nagad', 'Rocket'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setVerifyMethod(m)}
                    className={`py-3 bg-white rounded-xl font-bold shadow-sm transition-all text-sm hover:-translate-y-1 ${
                      verifyMethod === m ? 'border-2 border-primary-600 text-gray-800' : 'border border-gray-200 text-gray-500'
                    }`}
                  >
                    {methodLabels[m]}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-primary-50 border-2 border-dashed border-primary-600 rounded-xl p-4 mb-6">
              <p className="text-xs text-gray-600 mb-1">{t.coSendTitle}</p>
              <div className="flex justify-between items-center mb-3">
                <span className="text-2xl font-black text-primary-800 tracking-wider">
                  {activeVerifyInfo.number}
                </span>
                <button
                  type="button"
                  onClick={copyVerifyNumber}
                  className="bg-primary-700 text-white px-4 py-1.5 rounded-lg text-xs font-bold active:scale-95"
                >
                  {t.copy}
                </button>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed">
                {t.coSendDesc(activeVerifyInfo.label, formatNum(selectedFee))}
              </p>
            </div>

            <form onSubmit={submitVerification}>
              <label className="block text-sm font-bold text-gray-700 mb-2">{t.depTrxLabel}</label>
              <input
                type="text"
                value={verifyTrx}
                onChange={(e) => setVerifyTrx(e.target.value)}
                placeholder={t.coTrxPh}
                required
                className="w-full bg-white border border-gray-200 rounded-xl p-4 outline-none font-bold text-gray-700 mb-6 uppercase text-center tracking-widest focus:border-primary-600 transition-colors"
              />

              <button
                type="submit"
                disabled={!step2Valid || submitting}
                className={`w-full font-bold py-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 ${
                  step2Valid && !submitting
                    ? 'bg-primary-800 hover:bg-primary-900 text-white cursor-pointer active:scale-95'
                    : 'bg-gray-400 text-white cursor-not-allowed'
                }`}
              >
                <i className="bx bx-send text-xl" /> {submitting ? t.coSubmitting : t.coSaveSubmit}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Step 3: Success */}
      {step === 3 && (
        <div className="px-4 pt-4 pb-6">
          <div className="bg-white rounded-3xl shadow-lg p-8 text-center max-w-md mx-auto relative mt-8 border border-gray-100">
            <div className="w-24 h-24 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center mx-auto text-5xl font-black absolute -top-12 left-1/2 transform -translate-x-1/2 shadow-sm border-4 border-white">
              <i className="bx bx-check" />
            </div>

            <h2 className="text-2xl font-black text-gray-800 mt-12 mb-2">{t.coOkTitle}</h2>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">{t.coOkDesc}</p>

            <div className="bg-gray-50 rounded-xl p-4 text-left border border-gray-100 mb-8">
              <p className="text-xs text-gray-400 font-bold mb-3">{t.coOkSummary}</p>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-gray-600">{t.coMobileRow}</span>
                <span className="text-sm font-black text-gray-800">{verifyPhone}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-gray-600">{t.coPkgRow}</span>
                <span className="text-sm font-black text-gray-800">৳{formatNum(selectedPkgNum)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-gray-600">TrxID:</span>
                <span className="text-sm font-black text-primary-700 uppercase">{submittedTrx}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setStep(0);
                navigate('home-page');
              }}
              className="w-full bg-primary-800 hover:bg-primary-900 text-white font-bold py-4 rounded-xl shadow-md transition-transform active:scale-95 flex items-center justify-center gap-2"
            >
              <i className="bx bx-home text-xl" /> {t.coBackHome}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
