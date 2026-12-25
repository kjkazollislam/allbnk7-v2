import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import CustomerReviews from '../components/CustomerReviews';
import MenuIcon from '../components/MenuIcons';
import { DEFAULT_SUPPORT_EMAIL, DEFAULT_USER_AVATAR, svgPlaceholder } from '../../shared/helpers';

const MENU_ITEMS = [
  {
    id: 'apply',
    page: 'apply-page',
    boxClass: 'from-emerald-50 to-emerald-100/90 border-emerald-600/85 text-emerald-700 corp-icon-apply',
  },
  {
    id: 'cashout',
    action: 'cashout',
    boxClass: 'from-amber-50 to-orange-100/85 border-amber-600/85 text-amber-700 corp-icon-cashout',
  },
  {
    id: 'deposit',
    page: 'deposit-page',
    boxClass: 'from-blue-50 to-indigo-100/85 border-blue-600/85 text-blue-700 corp-icon-deposit',
  },
  {
    id: 'inbox',
    page: 'inbox-page',
    isInbox: true,
    boxClass: 'from-indigo-50 to-violet-100/85 border-indigo-600/85 text-indigo-700 corp-icon-inbox',
  },
  {
    id: 'myloans',
    page: 'my-loans-page',
    boxClass: 'from-teal-50 to-emerald-100/85 border-teal-600/85 text-teal-700 corp-icon-myloans',
  },
  {
    id: 'update',
    page: 'profile-page',
    boxClass: 'from-sky-50 to-cyan-100/85 border-sky-600/85 text-sky-700 corp-icon-update',
  },
  {
    id: 'support',
    action: 'support',
    boxClass: 'from-green-50 to-emerald-100/90 border-green-600/85 text-green-700 corp-icon-support',
  },
  {
    id: 'about',
    page: 'about-page',
    boxClass: 'from-slate-100 to-amber-50/90 border-slate-600/85 text-slate-700 corp-icon-about',
  },
];

export default function HomePage() {
  const {
    settings,
    brandName,
    appLogo,
    currentUser,
    userBalance,
    navigate,
    darkMode,
    toggleDarkMode,
    lang,
    t,
    formatNum,
    selectBankAndNavigate,
    getBankItems,
    setSearchOpen,
    setCustomerCareOpen,
    unreadInboxCount,
    showPopup,
    isStandalone,
    triggerInstallApp,
    installStatus,
  } = useApp();

  const [isShowingBalance, setIsShowingBalance] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const balanceTimerRef = useRef(null);

  const sliderRef = useRef(null);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  const handleShowBalance = () => {
    if (isShowingBalance) return;
    setIsShowingBalance(true);
    clearTimeout(balanceTimerRef.current);
    balanceTimerRef.current = setTimeout(() => {
      setIsShowingBalance(false);
    }, 5000);
  };

  useEffect(() => {
    return () => clearTimeout(balanceTimerRef.current);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const slider = sliderRef.current;
      if (!slider || isPausedRef.current) return;
      if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10) {
        slider.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        slider.scrollBy({ left: slider.clientWidth, behavior: 'smooth' });
      }
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const handleCashoutClick = () => {
    if (userBalance <= 0) {
      showPopup(t.zeroBalTitle, t.zeroBalMsg, 'error');
    } else {
      navigate('cashout-page');
    }
  };

  const handleMenuClick = (item) => {
    if (item.action === 'cashout') handleCashoutClick();
    else if (item.action === 'support') setCustomerCareOpen(true);
    else navigate(item.page);
  };

  const tickerText =
    lang === 'en' ? t.hDefaultTicker : settings.app_marquee_text || t.hDefaultTicker;

  const headerStyle = settings.app_header_bg
    ? {
        backgroundImage: `url('${settings.app_header_bg}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : undefined;

  const banners = [1, 2, 3, 4].map((i) => {
    const val = settings['app_banner_' + i] || (i === 1 ? settings.app_banner : '');
    return val || svgPlaceholder(`Banner ${i}`, '#047857');
  });

  const bankItems = getBankItems;
  const isDownloading = installStatus === 'downloading';

  return (
    <div className="flex flex-col min-h-screen">
      <main className="text-center w-full mx-auto flex-1 bg-[#f4f5f7] pb-28">
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <i className="bx bxs-coin text-2xl text-primary-500/20 absolute top-[5%] left-[10%] floating-icon" />
          <i className="bx bx-shield-quarter text-xl text-emerald-500/20 absolute top-[8%] right-[15%] floating-icon-delay" />
          <i className="bx bxs-star text-lg text-amber-500/30 absolute top-[12%] left-[25%] floating-icon" />
          <i className="bx bxs-wallet text-3xl text-blue-500/10 absolute top-[6%] right-[35%] floating-icon-delay" />
          <i className="bx bxs-sparkles text-xl text-emerald-500/20 absolute top-[15%] left-[50%] floating-icon" />
          <i className="bx bx-check-shield text-2xl text-emerald-500/20 absolute bottom-[15%] left-[12%] floating-icon" />
          <i className="bx bxs-wallet text-xl text-blue-500/20 absolute bottom-[10%] right-[8%] floating-icon-delay" />
          <i className="bx bx-trending-up text-3xl text-primary-500/10 absolute bottom-[12%] right-[30%] floating-icon-delay" />
        </div>

        {/* Plate 1: Sticky Full-Width Header */}
        <section
          style={headerStyle}
          className="mb-3 sticky top-0 z-40 ios-glass-header pb-5 pt-3 px-3 sm:px-4 shadow-sm transition-all w-full"
        >
          <div className="max-w-xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center space-x-3 text-left min-w-0">
              <img
                onClick={() => navigate('profile-page')}
                src={currentUser?.profilePic || DEFAULT_USER_AVATAR}
                alt="avatar"
                className="object-cover rounded-full bg-white border-2 border-primary-500 shadow-md cursor-pointer hover:scale-105 transition-transform shrink-0"
                style={{ width: '52px', height: '52px' }}
              />
              <div className="min-w-0">
                <div
                  onClick={() => navigate('profile-page')}
                  className="font-extrabold text-base text-gray-900 capitalize flex items-center gap-1 cursor-pointer truncate"
                >
                  <span className="truncate">{currentUser?.name || t.guestUser}</span>
                  <i className="bx bxs-badge-check text-primary-600 shrink-0" />
                </div>

                <div className="mt-1">
                  <div
                    onClick={handleShowBalance}
                    className="inline-flex items-center bg-gradient-to-r from-primary-700 to-primary-600 text-white rounded-full shadow-md cursor-pointer w-[156px] h-8 px-1.5 relative overflow-hidden active:scale-95 transition-all border border-primary-400"
                  >
                    <span
                      className={`absolute left-1 bg-white text-primary-700 rounded-full h-6 w-6 flex items-center justify-center font-black text-sm transition-all duration-500 shadow ${
                        isShowingBalance ? 'translate-x-[120px]' : 'translate-x-0'
                      }`}
                    >
                      ৳
                    </span>
                    {!isShowingBalance ? (
                      <span className="w-full text-center pl-4 text-xs font-bold tracking-wide">
                        {t.checkBalance}
                      </span>
                    ) : (
                      <span className="w-full text-center pr-5 text-sm font-black tracking-wider">
                        ৳ {formatNum(userBalance)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-50/90 hover:bg-primary-100 text-primary-700 border border-primary-200 shadow-sm flex items-center justify-center active:scale-90 transition-all"
                title={t.searchTitle}
              >
                <i className="bx bx-search-alt-2 text-xl" />
              </button>
              <button
                type="button"
                onClick={toggleDarkMode}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-50/90 text-primary-600 dark:bg-gray-800 dark:text-amber-400 flex items-center justify-center hover:bg-primary-100 transition-all shadow-sm border border-primary-200 dark:border-gray-700"
                title="Theme"
              >
                <i className={`bx ${darkMode ? 'bx-sun text-amber-400' : 'bx-moon text-primary-600'} text-xl`} />
              </button>
              <button
                type="button"
                onClick={() => navigate('inbox-page')}
                className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-50/90 hover:bg-primary-100 text-primary-700 border border-primary-200 shadow-sm flex items-center justify-center active:scale-90 transition-all"
                title={t.navInbox}
              >
                <i className="bx bx-bell text-xl" />
                {unreadInboxCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[9px] font-black min-w-[17px] h-[17px] px-1 rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-pulse">
                    {unreadInboxCount > 9 ? '9+' : formatNum(unreadInboxCount)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Top Official App Download Strip (Hidden inside Standalone App) */}
        {!isStandalone && (
          <div className="w-full bg-gradient-to-r from-emerald-900 via-primary-800 to-primary-700 text-white py-2.5 px-3 sm:px-4 shadow-sm mb-3">
            <div className="max-w-xl mx-auto flex items-center justify-between gap-3 text-left">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src="./icon-192.png"
                  alt={brandName}
                  className="w-8 h-8 rounded-lg bg-white p-0.5 shrink-0 shadow"
                />
                <div className="min-w-0">
                  <p className="font-extrabold text-xs text-white truncate">{t.landingAppCardTitle}</p>
                  <p className="text-[10px] text-emerald-100 truncate">{t.landingAppCardSub}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={triggerInstallApp}
                disabled={isDownloading}
                className="shrink-0 bg-white text-primary-800 hover:bg-emerald-50 px-3.5 py-1.5 rounded-xl font-extrabold text-xs shadow-sm active:scale-95 transition-all flex items-center gap-1 disabled:opacity-75"
              >
                <i className={`bx ${isDownloading ? 'bx-loader-alt bx-spin' : 'bx-download'} text-sm`} />
                {isDownloading ? t.pwaDownloadingBtn : t.downloadAppBtn}
              </button>
            </div>
          </div>
        )}

        {/* Full-Width Section Plates */}
        <div className="w-full space-y-3 relative z-10">
          {/* Plate 2 */}
          <section className="w-full bg-white border-y border-gray-100 shadow-sm py-5">
            <div className="max-w-xl mx-auto px-4">
              <h2 className="text-base sm:text-lg font-extrabold text-primary-700 mb-2.5 flex items-center justify-center gap-1.5">
                <i className="bx bxs-sparkles text-amber-500" /> {t.hWelcome}
              </h2>

              <div className="bg-primary-50/90 border-2 border-primary-200 rounded-2xl py-2.5 px-4 mb-5 ticker-wrapper shadow-inner">
                <div className="ticker-text text-sm sm:text-base font-extrabold text-primary-800 tracking-wide">
                  {tickerText}
                </div>
              </div>

              {/* 12 Banks Grid — First 3 HOT with Special Interest Rates (2.1%, 2.15%, 2.1%) */}
              <div className="grid grid-cols-3 gap-2.5">
                {bankItems.map((bank, idx) => (
                  <div
                    key={bank.key}
                    onClick={() => selectBankAndNavigate(bank.name, 'apply-page', bank.hotRate)}
                    className="bank-floating-card rounded-2xl overflow-hidden cursor-pointer flex flex-col active:scale-95 transition-transform"
                  >
                    <div className="bank-logo-box relative">
                      {idx < 3 && (
                        <div className="absolute top-1 left-1 right-1 z-10 flex items-center justify-between gap-1 pointer-events-none">
                          <span className="bg-emerald-950/90 text-amber-300 border border-amber-300/70 px-1.5 py-0.5 rounded-full text-[9px] font-black leading-none shadow-sm">
                            {formatNum(bank.hotRate)}%
                          </span>
                          <span className="hot-fire-badge px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                            <svg
                              viewBox="0 0 24 24"
                              className="hot-flame-icon w-2.5 h-2.5 shrink-0"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M12.5 2C12.5 2 18 6.5 18 12.2C18 16.5 15.2 20 12 20C8.8 20 6 16.8 6 12.8C6 9.8 7.8 7.2 9.2 5.8C9.2 5.8 8.8 8.6 10.6 9.6C10.2 6.6 12.5 2 12.5 2Z"
                                fill="#fef08a"
                              />
                              <path
                                d="M12 11.5C12 11.5 14.5 13.6 14.5 16C14.5 17.8 13.4 19.2 12 19.2C10.6 19.2 9.5 17.8 9.5 16C9.5 14.2 11 12.8 12 11.5Z"
                                fill="#ffffff"
                              />
                            </svg>
                            <span className="text-[8.5px] font-black leading-none tracking-wide">
                              {lang === 'en' ? 'HOT' : 'হট'}
                            </span>
                          </span>
                        </div>
                      )}
                      <img src={bank.logo} alt={bank.name} loading="lazy" />
                    </div>
                    <div className="bank-name-bar truncate">{bank.name}</div>
                  </div>
                ))}
              </div>

              {/* 8 Corporate Banking Menu Icons */}
              <div className="grid grid-cols-4 gap-y-5 gap-x-2 text-center text-sm mt-7 px-1">
                {MENU_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleMenuClick(item)}
                    className="flex flex-col items-center group"
                  >
                    <div
                      className={`corp-menu-box relative bg-gradient-to-br ${item.boxClass} p-2.5 rounded-2xl shadow-md border-[2.5px] group-hover:shadow-lg group-hover:-translate-y-1 group-active:scale-95 transition-all duration-200 w-14 h-14 flex items-center justify-center`}
                    >
                      <MenuIcon id={item.id} />
                      {item.isInbox && unreadInboxCount > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 bg-emerald-600 text-white text-[9px] font-black min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-pulse">
                          {unreadInboxCount > 9 ? '9+' : formatNum(unreadInboxCount)}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] mt-1.5 font-extrabold text-gray-800 leading-tight">
                      {t.hMenu[item.id]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Plate 3: Banner Slider */}
          <section className="w-full bg-white border-y border-gray-100 shadow-sm py-3">
            <div className="max-w-xl mx-auto px-2">
              <div className="relative w-full aspect-video overflow-hidden rounded-xl shadow-md border border-primary-500/40 bg-gray-900">
                <div
                  ref={sliderRef}
                  onTouchStart={() => { isPausedRef.current = true; }}
                  onTouchEnd={() => { isPausedRef.current = false; }}
                  onMouseEnter={() => { isPausedRef.current = true; }}
                  onMouseDown={(e) => {
                    const slider = sliderRef.current;
                    if (!slider) return;
                    isDraggingRef.current = true;
                    isPausedRef.current = true;
                    slider.style.scrollBehavior = 'auto';
                    slider.style.scrollSnapType = 'none';
                    startXRef.current = e.pageX - slider.offsetLeft;
                    scrollLeftRef.current = slider.scrollLeft;
                  }}
                  onMouseMove={(e) => {
                    if (!isDraggingRef.current || !sliderRef.current) return;
                    e.preventDefault();
                    const x = e.pageX - sliderRef.current.offsetLeft;
                    sliderRef.current.scrollLeft = scrollLeftRef.current - (x - startXRef.current) * 1.5;
                  }}
                  onMouseUp={() => {
                    isDraggingRef.current = false;
                    isPausedRef.current = false;
                    if (sliderRef.current) {
                      sliderRef.current.style.scrollBehavior = 'smooth';
                      sliderRef.current.style.scrollSnapType = 'x mandatory';
                    }
                  }}
                  onMouseLeave={() => {
                    isDraggingRef.current = false;
                    isPausedRef.current = false;
                    if (sliderRef.current) {
                      sliderRef.current.style.scrollBehavior = 'smooth';
                      sliderRef.current.style.scrollSnapType = 'x mandatory';
                    }
                  }}
                  className="flex w-full h-full overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-0 p-0 m-0 cursor-grab active:cursor-grabbing select-none"
                  style={{ scrollBehavior: 'smooth', touchAction: 'pan-y' }}
                >
                  {banners.map((src, idx) => (
                    <img
                      key={idx}
                      draggable={false}
                      src={src}
                      alt={`Banner ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-full shrink-0 snap-center object-cover object-center block pointer-events-none"
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Plate 4: Trusted Partners Marquee */}
          <section className="w-full bg-white border-y border-gray-100 shadow-sm py-5">
            <div className="max-w-xl mx-auto px-4 mb-3">
              <h3 className="text-lg font-bold text-gray-800 border-b-2 border-primary-600 inline-block pb-1">
                <i className="bx bx-check-shield text-primary-700" /> {t.hPartnersTitle}
              </h3>
            </div>

            <div className="w-full">
              <div className="marquee-container bg-white py-3 border-t border-gray-100">
                {[0, 1].map((dup) => (
                  <div key={dup} className="marquee-content gap-4 px-2">
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-pink-600 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bx-wallet-alt" /> bKash</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-orange-600 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bx-money" /> Nagad</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-purple-600 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bxs-rocket" /> Rocket</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-blue-600 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bx-cart" /> Daraz</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-red-600 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bxs-car" /> Pathao</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-pink-500 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bx-bowl-hot" /> Foodpanda</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-black border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bxl-uber" /> Uber</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-blue-700 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bx-shopping-bag" /> Shwapno</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-blue-500 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bx-shield" /> Upay</div>
                  </div>
                ))}
              </div>

              <div className="marquee-container bg-white py-3 border-t border-b border-gray-100">
                {[0, 1].map((dup) => (
                  <div key={dup} className="marquee-content-reverse gap-4 px-2">
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-blue-500 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bx-wifi" /> Grameenphone</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-red-600 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bx-mobile" /> Robi</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-orange-500 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bx-broadcast" /> Banglalink</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-red-500 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bx-signal-5" /> Airtel</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-green-600 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bx-phone-call" /> Teletalk</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-yellow-500 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bx-play-circle" /> Chorki</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-blue-800 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bx-movie-play" /> BongoBD</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-green-500 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bxs-graduation" /> 10MS</div>
                    <div className="bg-gray-50 px-3 py-1.5 rounded-lg font-bold text-blue-700 border border-gray-100 shadow-sm flex items-center gap-1"><i className="bx bx-buildings" /> Walton</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Plate 5: Customer Reviews */}
          <section className="w-full bg-white border-y border-gray-100 shadow-sm pt-1 pb-5">
            <div className="max-w-xl mx-auto px-4">
              <CustomerReviews variant="slider" />
            </div>
          </section>

          {/* Plate 6: Trust Badges */}
          <section className="w-full bg-white border-y border-gray-100 shadow-sm py-4">
            <div className="max-w-xl mx-auto px-4">
              <div className="bg-primary-50/70 border-2 border-primary-200 rounded-2xl p-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                  <div className="bg-white rounded-xl p-2.5 border border-primary-100 shadow-sm flex flex-col items-center gap-1">
                    <i className="bx bxs-zap text-2xl text-primary-600" />
                    <span className="text-[11px] font-extrabold text-gray-800">{t.hTrust[0]}</span>
                  </div>
                  <div className="bg-white rounded-xl p-2.5 border border-primary-100 shadow-sm flex flex-col items-center gap-1">
                    <i className="bx bx-support text-2xl text-primary-600" />
                    <span className="text-[11px] font-extrabold text-gray-800">{t.hTrust[1]}</span>
                  </div>
                  <div className="bg-white rounded-xl p-2.5 border border-primary-100 shadow-sm flex flex-col items-center gap-1">
                    <i className="bx bxs-lock-alt text-2xl text-primary-600" />
                    <span className="text-[11px] font-extrabold text-gray-800">{t.hTrust[2]}</span>
                  </div>
                  <div className="bg-white rounded-xl p-2.5 border border-primary-100 shadow-sm flex flex-col items-center gap-1">
                    <i className="bx bx-calendar-check text-2xl text-primary-600" />
                    <span className="text-[11px] font-extrabold text-gray-800">{t.hTrust[3]}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Plate 7: Mini Guide & Quick Q&A */}
          <section className="w-full bg-white border-y border-gray-100 shadow-sm py-5 text-left">
            <div className="max-w-xl mx-auto px-4">
              <h3 className="text-sm sm:text-base font-extrabold text-gray-900 mb-3 flex items-center gap-2">
                <i className="bx bx-bulb text-primary-600 text-xl" /> {t.hGuideTitle}
              </h3>

              <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                {t.hGuideSteps.map((stepText, idx) => (
                  <div key={idx} className="bg-primary-50/70 rounded-xl p-2.5 border border-primary-100">
                    <div className="w-7 h-7 rounded-full bg-primary-600 text-white text-xs font-black flex items-center justify-center mx-auto mb-1">
                      {formatNum(idx + 1)}
                    </div>
                    <p className="text-[10px] font-bold text-gray-800 leading-tight">{stepText}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-gray-100 pt-3">
                <p className="text-xs font-extrabold text-primary-700 mb-1 flex items-center gap-1">
                  <i className="bx bx-help-circle text-base" /> {t.hQuickFaqTitle}
                </p>
                {t.hQuickFaqs.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-gray-200 bg-gray-50/80 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="w-full px-3.5 py-2.5 flex items-center justify-between text-left text-xs font-bold text-gray-800"
                      >
                        <span>{item.q}</span>
                        <i
                          className={`bx bx-chevron-down text-lg text-primary-600 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-3.5 pb-3 text-[11px] text-gray-600 leading-relaxed border-t border-gray-100 pt-2">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Plate 8: Full-Width Footer */}
          <footer className="w-full bg-white text-gray-800 pt-6 text-left border-t-4 border-primary-600">
            {!isStandalone && (
              <div className="max-w-xl mx-auto px-4 mb-6">
                <div className="bg-gradient-to-r from-primary-800 via-primary-700 to-primary-600 rounded-2xl p-4 text-white shadow-md flex items-center justify-between gap-3 text-left border border-emerald-400/30">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src="./icon-192.png"
                      alt={brandName}
                      className="w-10 h-10 rounded-xl bg-white p-0.5 border border-white/80 shrink-0 shadow"
                    />
                    <div className="min-w-0">
                      <h4 className="font-extrabold text-xs sm:text-sm truncate">{t.footerInstallBanner}</h4>
                      <p className="text-[10px] text-emerald-100 truncate">{t.footerInstallSub}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={triggerInstallApp}
                    disabled={isDownloading}
                    className="shrink-0 bg-white hover:bg-emerald-50 text-primary-800 font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-sm active:scale-95 transition-all flex items-center gap-1.5 disabled:opacity-75"
                  >
                    <i className={`bx ${isDownloading ? 'bx-loader-alt bx-spin' : 'bx-download'} text-base`} />
                    {isDownloading ? t.pwaDownloadingBtn : t.footerInstallBtn}
                  </button>
                </div>
              </div>
            )}

            <div className="max-w-xl mx-auto px-5 pb-8 grid grid-cols-1 sm:grid-cols-2 gap-7">
              <div className="space-y-3 sm:col-span-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-primary-600 flex items-center justify-center p-1 shadow-sm">
                    <img src={appLogo} className="w-full h-full object-contain rounded" alt="Logo" />
                  </div>
                  <span className="font-extrabold text-xl text-gray-900">{brandName}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{t.fDesc}</p>
              </div>

              <div>
                <div className="inline-block bg-primary-50 text-primary-700 font-bold text-xs px-4 py-1.5 rounded-full mb-3.5 shadow-sm border border-primary-100">
                  {t.fCompany}
                </div>
                <ul className="space-y-2 text-xs text-gray-600">
                  <li><button type="button" onClick={() => navigate('about-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fAbout}</button></li>
                  <li><button type="button" onClick={() => setCustomerCareOpen(true)} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fContact}</button></li>
                  <li><button type="button" onClick={() => navigate('about-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fFaq}</button></li>
                  <li><button type="button" onClick={() => navigate('about-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fPrivacy}</button></li>
                </ul>
              </div>

              <div>
                <div className="inline-block bg-primary-50 text-primary-700 font-bold text-xs px-4 py-1.5 rounded-full mb-3.5 shadow-sm border border-primary-100">
                  {t.fProducts}
                </div>
                <ul className="space-y-2 text-xs text-gray-600">
                  <li><button type="button" onClick={() => navigate('apply-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fP1}</button></li>
                  <li><button type="button" onClick={() => navigate('apply-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fP2}</button></li>
                  <li><button type="button" onClick={() => navigate('apply-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fP3}</button></li>
                  <li><button type="button" onClick={() => navigate('apply-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> {t.fP4}</button></li>
                </ul>
              </div>

              <div className="sm:col-span-2 pt-2 border-t border-gray-200">
                <div className="inline-block bg-primary-50 text-primary-700 font-bold text-xs px-4 py-1.5 rounded-full mb-3.5 shadow-sm border border-primary-100">
                  {t.fContactTitle}
                </div>
                <ul className="space-y-2.5 text-xs text-gray-700">
                  <li className="flex items-start gap-2.5"><i className="bx bxs-map text-primary-600 text-base mt-0.5" /> <span>{t.fAddress}</span></li>
                  <li className="flex items-center gap-2.5"><i className="bx bxs-envelope text-primary-600 text-base" /> <span>{DEFAULT_SUPPORT_EMAIL}</span></li>
                  <li className="flex items-center gap-2.5"><i className="bx bxs-phone-call text-primary-600 text-base" /> <span>+880 31-524120</span></li>
                </ul>
                <div className="mt-4 border border-gray-200 rounded-xl p-3 bg-gray-50 flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">{t.fMember}</span>
                  <div className="flex items-center gap-4 font-black text-sm tracking-wider">
                    <span className="text-emerald-600">BASIS</span> • <span className="text-sky-600">e-CAB</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 py-4 px-5 border-t border-gray-200">
              <div className="max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
                <p>© 2026 <strong className="text-gray-900">{brandName}</strong>. {t.fRights}</p>
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600"><i className="bx bxl-facebook" /></span>
                  <span className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600"><i className="bx bxl-linkedin" /></span>
                  <span className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600"><i className="bx bxl-youtube" /></span>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
