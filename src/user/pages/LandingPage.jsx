import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import CustomerReviews from '../components/CustomerReviews';
import { DEFAULT_SUPPORT_EMAIL } from '../../shared/helpers';

const STAT_ICONS = ['bx-group', 'bx-money', 'bx-timer', 'bx-happy-heart-eyes'];

export default function LandingPage() {
  const {
    brandName,
    appLogo,
    navigate,
    setCustomerCareOpen,
    openWhatsApp,
    isStandalone,
    triggerInstallApp,
    installStatus,
    getBankItems,
    lang,
    changeAppLanguage,
    t,
    formatNum,
  } = useApp();

  const [openFaq, setOpenFaq] = useState(0);
  const [calcTab, setCalcTab] = useState('loan'); // 'loan' | 'savings'
  const [calcAmount, setCalcAmount] = useState(50000);
  const [calcMonths, setCalcMonths] = useState(12);

  const isDownloading = installStatus === 'downloading';

  // Live Calculator Calculations
  const loanTotal = Math.round(calcAmount + calcAmount * 0.021);
  const loanMonthlyEmi = Math.ceil(loanTotal / calcMonths);
  const savingsMonthlyProfit = Math.round(calcAmount * 0.045);
  const savingsTotalEnd = calcAmount + savingsMonthlyProfit * calcMonths;

  return (
    <div className="flex flex-col min-h-screen bg-[#f4f7f5]">
      {/* 1. Floating Pill Top Navbar */}
      <div
        className="sticky top-0 z-50 px-3 sm:px-6 pt-2.5 pb-2"
        style={{ paddingTop: 'calc(0.65rem + env(safe-area-inset-top, 0px))' }}
      >
        <header className="max-w-6xl mx-auto rounded-full bg-white/88 backdrop-blur-xl border border-emerald-200/80 shadow-[0_8px_30px_rgba(4,120,87,0.12)] px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
          <div
            className="flex items-center gap-2 cursor-pointer shrink-0"
            onClick={() => navigate('landing-page')}
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-primary-700 flex items-center justify-center p-0.5 shadow-sm border border-emerald-300">
              <img src={appLogo} className="w-full h-full object-contain rounded-full" alt="Logo" />
            </div>
            <span className="font-extrabold text-sm sm:text-lg text-primary-900 tracking-tight">
              {brandName}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <div className="flex items-center bg-emerald-50 border border-emerald-200 rounded-full p-0.5">
              <button
                type="button"
                onClick={() => changeAppLanguage('bn')}
                className={`px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-extrabold transition-all ${
                  lang === 'bn' ? 'bg-primary-700 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                বাং
              </button>
              <button
                type="button"
                onClick={() => changeAppLanguage('en')}
                className={`px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-extrabold transition-all ${
                  lang === 'en' ? 'bg-primary-700 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate('login-page')}
              className="px-3 sm:px-4 py-1.5 rounded-full font-bold text-[11px] sm:text-xs text-primary-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all active:scale-95"
            >
              {t.lLogin}
            </button>
            <button
              type="button"
              onClick={() => navigate('register-page')}
              className="px-3 sm:px-4 py-1.5 rounded-full font-bold text-[11px] sm:text-xs text-white bg-gradient-to-r from-primary-800 to-primary-600 shadow-md hover:opacity-95 transition-all active:scale-95"
            >
              {t.lRegister}
            </button>
          </div>
        </header>
      </div>

      {/* Browser-Only Top App Download Strip */}
      {!isStandalone && (
        <div className="max-w-6xl mx-auto px-3 sm:px-6 pt-1 pb-2 w-full">
          <div className="bg-gradient-to-r from-[#022c22] via-primary-800 to-primary-700 rounded-2xl px-4 py-3 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3 border border-amber-300/35">
            <div className="flex items-center gap-3 text-left w-full sm:w-auto">
              <img
                src="./icon-192.png"
                alt={brandName}
                className="w-10 h-10 rounded-xl border-2 border-amber-300/80 bg-white p-0.5 shadow shrink-0"
              />
              <div className="min-w-0">
                <h3 className="font-extrabold text-xs sm:text-sm text-white truncate">{t.landingAppCardTitle}</h3>
                <p className="text-[10.5px] text-emerald-100 truncate">{t.landingAppCardSub}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={triggerInstallApp}
              disabled={isDownloading}
              className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-amber-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 text-emerald-950 font-extrabold text-xs rounded-xl shadow-md active:scale-95 transition-all flex items-center justify-center gap-1.5 shrink-0 disabled:opacity-75"
            >
              <i className={`bx ${isDownloading ? 'bx-loader-alt bx-spin' : 'bx-download'} text-base`} />
              {isDownloading ? t.pwaDownloadingBtn : t.downloadAppBtn}
            </button>
          </div>
        </div>
      )}

      {/* 2. Split Hero Section (New High-Power Headline, Subtext & Trust Capsules) */}
      <section className="w-full px-3 sm:px-6 py-6 md:py-10">
        <div className="max-w-6xl mx-auto rounded-[2rem] bg-gradient-to-br from-[#022c22] via-[#064e3b] to-[#047857] text-white p-6 sm:p-10 md:p-12 shadow-2xl border border-emerald-400/25 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-400/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-amber-400/15 blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Copy */}
            <div className="lg:col-span-7 text-left space-y-5">
              {/* Refreshed Soft Golden Breathing Badge */}
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400/20 via-emerald-400/15 to-transparent border border-amber-300/40 px-4 py-2 rounded-full text-xs font-bold text-amber-200 backdrop-blur shadow-[0_0_15px_rgba(251,191,36,0.15)]">
                <span className="w-2 h-2 rounded-full bg-amber-300 shadow-[0_0_8px_#fde047] animate-pulse shrink-0" />
                <span>{t.lBadge}</span>
              </div>

              {/* High-Power Hero Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tight">
                {t.lHeroTitle1}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-emerald-300 drop-shadow-sm">
                  {t.lHeroTitleHighlight}
                </span>{' '}
                {t.lHeroTitle2}
              </h1>

              {/* Action-Driving Subtext */}
              <p className="text-xs sm:text-sm md:text-base text-emerald-100/90 leading-relaxed max-w-xl">
                {t.lHeroSub}
              </p>

              {/* 3 Trust Capsules / Micro-Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-1 pb-1">
                {t.lHeroPills &&
                  t.lHeroPills.map((pill, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-[11px] sm:text-xs font-extrabold text-emerald-100 backdrop-blur shadow-sm transition-colors"
                    >
                      {pill}
                    </span>
                  ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('register-page')}
                  className="px-7 py-3.5 rounded-2xl font-extrabold text-sm text-emerald-950 bg-gradient-to-r from-amber-300 to-yellow-200 hover:opacity-95 shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <i className="bx bx-user-plus text-xl" /> {t.lRegisterFull}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('login-page')}
                  className="px-7 py-3.5 rounded-2xl font-extrabold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <i className="bx bx-log-in-circle text-xl" /> {t.lLogin}
                </button>
                {!isStandalone && (
                  <button
                    type="button"
                    onClick={triggerInstallApp}
                    disabled={isDownloading}
                    className="px-6 py-3.5 rounded-2xl font-extrabold text-sm text-white bg-emerald-500/30 hover:bg-emerald-500/45 border border-emerald-300/45 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-75"
                  >
                    <i className={`bx ${isDownloading ? 'bx-loader-alt bx-spin' : 'bx-download'} text-xl`} />
                    {isDownloading ? t.pwaDownloadingBtn : t.downloadAppBtn}
                  </button>
                )}
              </div>
            </div>

            {/* Right 3D Glass Banking Card Preview */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm bg-white/10 backdrop-blur-xl rounded-3xl p-5 border border-white/25 shadow-2xl space-y-4 text-left transform lg:rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-white p-0.5 shadow">
                      <img src={appLogo} className="w-full h-full object-contain rounded-full" alt="Card Logo" />
                    </div>
                    <div>
                      <p className="font-extrabold text-sm text-white leading-tight">{brandName}</p>
                      <p className="text-[10px] text-emerald-200">{t.lMockBrand}</p>
                    </div>
                  </div>
                  <span className="bg-emerald-400/20 border border-emerald-300/50 text-emerald-200 text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                    ✓ {t.lMockStatus}
                  </span>
                </div>

                <div className="bg-black/25 rounded-2xl p-4 border border-white/10">
                  <p className="text-[11px] text-emerald-200 font-semibold">{t.lMockLimitLabel}</p>
                  <p className="text-3xl font-black text-amber-300 mt-0.5 tracking-wide">{t.lMockLimitVal}</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/10 rounded-2xl p-3 border border-white/15">
                    <p className="text-[10px] text-emerald-100">{t.lMockHotLabel}</p>
                    <p className="text-base font-black text-white mt-0.5">{t.lMockHotVal}</p>
                  </div>
                  <div className="bg-amber-400/15 rounded-2xl p-3 border border-amber-300/35">
                    <p className="text-[10px] text-amber-200">{t.lMockSaveLabel}</p>
                    <p className="text-base font-black text-amber-300 mt-0.5">{t.lMockSaveVal}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Compact Small Partner Banks Strip */}
      <section className="w-full py-6 px-3 sm:px-6">
        <div className="max-w-6xl mx-auto bg-white rounded-3xl p-5 sm:p-6 border border-gray-200/80 shadow-sm">
          <div className="text-center mb-4">
            <h2 className="text-base sm:text-lg font-extrabold text-gray-900">{t.lBanksTitle}</h2>
            <p className="text-[11px] sm:text-xs text-gray-500 mt-0.5">{t.lBanksSub}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {getBankItems.map((bank, idx) => (
              <div
                key={bank.key}
                onClick={() => navigate('register-page')}
                className="flex items-center gap-2 bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-primary-400 rounded-xl p-2 cursor-pointer transition-all"
              >
                <img
                  src={bank.logo}
                  alt={bank.name}
                  loading="lazy"
                  className="w-8 h-8 rounded-lg object-cover shrink-0 border border-gray-200 bg-white"
                />
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-[11px] font-extrabold text-gray-800 truncate leading-tight">
                    {bank.name}
                  </p>
                  {idx < 3 && (
                    <span className="inline-flex items-center gap-1 text-[9px] font-black text-orange-600">
                      <span className="hot-fire-badge px-1 py-0.2 rounded text-[8px]">
                        {lang === 'en' ? 'HOT' : 'হট'}
                      </span>
                      {formatNum(bank.hotRate)}%
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Asymmetric Bento Grid Features */}
      <section className="w-full py-8 px-3 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-7">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">{t.lBentoTitle}</h2>
            <p className="text-xs md:text-sm text-gray-500 mt-1">{t.lBentoSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-left">
            {/* Big Featured Hot Rate Card */}
            <div className="md:col-span-7 bg-gradient-to-br from-primary-800 to-emerald-600 text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center gap-2 mb-4">
                <span className="hot-fire-badge px-3 py-1 rounded-full text-xs font-black">
                  {lang === 'en' ? 'HOT OFFER' : 'হট অফার'}
                </span>
                <span className="bg-white/20 text-white px-3 py-1 rounded-full text-xs font-extrabold">
                  {formatNum(2.1)}% & {formatNum(2.15)}%
                </span>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold mb-2">{t.lBento1Title}</h3>
                <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">{t.lBento1Desc}</p>
              </div>
            </div>

            {/* Golden-Emerald Savings Profit Card */}
            <div className="md:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-300 shadow-sm flex flex-col justify-between">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center text-2xl font-black mb-4">
                +{formatNum(4.5)}%
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 mb-2">{t.lBento2Title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{t.lBento2Desc}</p>
              </div>
            </div>

            {/* 5-Minute Approval Card */}
            <div className="md:col-span-5 bg-white rounded-3xl p-6 border border-gray-200 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-primary-700 flex items-center justify-center text-2xl shrink-0">
                <i className="bx bxs-zap" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-gray-900 mb-1">{t.lBento3Title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{t.lBento3Desc}</p>
              </div>
            </div>

            {/* Mobile & Bank Withdraw Card */}
            <div className="md:col-span-7 bg-white rounded-3xl p-6 border border-gray-200 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-primary-700 flex items-center justify-center text-2xl shrink-0">
                <i className="bx bxs-bank" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-gray-900 mb-1">{t.lBento4Title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{t.lBento4Desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Loan & Savings Calculator */}
      <section className="w-full py-8 px-3 sm:px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-200 shadow-lg">
          <div className="text-center mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">{t.lCalcTitle}</h2>
            <p className="text-xs text-gray-500 mt-1">{t.lCalcSub}</p>
          </div>

          <div className="grid grid-cols-2 gap-2 max-w-md mx-auto mb-6 bg-gray-100 p-1.5 rounded-2xl">
            <button
              type="button"
              onClick={() => setCalcTab('loan')}
              className={`py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition-all ${
                calcTab === 'loan' ? 'bg-primary-700 text-white shadow' : 'text-gray-600'
              }`}
            >
              {t.lCalcTabLoan}
            </button>
            <button
              type="button"
              onClick={() => setCalcTab('savings')}
              className={`py-2.5 rounded-xl font-extrabold text-xs sm:text-sm transition-all ${
                calcTab === 'savings' ? 'bg-primary-700 text-white shadow' : 'text-gray-600'
              }`}
            >
              {t.lCalcTabSavings}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-5 text-left">
              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-gray-600">{t.lCalcAmount}</span>
                  <span className="text-primary-700 font-black text-sm">
                    ৳ {formatNum(calcAmount)}
                  </span>
                </div>
                <input
                  type="range"
                  min={5000}
                  max={500000}
                  step={5000}
                  value={calcAmount}
                  onChange={(e) => setCalcAmount(Number(e.target.value))}
                  className="w-full accent-primary-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-gray-600">{t.lCalcMonths}</span>
                  <span className="text-primary-700 font-black text-sm">
                    {formatNum(calcMonths)} {t.month}
                  </span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={36}
                  step={3}
                  value={calcMonths}
                  onChange={(e) => setCalcMonths(Number(e.target.value))}
                  className="w-full accent-primary-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="bg-primary-50 rounded-2xl p-5 border border-primary-200 text-left space-y-3">
              {calcTab === 'loan' ? (
                <>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-600">{t.lCalcMonthlyEmi}</span>
                    <span className="text-2xl font-black text-primary-800">
                      ৳ {formatNum(loanMonthlyEmi)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs border-t border-primary-200 pt-2">
                    <span className="text-gray-600 font-semibold">{t.lCalcTotalRepay}</span>
                    <span className="font-extrabold text-gray-900">৳ {formatNum(loanTotal)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('register-page')}
                    className="w-full py-3 bg-primary-700 hover:bg-primary-800 text-white rounded-xl font-extrabold text-xs shadow transition-all active:scale-95"
                  >
                    {t.lCalcApplyBtn} →
                  </button>
                </>
              ) : (
                <>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-600">{t.lCalcMonthlyProfit}</span>
                    <span className="text-2xl font-black text-emerald-700">
                      + ৳ {formatNum(savingsMonthlyProfit)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs border-t border-primary-200 pt-2">
                    <span className="text-gray-600 font-semibold">{t.lCalcTotalWithProfit}</span>
                    <span className="font-extrabold text-gray-900">৳ {formatNum(savingsTotalEnd)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('register-page')}
                    className="w-full py-3 bg-primary-700 hover:bg-primary-800 text-white rounded-xl font-extrabold text-xs shadow transition-all active:scale-95"
                  >
                    {t.lCalcSaveBtn} →
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Stats Counter Ribbon */}
      <section className="w-full py-10 px-4 md:px-12 bg-gradient-to-r from-[#022c22] via-primary-900 to-primary-800 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-xl md:text-2xl font-extrabold mb-6 text-emerald-50">
            {t.lStatsTitle}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {t.lStats.map((st, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur border border-amber-300/30 rounded-2xl p-5 text-center shadow-lg"
              >
                <i className={`bx ${STAT_ICONS[idx]} text-3xl text-amber-300 mb-2`} />
                <h3 className="text-2xl md:text-3xl font-black text-white">{st.v}</h3>
                <p className="text-xs text-emerald-100 mt-1 font-semibold">{st.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Connected 3-Step Roadmap */}
      <section className="w-full py-12 px-4 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 text-center mb-8">
            {t.lStepsTitle}
          </h2>
          <div className="space-y-4">
            {t.lSteps.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 bg-gray-50 border border-gray-200 rounded-2xl p-5 text-left hover:border-primary-400 transition-colors"
              >
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary-700 to-emerald-500 text-white font-black text-lg flex items-center justify-center shrink-0 shadow">
                  {step.n}
                </div>
                <div>
                  <h3 className="font-extrabold text-gray-900 text-sm sm:text-base">{step.t}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">{step.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Live Payouts Ticker */}
      <section className="w-full py-5 bg-primary-900 text-white border-y-2 border-amber-400/50 overflow-hidden">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4">
          <div className="flex items-center gap-2.5 shrink-0 mr-5">
            <span className="relative flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500" />
            </span>
            <span className="font-extrabold text-xs sm:text-sm">{t.lLivePayoutTitle}</span>
          </div>
          <div className="ticker-wrapper flex-1">
            <div className="ticker-text font-medium text-xs sm:text-sm text-emerald-100">
              {t.lLivePayoutText}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Customer Reviews (20 Real Photos) */}
      <section className="w-full py-12 px-4 md:px-12 bg-[#f4f7f5]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">{t.lReviewsTitle}</h2>
          <p className="text-xs md:text-sm text-gray-500 mb-8">{t.lReviewsSub}</p>
          <CustomerReviews variant="grid" />
        </div>
      </section>

      {/* 10. 2-Column Modern FAQ */}
      <section className="w-full py-12 px-4 md:px-12 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">{t.lFaqTitle}</h2>
            <p className="text-xs md:text-sm text-gray-500">{t.lFaqSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {t.lFaqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="border-2 border-primary-100 rounded-2xl overflow-hidden bg-gray-50/70 transition-all h-fit"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-extrabold text-xs sm:text-sm text-gray-900 gap-3"
                  >
                    <span>{item.q}</span>
                    <i
                      className={`bx bx-chevron-down text-2xl text-primary-600 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs text-gray-600 leading-relaxed border-t border-primary-100 pt-3 bg-white">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Deep Royal Emerald Support Banner + Footer */}
      <footer className="w-full bg-gradient-to-b from-[#064e3b] to-[#022c22] text-white pt-12 mt-auto">
        <div className="max-w-6xl mx-auto px-4 md:px-12">
          {/* Support CTA inside Top of Footer */}
          <div className="bg-white/10 backdrop-blur border border-amber-300/35 rounded-3xl p-6 sm:p-8 text-center mb-10">
            <h2 className="text-xl sm:text-2xl font-extrabold mb-2">{t.lCtaTitle}</h2>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-xl mx-auto mb-5">{t.lCtaSub}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('register-page')}
                className="w-full sm:w-auto px-7 py-3 bg-amber-300 hover:bg-amber-200 text-emerald-950 font-extrabold text-xs sm:text-sm rounded-xl shadow active:scale-95 transition-all"
              >
                {t.lCtaBtn}
              </button>
              <button
                type="button"
                onClick={openWhatsApp}
                className="w-full sm:w-auto px-7 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow active:scale-95 transition-all flex items-center justify-center gap-1.5"
              >
                <i className="bx bxl-whatsapp text-lg" /> {t.waSupport}
              </button>
            </div>
          </div>

          {/* Browser-Only Bottom App Download Strip */}
          {!isStandalone && (
            <div className="bg-white rounded-2xl p-4 sm:p-5 text-gray-900 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 text-left">
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src="./icon-192.png"
                  alt={brandName}
                  className="w-11 h-11 rounded-xl border border-primary-200 p-0.5 shrink-0"
                />
                <div className="min-w-0">
                  <h4 className="font-extrabold text-xs sm:text-sm truncate text-primary-900">
                    {t.footerInstallBanner}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-gray-600 truncate">{t.footerInstallSub}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={triggerInstallApp}
                disabled={isDownloading}
                className="w-full sm:w-auto shrink-0 bg-primary-700 hover:bg-primary-800 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow active:scale-95 transition-all flex items-center justify-center gap-1.5 disabled:opacity-75"
              >
                <i className={`bx ${isDownloading ? 'bx-loader-alt bx-spin' : 'bx-download'} text-base`} />
                {isDownloading ? t.pwaDownloadingBtn : t.footerInstallBtn}
              </button>
            </div>
          )}

          {/* Footer Links */}
          <div className="pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left border-b border-white/15">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-white p-0.5 shadow">
                  <img src={appLogo} className="w-full h-full object-contain rounded-full" alt="Logo" />
                </div>
                <span className="font-extrabold text-xl text-white">{brandName}</span>
              </div>
              <p className="text-xs text-emerald-100/85 leading-relaxed">{t.fDesc}</p>
            </div>
            <div>
              <h4 className="font-bold text-xs text-amber-300 uppercase tracking-wider mb-3">
                {t.fCompany}
              </h4>
              <ul className="space-y-2 text-xs text-emerald-100/85">
                <li><button type="button" onClick={() => navigate('login-page')} className="hover:text-white">{t.fAbout}</button></li>
                <li><button type="button" onClick={() => setCustomerCareOpen(true)} className="hover:text-white">{t.fContact}</button></li>
                <li><button type="button" onClick={() => navigate('login-page')} className="hover:text-white">{t.fFaq}</button></li>
                <li><button type="button" onClick={() => navigate('login-page')} className="hover:text-white">{t.fPrivacy}</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xs text-amber-300 uppercase tracking-wider mb-3">
                {t.fProducts}
              </h4>
              <ul className="space-y-2 text-xs text-emerald-100/85">
                <li><button type="button" onClick={() => navigate('register-page')} className="hover:text-white">{t.fP1}</button></li>
                <li><button type="button" onClick={() => navigate('register-page')} className="hover:text-white">{t.fP2}</button></li>
                <li><button type="button" onClick={() => navigate('register-page')} className="hover:text-white">{t.fP3}</button></li>
                <li><button type="button" onClick={() => navigate('register-page')} className="hover:text-white">{t.fP4}</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xs text-amber-300 uppercase tracking-wider mb-3">
                {t.fContactTitle}
              </h4>
              <ul className="space-y-2 text-xs text-emerald-100/85">
                <li>{t.fAddress}</li>
                <li>{DEFAULT_SUPPORT_EMAIL}</li>
                <li>+880 31-524120</li>
              </ul>
              <p className="text-[11px] text-amber-200 font-extrabold mt-3">
                {t.fMember} BASIS • e-CAB
              </p>
            </div>
          </div>

          <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-200/80">
            <p>© 2026 <strong className="text-white">{brandName}</strong>. {t.fRights}</p>
            <div className="flex items-center gap-3">
              <span>{t.fSocial}</span>
              <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center"><i className="bx bxl-facebook" /></span>
              <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center"><i className="bx bxl-linkedin" /></span>
              <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center"><i className="bx bxl-youtube" /></span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
