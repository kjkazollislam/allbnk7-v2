import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import CustomSelectModal from '../components/CustomSelectModal';
import { BD_PHONE_REGEX, parseAmountToNumber } from '../../shared/helpers';

const PACKAGE_AMOUNTS = [
  5000, 10000, 15000, 20000, 25000, 30000, 40000, 50000, 70000, 80000,
  100000, 150000, 200000, 250000, 300000, 400000, 500000,
];

const WITHDRAW_METHOD_OPTIONS = [
  { value: 'bKash', label: 'bKash (বিকাশ)' },
  { value: 'Nagad', label: 'Nagad (নগদ)' },
  { value: 'Rocket', label: 'Rocket (রকেট)' },
];

export default function CashoutPage() {
  const { settings, currentUser, userLoans, userBalance, navigate, showPopup, firebaseActions } = useApp();

  const [step, setStep] = useState(0); // 0=Main, 1=Package, 2=Payment, 3=Success
  const [cashoutAmount, setCashoutAmount] = useState('');
  const [cashoutMethod, setCashoutMethod] = useState('');
  const [cashoutNumber, setCashoutNumber] = useState('');

  const [verifyPackage, setVerifyPackage] = useState('');
  const [verifyPhone, setVerifyPhone] = useState('');
  const [verifyMethod, setVerifyMethod] = useState('bKash');
  const [verifyTrx, setVerifyTrx] = useState('');
  const [submittedTrx, setSubmittedTrx] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const verifyPercent = parseFloat(settings.app_verify_fee_percent || '5');

  const packageOptions = useMemo(() => {
    return PACKAGE_AMOUNTS.map((amt) => {
      const fee = Math.ceil(amt * (verifyPercent / 100));
      return {
        value: String(amt),
        label: `${amt.toLocaleString('bn-BD')} টাকা (সঞ্চয় জমা: ৳${fee.toLocaleString('bn-BD')})`,
      };
    });
  }, [verifyPercent]);

  const selectedPkgNum = parseInt(verifyPackage, 10) || 0;
  const selectedFee = Math.ceil(selectedPkgNum * (verifyPercent / 100));

  const verifyGatewayInfo = {
    bKash: { number: settings.app_bkash || '01351365314', bn: 'বিকাশ' },
    Nagad: { number: settings.app_nagad || '01356032642', bn: 'নগদ' },
    Rocket: { number: settings.app_rocket || '018103462879', bn: 'রকেট' },
  };

  const activeVerifyInfo = verifyGatewayInfo[verifyMethod] || verifyGatewayInfo.bKash;

  // Find user's latest approved loan (fallback to latest loan) for default savings package
  const getDefaultLoanPackage = () => {
    const onlyLoans = (userLoans || []).filter((l) => !l.type || l.type === 'LOAN');
    const latestApproved = onlyLoans.find((l) => l.status === 'এপ্রুভড');
    const target = latestApproved || onlyLoans[0];
    if (!target || !target.amount) return '';
    const loanNum = parseAmountToNumber(target.amount);
    if (PACKAGE_AMOUNTS.includes(loanNum)) {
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
    const num = cashoutNumber.trim();

    if (!amt || amt < 500) {
      showPopup('ত্রুটি', 'সর্বনিম্ন ৫০০ টাকা উত্তোলন করা যাবে।', 'error');
      return;
    }
    if (amt > userBalance) {
      showPopup('ব্যালেন্স অপর্যাপ্ত', `আপনার কাছে সর্বোচ্চ ৳ ${userBalance.toLocaleString('bn-BD')} তোলার ব্যালেন্স রয়েছে।`, 'error');
      return;
    }
    if (!cashoutMethod) {
      showPopup('সতর্কতা', 'অনুগ্রহ করে উত্তোলনের মাধ্যম (বিকাশ/নগদ/রকেট) নির্বাচন করুন।', 'error');
      return;
    }
    if (!BD_PHONE_REGEX.test(num)) {
      showPopup('ত্রুটি', 'সঠিক মোবাইল নাম্বার প্রদান করুন।', 'error');
      return;
    }

    setVerifyPhone(num);
    setVerifyMethod(cashoutMethod);
    // Pre-select the user's loan package by default (user can freely change it)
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
      showPopup('ত্রুটি', 'অনুগ্রহ করে প্যাকেজ ও সঠিক মোবাইল নম্বর প্রদান করুন।', 'error');
      return;
    }
    setStep(2);
    window.scrollTo(0, 0);
  };

  const copyVerifyNumber = () => {
    navigator.clipboard.writeText(activeVerifyInfo.number).then(() => {
      showPopup('কপি হয়েছে!', 'নাম্বারটি কপি করা হয়েছে: ' + activeVerifyInfo.number, 'success');
    });
  };

  const step2Valid = verifyTrx.trim().length >= 4;

  const submitVerification = async (e) => {
    e.preventDefault();
    const cleanTrx = verifyTrx.trim();
    if (!cleanTrx) {
      showPopup('ত্রুটি', 'ট্রানজ্যাকশন আইডি প্রদান করুন।', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const newCashoutRequest = {
        id: Date.now(),
        name: currentUser?.name || 'Guest User',
        phone: currentUser?.phone || '',
        userPhone: currentUser?.phone || '',
        amount: String(cashoutAmount),
        duration: `${verifyMethod} (${verifyPhone.trim()})`,
        trx: `${cleanTrx.toUpperCase()} (সঞ্চয় জমা / CASHOUT)`,
        status: 'পেন্ডিং',
        type: 'CASHOUT',
      };

      await firebaseActions.createLoanOrCashout(newCashoutRequest);

      setSubmittedTrx(cleanTrx);
      setCashoutAmount('');
      setCashoutMethod('');
      setCashoutNumber('');
      setVerifyTrx('');
      setStep(3);
      window.scrollTo(0, 0);
    } catch {
      showPopup('সংযোগ ত্রুটি!', 'সাবমিট করা যায়নি। আবার চেষ্টা করুন।', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const videoRaw = settings.app_verify_video || settings.app_help_video || '';
  const videoHref = videoRaw
    ? videoRaw.startsWith('http://') || videoRaw.startsWith('https://')
      ? videoRaw
      : 'https://' + videoRaw
    : 'https://www.youtube.com';

  return (
    <div className="flex flex-col bg-[#f4f5f7] min-h-screen pb-32 animate-fadeIn">
      <div
        className="w-full bg-primary-800 text-white px-4 pb-4 flex items-center justify-between shadow-md sticky top-0 z-40"
        style={{ paddingTop: 'calc(1rem + env(safe-area-inset-top, 0px))' }}
      >
        <button type="button" onClick={handleCashoutBack}>
          <i className="bx bx-arrow-back text-2xl" />
        </button>
        <span className="font-bold text-base tracking-wide">
          {step === 0 ? 'ক্যাশ আউট' : step === 3 ? 'সঞ্চয় জমা সফল' : 'সঞ্চয় জমা করুন'}
        </span>
        <button type="button" onClick={() => navigate('profile-page')}>
          <i className="bx bx-user text-2xl" />
        </button>
      </div>

      {/* Step 0: Main Cashout Form */}
      {step === 0 && (
        <div className="max-w-md mx-auto pt-4 px-4 w-full">
          <div className="bg-white border-l-4 border-primary-600 shadow-sm rounded-lg p-3 mb-5">
            <p className="text-primary-700 font-bold text-sm text-center">
              উত্তোলনের সর্বোচ্চ ২-৩ মিনিটের মধ্যে টাকা আপনার বিকাশ বা নগদে একাউন্টে পেয়ে যাবেন
            </p>
          </div>

          <div className="mb-5 text-left">
            <label className="block text-xs font-bold text-gray-500 mb-1">আপনার বর্তমান ব্যালেন্স</label>
            <div className="bg-primary-50 rounded-xl py-6 text-center border border-primary-100 shadow-inner">
              <h2 className="text-3xl font-black text-primary-700">৳ {userBalance.toLocaleString('bn-BD')}</h2>
            </div>
          </div>

          <form onSubmit={handleInitCashout} className="space-y-4 text-left bg-white p-5 rounded-2xl shadow-md border border-gray-100">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-1.5">উত্তোলনের পরিমাণ লিখুন</label>
              <div className="flex items-center border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-gray-50 pr-2 shadow-sm">
                <span className="pl-4 text-primary-600"><i className="bx bx-money text-xl" /></span>
                <input
                  type="number"
                  value={cashoutAmount}
                  onChange={(e) => setCashoutAmount(e.target.value)}
                  placeholder="যেমন: ১০০০"
                  required
                  className="w-full px-3 py-3.5 text-sm outline-none font-bold text-gray-800 bg-transparent"
                />
                <button
                  type="button"
                  onClick={handleAllAmount}
                  className="shrink-0 bg-primary-700 hover:bg-primary-800 text-white text-xs font-extrabold px-3.5 py-2 rounded-xl shadow-sm active:scale-95 transition-all"
                >
                  অল
                </button>
              </div>
              <p className="text-[10.5px] text-primary-600 font-bold mt-1.5 italic">Minimum withdraw 500 BDT</p>
            </div>

            <CustomSelectModal
              label="উত্তোলনের মাধ্যম"
              icon="bx-transfer-alt"
              placeholder="নির্বাচন করুন"
              value={cashoutMethod}
              options={WITHDRAW_METHOD_OPTIONS}
              onChange={setCashoutMethod}
            />

            <div>
              <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-1.5">একাউন্ট/নম্বর</label>
              <div className="relative border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-gray-50 shadow-sm">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary-600"><i className="bx bx-user-pin text-xl" /></span>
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

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary-800 to-primary-600 text-white font-bold py-3.5 rounded-2xl shadow-md mt-4 active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              <i className="bx bx-save text-xl" /> উত্তোলন করুন
            </button>
          </form>
        </div>
      )}

      {/* Step 1: Package & Video */}
      {step === 1 && (
        <div>
          <div className="bg-white py-3 shadow-sm flex justify-center items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-primary-700 text-white flex items-center justify-center font-bold text-sm">১</div>
            <div className="w-12 h-1 bg-gray-200" />
            <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold text-sm">২</div>
            <div className="w-12 h-1 bg-gray-200" />
            <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold text-sm">৩</div>
          </div>

          <div className="max-w-md mx-auto pt-5 px-4 space-y-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-primary-800 text-white p-3 text-sm font-bold flex items-center gap-2">
                <i className="bx bx-play-circle text-lg" /> কীভাবে সঞ্চয় জমা করবেন — দেখুন
              </div>
              <a
                href={videoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black aspect-video flex items-center justify-center relative group cursor-pointer"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <i className="bx bx-play text-4xl text-primary-600 ml-1" />
                </div>
              </a>
            </div>

            <div className="bg-primary-50 border border-primary-200 rounded-xl p-4 text-center">
              <p className="text-sm text-gray-700">
                উত্তোলন (Withdraw) করতে হলে অবশ্যই <span className="font-bold text-primary-800">সঞ্চয় জমা করুন।</span> আপনার জমা দেওয়া এই অর্থ{' '}
                <span className="font-bold text-primary-700">সঞ্চয় হিসেবে জমা হবে</span> এবং যাচাই সম্পন্ন হলেই সম্পূর্ণ টাকা সরাসরি আপনার অ্যাকাউন্টে চলে যাবে।
              </p>
            </div>

            <form onSubmit={goToStep2} className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 text-left space-y-4">
              <p className="text-sm font-bold text-gray-600">
                সঞ্চয় জমা করার জন্য আপনার প্যাকেজটি সিলেক্ট করুন এবং মোবাইল নম্বর দিন।
              </p>

              <CustomSelectModal
                label="আপনার লোন / সঞ্চয় প্যাকেজ সিলেক্ট করুন"
                icon="bx-wallet"
                placeholder="-- বেছে নিন --"
                value={verifyPackage}
                options={packageOptions}
                onChange={setVerifyPackage}
              />

              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-1.5">মোবাইল নম্বর</label>
                <div className="relative border border-gray-200 rounded-2xl overflow-hidden bg-gray-50 focus-within:ring-2 focus-within:ring-primary-600">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary-600"><i className="bx bx-phone-call text-xl" /></span>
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
                পরবর্তী ধাপ <i className="bx bx-right-arrow-alt text-xl" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Step 2: Payment & TrxID */}
      {step === 2 && (
        <div>
          <div className="bg-white py-3 shadow-sm flex justify-center items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold text-sm"><i className="bx bx-check" /></div>
            <div className="w-12 h-1 bg-primary-600" />
            <div className="w-8 h-8 rounded-full bg-primary-800 text-white flex items-center justify-center font-bold text-sm">২</div>
            <div className="w-12 h-1 bg-gray-200" />
            <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold text-sm">৩</div>
          </div>

          <div className="max-w-md mx-auto pt-5 px-4 text-left">
            <div className="bg-primary-800 rounded-2xl p-5 text-white shadow-md mb-6 relative overflow-hidden">
              <div className="flex justify-between items-center border-b border-primary-600 pb-2 mb-2">
                <span className="text-sm text-emerald-100">মোবাইল:</span>
                <span className="font-bold">{verifyPhone}</span>
              </div>
              <div className="flex justify-between items-center border-b border-primary-600 pb-3 mb-3">
                <span className="text-sm text-emerald-100">প্যাকেজ:</span>
                <span className="font-bold">৳{selectedPkgNum.toLocaleString('bn-BD')}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-emerald-50">সঞ্চয় জমা করুন:</span>
                <span className="text-2xl font-black">৳{selectedFee.toLocaleString('bn-BD')}</span>
              </div>
              <p className="text-[11px] text-emerald-200 mt-2 border-t border-primary-700 pt-2">
                * এই অর্থ আপনার অ্যাকাউন্টে সঞ্চয় হিসেবে জমা হবে।
              </p>
            </div>

            <div className="mb-5">
              <label className="block text-sm font-bold text-gray-700 mb-3">সঞ্চয় জমার পেমেন্ট গেটওয়ে</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'bKash', label: 'বিকাশ' },
                  { id: 'Nagad', label: 'নগদ' },
                  { id: 'Rocket', label: 'রকেট' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setVerifyMethod(m.id)}
                    className={`py-3 bg-white rounded-xl font-bold shadow-sm transition-all text-sm hover:-translate-y-1 ${
                      verifyMethod === m.id ? 'border-2 border-primary-600 text-gray-800' : 'border border-gray-200 text-gray-500'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-primary-50 border-2 border-dashed border-primary-600 rounded-xl p-4 mb-6">
              <p className="text-xs text-gray-600 mb-1">সঞ্চয় জমা করতে এই নম্বরে সেন্ড মানি করুন:</p>
              <div className="flex justify-between items-center mb-3">
                <span className="text-2xl font-black text-primary-800 tracking-wider">{activeVerifyInfo.number}</span>
                <button
                  type="button"
                  onClick={copyVerifyNumber}
                  className="bg-primary-700 text-white px-4 py-1.5 rounded-lg text-xs font-bold active:scale-95"
                >
                  কপি
                </button>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed">
                নম্বরটি কপি করে আপনার <strong>{activeVerifyInfo.bn}</strong> অ্যাপ থেকে সঞ্চয় বাবদ{' '}
                <strong>৳{selectedFee.toLocaleString('bn-BD')}</strong> টাকা <strong className="text-primary-600 font-bold">সেন্ড মানি করুন</strong>{' '}
                (এটি সঞ্চয় হিসেবে জমা হবে) এবং নিচের বক্সে ট্রানজ্যাকশন আইডিটি দিন।
              </p>
            </div>

            <form onSubmit={submitVerification}>
              <label className="block text-sm font-bold text-gray-700 mb-2">ট্রানজ্যাকশন আইডি (TrxID)</label>
              <input
                type="text"
                value={verifyTrx}
                onChange={(e) => setVerifyTrx(e.target.value)}
                placeholder="TrxID এখানে লিখুন"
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
                <i className="bx bx-send text-xl" /> {submitting ? 'সাবমিট হচ্ছে...' : 'সঞ্চয় জমা সাবমিট করুন'}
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

            <h2 className="text-2xl font-black text-gray-800 mt-12 mb-2">সঞ্চয় জমা সফল! 🎉</h2>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              আপনার সঞ্চয় জমার তথ্য সফলভাবে জমা হয়েছে। এই অর্থ আপনার অ্যাকাউন্টে সঞ্চয় হিসেবে জমা থাকবে এবং যাচাই শেষে সম্পূর্ণ টাকা সরাসরি আপনার অ্যাকাউন্টে চলে যাবে।
            </p>

            <div className="bg-gray-50 rounded-xl p-4 text-left border border-gray-100 mb-8">
              <p className="text-xs text-gray-400 font-bold mb-3">সঞ্চয় জমার তথ্য:</p>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-gray-600">মোবাইল:</span>
                <span className="text-sm font-black text-gray-800">{verifyPhone}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-gray-600">প্যাকেজ:</span>
                <span className="text-sm font-black text-gray-800">৳{selectedPkgNum.toLocaleString('bn-BD')}</span>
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
              <i className="bx bx-home text-xl" /> হোমে ফিরুন
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
