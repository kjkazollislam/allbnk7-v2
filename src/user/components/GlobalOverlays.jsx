import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { METHOD_LABELS } from '../../shared/translations';
import { REAL_PHOTO_REVIEWERS } from '../../shared/reviewsData';

const TOAST_AMOUNT_NUMS = [5000, 10000, 20000, 30000, 50000, 100000, 150000];
const TOAST_METHODS = ['bKash', 'Nagad', 'Rocket'];

const CONFETTI_PIECES = [
  { left: '8%', delay: '0s', color: '#10b981', size: '8px' },
  { left: '16%', delay: '0.4s', color: '#f59e0b', size: '10px' },
  { left: '25%', delay: '0.15s', color: '#38bdf8', size: '7px' },
  { left: '34%', delay: '0.7s', color: '#fbbf24', size: '9px' },
  { left: '44%', delay: '0.25s', color: '#34d399', size: '8px' },
  { left: '54%', delay: '0.55s', color: '#f472b6', size: '9px' },
  { left: '64%', delay: '0.1s', color: '#fde047', size: '8px' },
  { left: '74%', delay: '0.6s', color: '#10b981', size: '10px' },
  { left: '83%', delay: '0.3s', color: '#fb923c', size: '7px' },
  { left: '92%', delay: '0.8s', color: '#6ee7b7', size: '9px' },
];

export default function GlobalOverlays() {
  const {
    settings,
    brandName,
    loggedPhone,
    activePage,
    navigate,
    userLoans,
    userBalance,
    spinnerVisible,
    popup,
    closePopup,
    showPopup,
    customerCareOpen,
    setCustomerCareOpen,
    searchOpen,
    setSearchOpen,
    qrOpen,
    setQrOpen,
    approvedCongrats,
    closeApprovedCongrats,
    goToWithdrawFromCongrats,
    installPopupOpen,
    showInstallGuide,
    installStatus,
    installProgress,
    closeInstallStatus,
    triggerInstallApp,
    skipInstallPopup,
    confirmManualInstalled,
    openWhatsApp,
    openLiveChat,
    lang,
    t,
    formatNum,
    formatStatus,
  } = useApp();

  const [supportMenuOpen, setSupportMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [qrStatusKey, setQrStatusKey] = useState('qrStarting');
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [toastDismissed, setToastDismissed] = useState(
    () => sessionStorage.getItem('live_toast_dismissed') === 'true'
  );
  const [toastVisible, setToastVisible] = useState(false);
  const [toastImgErr, setToastImgErr] = useState(false);
  const [toastIdx, setToastIdx] = useState({ reviewerIdx: 0, amountIdx: 4, methodIdx: 0, timeIdx: 2 });

  useEffect(() => {
    if (toastDismissed || !loggedPhone || activePage !== 'home-page') {
      setToastVisible(false);
      return;
    }

    let showTimer = null;
    let hideTimer = null;

    const scheduleNext = () => {
      const delay = Math.floor(Math.random() * (15000 - 4500 + 1)) + 4500;
      showTimer = setTimeout(() => {
        setToastImgErr(false);
        setToastIdx({
          reviewerIdx: Math.floor(Math.random() * REAL_PHOTO_REVIEWERS.length),
          amountIdx: Math.floor(Math.random() * TOAST_AMOUNT_NUMS.length),
          methodIdx: Math.floor(Math.random() * TOAST_METHODS.length),
          timeIdx: Math.floor(Math.random() * 4),
        });
        setToastVisible(true);
        hideTimer = setTimeout(() => {
          setToastVisible(false);
          scheduleNext();
        }, 3800);
      }, delay);
    };

    scheduleNext();
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [toastDismissed, loggedPhone, activePage]);

  const dismissToast = () => {
    setToastDismissed(true);
    setToastVisible(false);
    try {
      sessionStorage.setItem('live_toast_dismissed', 'true');
    } catch {}
  };

  useEffect(() => {
    if (activePage !== 'home-page') {
      setSupportMenuOpen(false);
    }
  }, [activePage]);

  useEffect(() => {
    if (!qrOpen) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((tr) => tr.stop());
        streamRef.current = null;
      }
      return;
    }

    let cancelled = false;
    setQrStatusKey('qrStarting');
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices
        .getUserMedia({ video: { facingMode: 'environment' } })
        .then((stream) => {
          if (cancelled) {
            stream.getTracks().forEach((tr) => tr.stop());
            return;
          }
          streamRef.current = stream;
          if (videoRef.current) videoRef.current.srcObject = stream;
          setQrStatusKey('qrPoint');
        })
        .catch(() => {
          if (!cancelled) setQrStatusKey('qrNoPerm');
        });
    } else {
      setQrStatusKey('qrDirectHint');
    }

    return () => {
      cancelled = true;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((tr) => tr.stop());
        streamRef.current = null;
      }
    };
  }, [qrOpen]);

  const quickServices = [
    { name: t.svcApply, page: 'apply-page', icon: 'bx-shield-plus' },
    { name: t.svcCashout, page: 'cashout-page', icon: 'bx-money-withdraw' },
    { name: t.svcDeposit, page: 'deposit-page', icon: 'bx-wallet' },
    { name: t.svcMyLoans, page: 'my-loans-page', icon: 'bx-spreadsheet' },
    { name: t.svcProfile, page: 'profile-page', icon: 'bx-id-card' },
  ];

  const qLower = searchQuery.toLowerCase().trim();
  const matchedServices = quickServices.filter((s) => s.name.toLowerCase().includes(qLower));
  const matchedTx = userLoans.filter((l) => {
    if (!qLower) return true;
    const statusLabel = formatStatus(l.status).toLowerCase();
    return (
      (l.trx && String(l.trx).toLowerCase().includes(qLower)) ||
      (l.amount && String(l.amount).includes(qLower)) ||
      statusLabel.includes(qLower)
    );
  });

  const isIosDevice = /iphone|ipad|ipod/i.test(navigator.userAgent || '');

  const activeReviewer =
    REAL_PHOTO_REVIEWERS[toastIdx.reviewerIdx % REAL_PHOTO_REVIEWERS.length] ||
    REAL_PHOTO_REVIEWERS[0];
  const toastName = activeReviewer ? activeReviewer[lang === 'en' ? 'en' : 'bn'].name : '';
  const toastPhoto = activeReviewer ? activeReviewer.photo : '';
  const toastAmt = `৳ ${formatNum(TOAST_AMOUNT_NUMS[toastIdx.amountIdx % TOAST_AMOUNT_NUMS.length])}`;
  const toastMethodKey = TOAST_METHODS[toastIdx.methodIdx % TOAST_METHODS.length];
  const toastMethodLabel = (METHOD_LABELS[lang] || METHOD_LABELS.bn)[toastMethodKey];
  const toastTime = t.toastTimes[toastIdx.timeIdx % t.toastTimes.length];

  return (
    <>
      {activePage === 'home-page' && (
        <>
          {supportMenuOpen && (
            <div className="fixed bottom-44 right-4 z-[9998] flex flex-col items-end gap-2.5 animate-fadeIn">
              <button
                onClick={() => setSupportMenuOpen(false)}
                className="bg-gray-800/80 text-white w-8 h-8 rounded-full flex items-center justify-center shadow-md hover:bg-gray-900 active:scale-95 transition-all"
                title={t.hide}
              >
                <i className="bx bx-chevron-down text-xl" />
              </button>
              <button
                onClick={() => {
                  setSupportMenuOpen(false);
                  openWhatsApp();
                }}
                className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-4 py-2.5 rounded-2xl shadow-lg flex items-center gap-2.5 font-bold text-xs hover:scale-105 active:scale-95 transition-all border border-white/40"
              >
                <i className="bx bxl-whatsapp text-xl" /> {t.waSupport}
              </button>
              <button
                onClick={() => {
                  setSupportMenuOpen(false);
                  openLiveChat();
                }}
                className="bg-gradient-to-r from-primary-700 to-primary-500 text-white px-4 py-2.5 rounded-2xl shadow-lg flex items-center gap-2.5 font-bold text-xs hover:scale-105 active:scale-95 transition-all border border-white/40"
              >
                <i className="bx bx-conversation text-xl" /> {t.liveChatBtn}
              </button>
            </div>
          )}

          <button
            onClick={() => setSupportMenuOpen((prev) => !prev)}
            className="fixed bottom-28 right-4 z-[9997] w-14 h-14 bg-gradient-to-br from-primary-700 to-primary-500 text-white rounded-full shadow-[0_6px_20px_rgba(5,150,105,0.45)] flex items-center justify-center hover:scale-105 transition-all duration-300 border-2 border-white"
          >
            <i className={`bx ${supportMenuOpen ? 'bx-x' : 'bx-support'} text-3xl`} />
          </button>
        </>
      )}

      {/* Live Cashout Toast with Real Reviewer Photo & Name */}
      {!toastDismissed && loggedPhone && activePage === 'home-page' && (
        <div
          className={`fixed bottom-28 left-3 z-[9996] w-[272px] max-w-[calc(100vw-24px)] transition-all duration-500 ease-out ${
            toastVisible
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
          }`}
        >
          <div className="live-toast-card backdrop-blur-xl rounded-2xl p-3 pr-8 flex items-center gap-3 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-400 via-primary-500 to-emerald-600" />

            <button
              type="button"
              onClick={dismissToast}
              title={t.closeBtn}
              className="absolute top-2 right-2 w-5 h-5 rounded-full bg-gray-100 hover:bg-red-500 text-gray-500 hover:text-white flex items-center justify-center transition-colors z-20 cursor-pointer"
            >
              <i className="bx bx-x text-sm font-bold" />
            </button>

            <div className="relative w-11 h-11 rounded-full shrink-0">
              {toastPhoto && !toastImgErr ? (
                <img
                  src={toastPhoto}
                  alt={toastName}
                  onError={() => setToastImgErr(true)}
                  className="w-11 h-11 rounded-full object-cover object-top border-2 border-primary-500 shadow-md bg-primary-50"
                />
              ) : (
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald-500 to-primary-700 text-white flex items-center justify-center border-2 border-white shadow-md">
                  <i className="bx bxs-user text-xl" />
                </div>
              )}
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white animate-pulse" />
            </div>

            <div className="text-left min-w-0 flex-1">
              <p className="font-extrabold text-gray-900 text-xs truncate">{toastName}</p>
              <p className="text-[11px] font-bold text-primary-700 leading-snug mt-0.5">
                {toastAmt}{' '}
                <span className="text-gray-500 font-semibold">{t.toastWithdrawOk}</span>
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                <span
                  className={`font-extrabold px-1.5 py-0.5 rounded-md text-[9.5px] leading-none border ${
                    toastMethodKey === 'bKash'
                      ? 'text-pink-600 bg-pink-50 border-pink-200'
                      : toastMethodKey === 'Nagad'
                      ? 'text-orange-600 bg-orange-50 border-orange-200'
                      : 'text-purple-700 bg-purple-50 border-purple-200'
                  }`}
                >
                  {toastMethodLabel}
                </span>
                <span className="text-[10px] text-gray-400">{toastTime}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* REAL-TIME LOAN APPROVAL CONGRATULATIONS CELEBRATION POPUP */}
      {approvedCongrats && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-[10002] backdrop-blur-md p-4">
          <div className="congrats-pop-card bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 text-center relative border-4 border-emerald-500 overflow-hidden">
            {/* Falling Confetti Animation */}
            {CONFETTI_PIECES.map((c, idx) => (
              <span
                key={idx}
                className="confetti-piece"
                style={{
                  left: c.left,
                  animationDelay: c.delay,
                  backgroundColor: c.color,
                  width: c.size,
                  height: c.size,
                }}
              />
            ))}

            <button
              type="button"
              onClick={closeApprovedCongrats}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gray-100 hover:bg-red-50 text-gray-500 hover:text-red-600 flex items-center justify-center z-20 transition-colors"
              title={t.congratsCloseBtn}
            >
              <i className="bx bx-x text-2xl" />
            </button>

            <div className="relative z-10">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-primary-700 text-white flex items-center justify-center mx-auto mb-3 border-4 border-amber-300 congrats-badge-glow">
                <i className="bx bxs-trophy text-4xl text-amber-200 animate-bounce" />
              </div>

              <span className="inline-block bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-3 py-1 rounded-full border border-emerald-300 mb-2">
                {t.congratsBadge}
              </span>

              <h3 className="text-xl font-black text-gray-900 mb-1.5 leading-snug">
                {t.congratsTitle}
              </h3>
              <p className="text-xs text-gray-600 mb-4 leading-relaxed">{t.congratsSub}</p>

              <div className="bg-primary-50/90 border border-primary-200 rounded-2xl p-3.5 mb-5 text-left space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-600 font-semibold">{t.congratsLoanAmt}</span>
                  <span className="font-extrabold text-gray-900">৳ {formatNum(approvedCongrats.loanAmt)}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-600 font-semibold">{t.congratsDepositBack}</span>
                  <span className="font-extrabold text-emerald-700">+ ৳ {formatNum(approvedCongrats.depositAmt)}</span>
                </div>
                <div className="flex justify-between items-center text-sm pt-1.5 border-t border-primary-200">
                  <span className="font-extrabold text-primary-900">{t.congratsAvailBal}</span>
                  <span className="font-black text-primary-700 text-base">৳ {formatNum(userBalance)}</span>
                </div>
                {approvedCongrats.trx && (
                  <p className="text-[10px] text-gray-500 font-mono text-center pt-1">
                    TrxID: {approvedCongrats.trx}
                  </p>
                )}
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={goToWithdrawFromCongrats}
                  className="w-full py-3.5 bg-gradient-to-r from-primary-800 via-primary-600 to-emerald-500 text-white rounded-xl font-extrabold text-sm shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
                >
                  <i className="bx bx-money-withdraw text-xl" /> {t.congratsWithdrawBtn}
                </button>
                <button
                  type="button"
                  onClick={closeApprovedCongrats}
                  className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold text-xs transition-colors"
                >
                  {t.congratsCloseBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global PWA Download / Installing Progress & Success Overlay */}
      {installStatus !== 'idle' && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-[10000] backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xs w-full p-6 text-center relative border-4 border-primary-600">
            {installStatus === 'downloading' ? (
              <>
                <div className="relative w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-4 border-primary-100 border-t-primary-600 animate-spin" />
                  <div className="w-16 h-16 rounded-full bg-white shadow-md p-1 overflow-hidden border border-primary-200">
                    <img
                      src="./icon-192.png"
                      alt={brandName}
                      className="w-full h-full object-contain rounded-full"
                    />
                  </div>
                </div>
                <h3 className="text-lg font-extrabold text-gray-900 mb-1.5">
                  {t.pwaDownloadingTitle}
                </h3>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">{t.pwaDownloadingSub}</p>

                <div className="w-full bg-gray-200 rounded-full h-3.5 overflow-hidden border border-gray-300/60 mb-2">
                  <div
                    className="h-full bg-gradient-to-r from-primary-700 via-emerald-500 to-primary-400 rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${installProgress}%` }}
                  />
                </div>
                <p className="text-xs font-black text-primary-700 tracking-wide">
                  {formatNum(installProgress)}%
                </p>
              </>
            ) : (
              <>
                <div className="relative w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-emerald-50 border-4 border-emerald-500 flex items-center justify-center shadow-lg animate-bounce">
                    <i className="bx bx-check text-5xl text-emerald-600" />
                  </div>
                </div>
                <h3 className="text-lg font-extrabold text-emerald-800 mb-1.5">
                  {t.pwaInstalledTitle}
                </h3>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">{t.pwaInstalledSub}</p>

                <div className="w-full bg-emerald-100 rounded-full h-3 overflow-hidden mb-5">
                  <div className="h-full w-full bg-gradient-to-r from-primary-700 to-emerald-500 rounded-full" />
                </div>

                <button
                  type="button"
                  onClick={closeInstallStatus}
                  className="w-full py-3.5 bg-gradient-to-r from-primary-800 to-primary-600 text-white rounded-xl font-extrabold text-xs shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2"
                >
                  <i className="bx bx-check-circle text-lg" /> {t.pwaInstalledBtn}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* PWA Install App Popup */}
      {installPopupOpen && installStatus === 'idle' && !approvedCongrats && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9998] backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xs w-full p-6 text-center relative border-4 border-primary-600">
            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center mx-auto mb-3 shadow-lg border-2 border-primary-500 overflow-hidden p-1">
              <img
                src="./icon-192.png"
                alt={brandName}
                className="w-full h-full object-contain rounded-full"
              />
            </div>

            <span className="inline-block bg-primary-50 text-primary-700 text-[10px] font-extrabold px-3 py-1 rounded-full border border-primary-200 mb-2">
              {brandName}
            </span>

            <h3 className="text-lg font-extrabold text-gray-900 mb-2">{t.installTitle}</h3>
            <p className="text-xs text-gray-600 mb-5 leading-relaxed">{t.installSub}</p>

            {showInstallGuide && (
              <div className="mb-4 bg-amber-50 border border-amber-200 rounded-2xl p-3 text-[11px] font-bold text-amber-900 leading-relaxed text-left flex items-start gap-2">
                <i className="bx bx-info-circle text-lg text-amber-600 shrink-0 mt-0.5" />
                <span>{isIosDevice ? t.installIosGuide : t.installAndroidGuide}</span>
              </div>
            )}

            <div className="space-y-2.5">
              {!showInstallGuide ? (
                <button
                  type="button"
                  onClick={triggerInstallApp}
                  className="w-full py-3.5 bg-gradient-to-r from-primary-800 to-primary-600 text-white rounded-xl font-extrabold text-xs shadow-md transition-transform active:scale-95 flex items-center justify-center gap-2"
                >
                  <i className="bx bx-download text-lg" /> {t.installBtn}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={confirmManualInstalled}
                  className="w-full py-3.5 bg-gradient-to-r from-primary-800 to-primary-600 text-white rounded-xl font-extrabold text-xs shadow-md transition-transform active:scale-95 flex items-center justify-center gap-2"
                >
                  <i className="bx bx-check-circle text-lg" /> {t.installDoneBtn}
                </button>
              )}

              <button
                type="button"
                onClick={skipInstallPopup}
                className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold text-xs transition-colors"
              >
                {t.installSkip}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Customer Care Modal */}
      {customerCareOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[9999] backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xs w-full p-6 text-center relative border border-gray-100">
            <div className="mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-primary-50 text-primary-600 border border-primary-100 shadow-inner">
              <i className="bx bx-support text-4xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{t.custCareTitle}</h3>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">{t.custCareDesc}</p>
            <div className="space-y-3">
              <button
                onClick={openWhatsApp}
                className="w-full py-3.5 rounded-xl font-bold text-white shadow-md bg-gradient-to-r from-emerald-500 to-green-600 flex justify-center items-center gap-2 active:scale-95 transition-transform"
              >
                <i className="bx bxl-whatsapp text-xl" /> {t.custCareWa}
              </button>
              <button
                onClick={() => {
                  setCustomerCareOpen(false);
                  openLiveChat();
                }}
                className="w-full py-3.5 rounded-xl font-bold text-white shadow-md bg-gradient-to-r from-primary-700 to-primary-500 flex justify-center items-center gap-2 active:scale-95 transition-transform"
              >
                <i className="bx bx-chat text-xl" /> {t.custCareChat}
              </button>
              <button
                onClick={() => setCustomerCareOpen(false)}
                className="w-full py-3 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* App Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 bg-black/60 z-[9998] flex items-start justify-center pt-16 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-5 border border-gray-100 animate-fadeIn">
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <h3 className="font-bold text-gray-800 flex items-center gap-2 text-base">
                <i className="bx bx-search-alt text-primary-600 text-xl" /> {t.searchTitle}
              </h3>
              <button
                onClick={() => setSearchOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-red-50 hover:text-red-600"
              >
                <i className="bx bx-x text-xl" />
              </button>
            </div>
            <div className="relative mb-4">
              <i className="bx bx-search absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-primary-600"
              />
            </div>
            <div className="max-h-72 overflow-y-auto space-y-2.5 pr-1 hide-scrollbar ios-scroll">
              {matchedServices.map((s) => (
                <div
                  key={s.page}
                  onClick={() => {
                    setSearchOpen(false);
                    navigate(s.page);
                  }}
                  className="flex items-center justify-between p-3 bg-primary-50/60 hover:bg-primary-50 rounded-xl border border-primary-100 cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <i className={`bx ${s.icon} text-lg text-primary-600`} />
                    <span className="text-xs font-bold text-gray-800">{s.name}</span>
                  </div>
                  <i className="bx bx-chevron-right text-gray-400" />
                </div>
              ))}
              {matchedTx.map((tx) => (
                <div
                  key={tx.id}
                  onClick={() => {
                    setSearchOpen(false);
                    navigate(tx.type === 'SAVINGS' ? 'savings-page' : 'my-loans-page');
                  }}
                  className="p-3 bg-white rounded-xl border border-gray-200 flex items-center justify-between cursor-pointer hover:border-primary-400"
                >
                  <div className="text-left">
                    <p className="text-xs font-bold text-gray-800">
                      {tx.type === 'CASHOUT'
                        ? t.inCashoutTx
                        : tx.type === 'SAVINGS'
                        ? t.inSavingsTx
                        : t.inLoanTx}{' '}
                      — ৳ {formatNum(tx.amount)}
                    </p>
                    <p className="text-[10px] text-gray-500 font-mono">TrxID: {tx.trx}</p>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-gray-100 text-gray-700">
                    {formatStatus(tx.status)}
                  </span>
                </div>
              ))}
              {matchedServices.length === 0 && matchedTx.length === 0 && (
                <p className="text-xs text-gray-400 text-center py-6">{t.searchEmpty}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* QR Scanner Modal */}
      {qrOpen && (
        <div className="fixed inset-0 bg-black/80 z-[9999] flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 text-center relative overflow-hidden border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800 text-base flex items-center gap-2">
                <i className="bx bx-qr-scan text-primary-600 text-xl" /> {t.qrTitle}
              </h3>
              <button
                onClick={() => setQrOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-red-50 hover:text-red-600"
              >
                <i className="bx bx-x text-xl" />
              </button>
            </div>
            <div className="relative w-full aspect-square bg-gray-900 rounded-2xl overflow-hidden mb-4 border-2 border-primary-500 flex items-center justify-center">
              <video ref={videoRef} className="w-full h-full object-cover" autoPlay playsInline muted />
              <div className="absolute inset-8 border-2 border-dashed border-white/70 rounded-xl pointer-events-none flex items-center justify-center">
                <div className="w-full h-0.5 bg-primary-500 animate-ping" />
              </div>
              <p className="absolute bottom-3 left-0 right-0 text-[11px] text-white bg-black/60 py-1 px-2 mx-4 rounded-lg">
                {t[qrStatusKey]}
              </p>
            </div>
            <p className="text-xs text-gray-500 mb-4">{t.qrDesc}</p>
            <button
              onClick={() => {
                setQrOpen(false);
                navigate('deposit-page');
                showPopup(t.qrReadyTitle, t.qrReadyMsg, 'success');
              }}
              className="w-full py-3.5 bg-gradient-to-r from-primary-800 to-primary-600 text-white rounded-xl font-bold text-xs shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              <i className="bx bx-check-shield text-lg" /> {t.qrBtn}
            </button>
          </div>
        </div>
      )}

      {/* Loading Spinner */}
      {spinnerVisible && (
        <div className="fixed inset-0 bg-black/60 z-[9999] flex items-center justify-center backdrop-blur-sm">
          <div className="bg-white p-5 rounded-2xl flex flex-col items-center justify-center shadow-2xl">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary-600 mb-3" />
            <p className="text-sm font-bold text-gray-800">{t.wait}</p>
          </div>
        </div>
      )}

      {/* Custom Popup Modal */}
      {popup.open && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[9999] backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xs w-full mx-4 p-6">
            <div
              className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-4 shadow-inner border ${
                popup.type === 'error'
                  ? 'bg-red-50 text-red-500 border-red-100'
                  : popup.type === 'info'
                  ? 'bg-blue-50 text-blue-600 border-blue-100'
                  : 'bg-primary-50 text-primary-600 border-primary-100'
              }`}
            >
              <i
                className={`bx text-6xl ${
                  popup.type === 'error'
                    ? 'bx-x'
                    : popup.type === 'info'
                    ? 'bx-info-circle'
                    : 'bx-check'
                }`}
              />
            </div>
            <h3 className="text-xl font-bold text-center text-gray-800 mb-2">{popup.title}</h3>
            <p className="text-sm text-center text-gray-600 mb-6 leading-relaxed">{popup.message}</p>
            <button
              onClick={closePopup}
              className={`w-full py-3.5 rounded-xl font-bold text-white transition-transform active:scale-95 shadow-md ${
                popup.type === 'error'
                  ? 'bg-gradient-to-r from-red-600 to-red-500'
                  : 'bg-gradient-to-r from-primary-800 to-primary-600'
              }`}
            >
              {t.ok}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
