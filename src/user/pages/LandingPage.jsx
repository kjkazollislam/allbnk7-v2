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
    lang,
    changeAppLanguage,
    t,
  } = useApp();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="flex flex-col min-h-screen bg-[#f4fbf8]">
      {/* Top Landing Navbar */}
      <header className="w-full ios-glass-header sticky top-0 z-50 px-3 sm:px-6 md:px-12 pb-3 flex items-center justify-between gap-2">
        <div
          className="flex items-center gap-2 cursor-pointer shrink-0"
          onClick={() => navigate('landing-page')}
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary-600 flex items-center justify-center p-1 shadow-md">
            <img src={appLogo} className="w-full h-full object-contain rounded-lg" alt="Logo" />
          </div>
          <span className="font-extrabold text-base sm:text-xl text-primary-800 tracking-tight">
            {brandName}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Language Switcher Pill */}
          <div className="flex items-center bg-white/90 border border-primary-200 rounded-xl p-0.5 shadow-sm">
            <button
              type="button"
              onClick={() => changeAppLanguage('bn')}
              className={`px-2 sm:px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-extrabold transition-all ${
                lang === 'bn' ? 'bg-primary-600 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              বাং
            </button>
            <button
              type="button"
              onClick={() => changeAppLanguage('en')}
              className={`px-2 sm:px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-extrabold transition-all ${
                lang === 'en' ? 'bg-primary-600 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => navigate('login-page')}
            className="px-2.5 sm:px-3.5 py-1.5 rounded-xl font-bold text-[11px] sm:text-xs md:text-sm text-primary-700 bg-primary-50 hover:bg-primary-100 border border-primary-200 transition-all active:scale-95 flex items-center gap-1"
          >
            <i className="bx bx-log-in-circle text-sm sm:text-base" />
            <span className="hidden xs:inline sm:inline">{t.lLogin}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('register-page')}
            className="px-2.5 sm:px-3.5 py-1.5 rounded-xl font-bold text-[11px] sm:text-xs md:text-sm text-white bg-gradient-to-r from-primary-700 to-primary-500 shadow-md hover:opacity-95 transition-all active:scale-95 flex items-center gap-1"
          >
            <i className="bx bx-user-plus text-sm sm:text-base" />
            <span>{t.lRegister}</span>
          </button>
        </div>
      </header>

      {/* TOP DEDICATED APP DOWNLOAD CARD (Visible in Browser, Hidden inside Standalone App) */}
      {!isStandalone && (
        <div className="max-w-5xl mx-auto px-4 pt-4 w-full">
          <div className="bg-gradient-to-r from-emerald-900 via-primary-800 to-primary-700 rounded-2xl p-4 sm:p-5 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-emerald-400/40">
            <div className="flex items-center gap-3.5 text-left w-full sm:w-auto">
              <img
                src="./icon-192.png"
                alt={brandName}
                className="w-12 h-12 rounded-2xl border-2 border-white/80 bg-white p-0.5 shadow-md shrink-0"
              />
              <div>
                <h3 className="font-extrabold text-sm sm:text-base text-white">{t.landingAppCardTitle}</h3>
                <p className="text-[11px] sm:text-xs text-emerald-100 mt-0.5">{t.landingAppCardSub}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={triggerInstallApp}
              className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-emerald-50 text-primary-800 font-extrabold text-xs sm:text-sm rounded-xl shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 shrink-0"
            >
              <i className="bx bx-download text-lg" /> {t.downloadAppBtn}
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="w-full bg-gradient-to-br from-[#ecfdf5] via-[#f0fdf9] to-[#f4f5f7] py-12 md:py-20 px-4 md:px-12 border-b border-primary-100 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/90 border border-primary-200 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold text-primary-700 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-primary-600 animate-ping" /> {t.lBadge}
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight max-w-3xl mx-auto">
            {t.lHeroTitle1} <span className="text-primary-600">{t.lHeroTitleHighlight}</span> {t.lHeroTitle2}
          </h1>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto">
            {t.lHeroSub}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
            <button
              type="button"
              onClick={() => navigate('register-page')}
              className="w-full sm:w-auto px-7 py-4 rounded-2xl font-extrabold text-sm md:text-base text-white bg-gradient-to-r from-primary-800 via-primary-600 to-primary-500 shadow-[0_10px_25px_rgba(5,150,105,0.35)] hover:shadow-[0_15px_30px_rgba(5,150,105,0.5)] hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <i className="bx bx-user-plus text-xl" /> {t.lRegisterFull}
            </button>
            <button
              type="button"
              onClick={() => navigate('login-page')}
              className="w-full sm:w-auto px-7 py-4 rounded-2xl font-extrabold text-sm md:text-base text-primary-800 bg-white hover:bg-primary-50 border-2 border-primary-300 shadow-md hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <i className="bx bx-log-in-circle text-xl" /> {t.lLogin}
            </button>
            {!isStandalone && (
              <button
                type="button"
                onClick={triggerInstallApp}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl font-extrabold text-sm md:text-base text-white bg-gradient-to-r from-emerald-600 to-teal-600 shadow-md hover:opacity-95 active:scale-95 transition-all flex items-center justify-center gap-2 border border-white/30"
              >
                <i className="bx bx-download text-xl" /> {t.downloadAppBtn}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8 text-left">
            <div className="bg-white/90 backdrop-blur p-4 rounded-2xl border border-primary-100 shadow-sm flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 font-black text-xs border border-primary-200">
                {t.lFeat[0].code}
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-xs md:text-sm">{t.lFeat[0].t}</h4>
                <p className="text-[11px] text-gray-500 mt-0.5">{t.lFeat[0].d}</p>
              </div>
            </div>
            <div className="bg-white/90 backdrop-blur p-4 rounded-2xl border border-primary-100 shadow-sm flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 text-2xl border border-primary-200">
                <i className="bx bx-timer" />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-xs md:text-sm">{t.lFeat[1].t}</h4>
                <p className="text-[11px] text-gray-500 mt-0.5">{t.lFeat[1].d}</p>
              </div>
            </div>
            <div className="bg-white/90 backdrop-blur p-4 rounded-2xl border border-primary-100 shadow-sm flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 font-black text-base border border-primary-200">
                {t.lFeat[2].code}
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-xs md:text-sm">{t.lFeat[2].t}</h4>
                <p className="text-[11px] text-gray-500 mt-0.5">{t.lFeat[2].d}</p>
              </div>
            </div>
            <div className="bg-white/90 backdrop-blur p-4 rounded-2xl border border-primary-100 shadow-sm flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 text-2xl border border-primary-200">
                <i className="bx bx-credit-card-front" />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-xs md:text-sm">{t.lFeat[3].t}</h4>
                <p className="text-[11px] text-gray-500 mt-0.5">{t.lFeat[3].d}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="w-full py-10 px-4 md:px-12 bg-gradient-to-r from-primary-900 via-primary-800 to-primary-700 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-xl md:text-2xl font-extrabold mb-6 text-emerald-50">
            {t.lStatsTitle}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {t.lStats.map((st, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-5 text-center shadow-lg"
              >
                <i className={`bx ${STAT_ICONS[idx]} text-3xl text-emerald-300 mb-2`} />
                <h3 className="text-2xl md:text-3xl font-black text-white">{st.v}</h3>
                <p className="text-xs text-emerald-100 mt-1 font-semibold">{st.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Difference Cards Section */}
      <section className="w-full py-12 px-4 md:px-12 bg-[#f4f5f7]">
        <div className="max-w-6xl mx-auto">
          <div className="text-left mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">{t.lDiffTitle}</h2>
            <p className="text-xs md:text-sm text-gray-600 max-w-2xl leading-relaxed">{t.lDiffSub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div className="w-20 h-20 rounded-2xl bg-amber-50 flex items-center justify-center mb-5 shadow-inner border border-amber-100">
                <span className="text-3xl font-black text-amber-500 drop-shadow">0%</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{t.lDiffCards[0].t}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{t.lDiffCards[0].d}</p>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div className="w-20 h-20 rounded-2xl bg-emerald-50 flex items-center justify-center mb-5 shadow-inner border border-emerald-100">
                <i className="bx bxs-wallet-alt text-5xl text-emerald-500 drop-shadow" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{t.lDiffCards[1].t}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{t.lDiffCards[1].d}</p>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div className="w-20 h-20 rounded-2xl bg-emerald-50 flex items-center justify-center mb-5 shadow-inner border border-emerald-100">
                <span className="text-4xl font-black text-primary-600 drop-shadow">%</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{t.lDiffCards[2].t}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{t.lDiffCards[2].d}</p>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div className="w-20 h-20 rounded-2xl bg-indigo-50 flex items-center justify-center mb-5 shadow-inner border border-indigo-100">
                <i className="bx bxs-zap text-5xl text-indigo-500 drop-shadow" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{t.lDiffCards[3].t}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{t.lDiffCards[3].d}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Steps */}
      <section className="w-full py-12 px-4 md:px-12 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-8">{t.lStepsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {t.lSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-gray-50 p-6 rounded-3xl border border-gray-100 shadow-sm relative z-10 hover:-translate-y-1 transition-transform"
              >
                <div
                  className={`w-16 h-16 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg border-4 border-white ${
                    idx === 0 ? 'bg-primary-600' : idx === 1 ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                >
                  {step.n}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{step.t}</h3>
                <p className="text-xs text-gray-500">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Payouts */}
      <section className="w-full py-10 bg-primary-900 text-white border-y-4 border-primary-500 overflow-hidden relative">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4">
          <div className="flex items-center gap-3 shrink-0 mr-6 z-10">
            <span className="relative flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500" />
            </span>
            <h3 className="font-bold text-sm md:text-base tracking-wide">{t.lLivePayoutTitle}</h3>
          </div>
          <div className="ticker-wrapper flex-1">
            <div className="ticker-text font-medium text-sm text-primary-100">
              {t.lLivePayoutText}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="w-full py-12 px-4 md:px-12 bg-[#f4f5f7]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">{t.lReviewsTitle}</h2>
          <p className="text-xs md:text-sm text-gray-500 mb-8">{t.lReviewsSub}</p>
          <CustomerReviews variant="grid" />
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="w-full py-12 px-4 md:px-12 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">{t.lFaqTitle}</h2>
            <p className="text-xs md:text-sm text-gray-500">{t.lFaqSub}</p>
          </div>

          <div className="space-y-3">
            {t.lFaqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="border-2 border-primary-100 rounded-2xl overflow-hidden bg-gray-50/70 transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-extrabold text-sm text-gray-900 gap-3"
                  >
                    <span>{item.q}</span>
                    <i
                      className={`bx bx-chevron-down text-2xl text-primary-600 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-primary-100 pt-3 bg-white">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Support CTA Banner */}
      <section className="w-full py-10 px-4 md:px-12 bg-[#f4f5f7]">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-primary-800 via-primary-700 to-primary-600 rounded-3xl p-8 md:p-10 text-center text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <div className="w-14 h-14 rounded-full bg-white/15 border border-white/30 flex items-center justify-center mx-auto">
              <i className="bx bx-support text-3xl text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold">{t.lCtaTitle}</h2>
            <p className="text-xs md:text-sm text-emerald-100 max-w-xl mx-auto">{t.lCtaSub}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('register-page')}
                className="w-full sm:w-auto px-7 py-3.5 bg-white text-primary-800 font-extrabold text-sm rounded-2xl shadow-md hover:bg-emerald-50 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <i className="bx bx-user-plus text-xl" /> {t.lCtaBtn}
              </button>
              <button
                type="button"
                onClick={openWhatsApp}
                className="w-full sm:w-auto px-7 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-sm rounded-2xl shadow-md border border-white/30 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <i className="bx bxl-whatsapp text-xl" /> {t.waSupport}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-white text-gray-800 pt-10 mt-auto border-t border-gray-200">
        {/* BOTTOM DEDICATED APP DOWNLOAD STRIP (Visible in Browser, Hidden inside Standalone App) */}
        {!isStandalone && (
          <div className="max-w-6xl mx-auto px-4 md:px-12 mb-8">
            <div className="bg-gradient-to-r from-primary-800 via-primary-700 to-primary-600 rounded-2xl p-4 sm:p-5 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 border border-emerald-400/40 text-left">
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src="./icon-192.png"
                  alt={brandName}
                  className="w-11 h-11 rounded-xl bg-white p-0.5 border border-white/80 shrink-0 shadow"
                />
                <div className="min-w-0">
                  <h4 className="font-extrabold text-xs sm:text-sm truncate">{t.footerInstallBanner}</h4>
                  <p className="text-[10px] sm:text-xs text-emerald-100 truncate">{t.footerInstallSub}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={triggerInstallApp}
                className="w-full sm:w-auto shrink-0 bg-white hover:bg-emerald-50 text-primary-800 font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-sm active:scale-95 transition-all flex items-center justify-center gap-1.5"
              >
                <i className="bx bx-download text-base" /> {t.footerInstallBtn}
              </button>
            </div>
          </div>
        )}

        <div className="max-w-6xl mx-auto px-4 md:px-12 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-primary-600 flex items-center justify-center p-1 shadow-sm">
                <img src={appLogo} className="w-full h-full object-contain rounded" alt="Logo" />
              </div>
              <span className="font-extrabold text-xl text-gray-900">{brandName}</span>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">{t.fDesc}</p>
          </div>
          <div>
            <div className="inline-block bg-primary-50 text-primary-700 font-bold text-xs px-4 py-1.5 rounded-full mb-4 shadow-sm border border-primary-100">
              {t.fCompany}
            </div>
            <ul className="space-y-2.5 text-xs text-gray-600">
              <li><button type="button" onClick={() => navigate('login-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fAbout}</button></li>
              <li><button type="button" onClick={() => setCustomerCareOpen(true)} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fContact}</button></li>
              <li><button type="button" onClick={() => navigate('login-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fFaq}</button></li>
              <li><button type="button" onClick={() => navigate('login-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fPrivacy}</button></li>
            </ul>
          </div>
          <div>
            <div className="inline-block bg-primary-50 text-primary-700 font-bold text-xs px-4 py-1.5 rounded-full mb-4 shadow-sm border border-primary-100">
              {t.fProducts}
            </div>
            <ul className="space-y-2.5 text-xs text-gray-600">
              <li><button type="button" onClick={() => navigate('register-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fP1}</button></li>
              <li><button type="button" onClick={() => navigate('register-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fP2}</button></li>
              <li><button type="button" onClick={() => navigate('register-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fP3}</button></li>
              <li><button type="button" onClick={() => navigate('register-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fP4}</button></li>
            </ul>
          </div>
          <div>
            <div className="inline-block bg-primary-50 text-primary-700 font-bold text-xs px-4 py-1.5 rounded-full mb-4 shadow-sm border border-primary-100">
              {t.fContactTitle}
            </div>
            <ul className="space-y-3 text-xs text-gray-700">
              <li className="flex items-start gap-2.5"><i className="bx bxs-map text-primary-600 text-base mt-0.5" /> <span>{t.fAddress}</span></li>
              <li className="flex items-center gap-2.5"><i className="bx bxs-envelope text-primary-600 text-base" /> <span>{DEFAULT_SUPPORT_EMAIL}</span></li>
              <li className="flex items-center gap-2.5"><i className="bx bxs-phone-call text-primary-600 text-base" /> <span>+880 31-524120</span></li>
            </ul>
            <div className="mt-4 border border-gray-200 rounded-xl p-3 bg-gray-50">
              <p className="text-[10px] text-gray-500 mb-1">{t.fMember}</p>
              <div className="flex items-center gap-4 font-black text-sm tracking-wider">
                <span className="text-emerald-600">BASIS</span> • <span className="text-sky-600">e-CAB</span>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-gray-50 py-4 px-4 md:px-12 border-t border-gray-200">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
            <p>© 2026 <strong className="text-gray-900">{brandName}</strong>. {t.fRights}</p>
            <div className="flex items-center gap-3">
              <span>{t.fSocial}</span>
              <span className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600"><i className="bx bxl-facebook" /></span>
              <span className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600"><i className="bx bxl-linkedin" /></span>
              <span className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600"><i className="bx bxl-youtube" /></span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
