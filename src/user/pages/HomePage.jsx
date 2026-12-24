import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import CustomerReviews from '../components/CustomerReviews';
import { DEFAULT_SUPPORT_EMAIL, DEFAULT_USER_AVATAR, svgPlaceholder } from '../../shared/helpers';

const MENU_ITEMS = [
  { id: 'apply', label: 'লোন আবেদন', icon: 'bx-shield-plus', page: 'apply-page' },
  { id: 'cashout', label: 'ক্যাশ আউট', icon: 'bx-shield-minus', action: 'cashout' },
  { id: 'deposit', label: 'জমা দিন', icon: 'bx-wallet', page: 'deposit-page' },
  { id: 'inbox', label: 'ইনবক্স', icon: 'bx-envelope', page: 'inbox-page', isInbox: true },
  { id: 'myloans', label: 'আমার লোন', icon: 'bx-spreadsheet', page: 'my-loans-page' },
  { id: 'update', label: 'হালনাগাদ', icon: 'bx-refresh', page: 'profile-page' },
  { id: 'support', label: 'যোগাযোগ', icon: 'bx-support', action: 'support' },
  { id: 'about', label: 'সম্পর্কে', icon: 'bx-info-circle', page: 'about-page' },
];

const QUICK_FAQS = [
  {
    q: 'লোন অনুমোদনে কত সময় লাগে?',
    a: 'সঠিক তথ্য দিয়ে আবেদন করার পর সাধারণত ৫ থেকে ১৫ মিনিটের মধ্যে যাচাই সম্পন্ন হয়ে ব্যালেন্স যুক্ত হয়।',
  },
  {
    q: 'কী কী তথ্য প্রয়োজন হয়?',
    a: 'শুধুমাত্র আপনার সচল মোবাইল নাম্বার এবং জাতীয় পরিচয়পত্রের (NID) উভয় পাশের পরিষ্কার ছবি লাগবে।',
  },
  {
    q: 'টাকা কীভাবে উত্তোলন করব?',
    a: 'লোন অনুমোদিত হলে বিকাশ, নগদ বা রকেট একাউন্টের মাধ্যমে সহজেই ক্যাশ আউট করতে পারবেন।',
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
    selectBankAndNavigate,
    getBankItems,
    setSearchOpen,
    setCustomerCareOpen,
    unreadInboxCount,
    showPopup,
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
      showPopup(
        'ব্যালেন্স শূন্য!',
        'আপনার একাউন্টে ক্যাশ আউট করার মতো পর্যাপ্ত ব্যালেন্স নেই। লোন অনুমোদিত (Approved) হওয়ার পর জামানত সহ ব্যালেন্স যোগ হবে।',
        'error'
      );
    } else {
      navigate('cashout-page');
    }
  };

  const handleMenuClick = (item) => {
    if (item.action === 'cashout') handleCashoutClick();
    else if (item.action === 'support') setCustomerCareOpen(true);
    else navigate(item.page);
  };

  const welcomeText =
    lang === 'en'
      ? 'Welcome to Smart Banking & Instant Loan Service!'
      : 'স্মার্ট ব্যাংকিং ও তাৎক্ষণিক লোন সেবায় আপনাকে স্বাগতম!';

  const tickerText =
    settings.app_marquee_text ||
    '📢 লোন আবেদন করতে আপনার পছন্দের যেকোনো একটি ব্যাংক সিলেক্ট করুন — মাত্র ৫ মিনিটে সর্বোচ্চ ৫ লক্ষ টাকা পর্যন্ত তাৎক্ষণিক ক্যাশ লোন অনুমোদন!';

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

  return (
    <div className="flex flex-col min-h-screen">
      <main className="text-center w-full mx-auto flex-1 bg-[#f4f5f7] pb-28">
        {/* Floating Particles */}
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
          className="mb-3 sticky top-0 z-40 ios-glass-header pb-5 pt-3 px-4 shadow-sm transition-all w-full"
        >
          <div className="max-w-xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-3 text-left">
              <img
                onClick={() => navigate('profile-page')}
                src={currentUser?.profilePic || DEFAULT_USER_AVATAR}
                alt="avatar"
                className="object-cover rounded-full bg-white border-2 border-primary-500 shadow-md cursor-pointer hover:scale-105 transition-transform"
                style={{ width: '52px', height: '52px' }}
              />
              <div>
                <div
                  onClick={() => navigate('profile-page')}
                  className="font-extrabold text-base text-gray-900 capitalize flex items-center gap-1 cursor-pointer"
                >
                  {currentUser?.name || 'Guest User'} <i className="bx bxs-badge-check text-primary-600" />
                </div>

                {/* bKash Style Balance Pill */}
                <div className="mt-1">
                  <div
                    onClick={handleShowBalance}
                    className="inline-flex items-center bg-gradient-to-r from-primary-700 to-primary-600 text-white rounded-full shadow-md cursor-pointer w-[150px] h-8 px-1.5 relative overflow-hidden active:scale-95 transition-all border border-primary-400"
                  >
                    <span
                      className={`absolute left-1 bg-white text-primary-700 rounded-full h-6 w-6 flex items-center justify-center font-black text-sm transition-all duration-500 shadow ${
                        isShowingBalance ? 'translate-x-[114px]' : 'translate-x-0'
                      }`}
                    >
                      ৳
                    </span>
                    {!isShowingBalance ? (
                      <span className="w-full text-center pl-4 text-xs font-bold tracking-wide">
                        ব্যালেন্স দেখুন
                      </span>
                    ) : (
                      <span className="w-full text-center pr-5 text-sm font-black tracking-wider">
                        ৳ {userBalance.toLocaleString('bn-BD')}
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
                title="সার্চ করুন"
              >
                <i className="bx bx-search-alt-2 text-xl" />
              </button>
              <button
                type="button"
                onClick={toggleDarkMode}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-50/90 text-primary-600 dark:bg-gray-800 dark:text-amber-400 flex items-center justify-center hover:bg-primary-100 transition-all shadow-sm border border-primary-200 dark:border-gray-700"
                title="Dark/Light Mode"
              >
                <i className={`bx ${darkMode ? 'bx-sun text-amber-400' : 'bx-moon text-primary-600'} text-xl`} />
              </button>
              <button
                type="button"
                onClick={() => navigate('inbox-page')}
                className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-50/90 hover:bg-primary-100 text-primary-700 border border-primary-200 shadow-sm flex items-center justify-center active:scale-90 transition-all"
                title="ইনবক্স"
              >
                <i className="bx bx-bell text-xl" />
                {unreadInboxCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[9px] font-black min-w-[17px] h-[17px] px-1 rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-pulse">
                    {unreadInboxCount > 9 ? '9+' : unreadInboxCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Full-Width Section Plates Container */}
        <div className="w-full space-y-3 relative z-10">
          {/* Plate 2: Welcome, Ticker, 12 Banks & 8 Option Menu */}
          <section className="w-full bg-white border-y border-gray-100 shadow-sm py-5">
            <div className="max-w-xl mx-auto px-4">
              <h2 className="text-base sm:text-lg font-extrabold text-primary-700 mb-2.5 flex items-center justify-center gap-1.5">
                <i className="bx bxs-sparkles text-amber-500" /> {welcomeText}
              </h2>

              {/* Right-to-Left News Ticker */}
              <div className="bg-primary-50/90 border-2 border-primary-200 rounded-2xl py-2.5 px-4 mb-5 ticker-wrapper shadow-inner">
                <div className="ticker-text text-sm sm:text-base font-extrabold text-primary-800 tracking-wide">
                  {tickerText}
                </div>
              </div>

              {/* 12 Banks Grid */}
              <div className="grid grid-cols-3 gap-2.5">
                {bankItems.map((bank) => (
                  <div
                    key={bank.key}
                    onClick={() => selectBankAndNavigate(bank.name, 'apply-page')}
                    className="bank-floating-card rounded-2xl overflow-hidden cursor-pointer flex flex-col active:scale-95 transition-transform"
                  >
                    <div className="bank-logo-box">
                      <img src={bank.logo} alt={bank.name} loading="lazy" />
                    </div>
                    <div className="bank-name-bar truncate">{bank.name}</div>
                  </div>
                ))}
              </div>

              {/* Unified Premium Color & Thick Border 8 Option Menu */}
              <div className="grid grid-cols-4 gap-y-5 gap-x-2 text-center text-sm mt-7 px-1">
                {MENU_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleMenuClick(item)}
                    className="flex flex-col items-center group"
                  >
                    <div className="relative bg-gradient-to-br from-emerald-50 to-emerald-100 p-3 rounded-2xl shadow-md border-[2.5px] border-primary-600/80 group-hover:border-primary-700 group-hover:shadow-lg group-hover:-translate-y-1 group-active:scale-95 transition-all duration-200 w-14 h-14 flex items-center justify-center">
                      <i className={`bx ${item.icon} text-3xl text-primary-700`} />
                      {item.isInbox && unreadInboxCount > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 bg-emerald-600 text-white text-[9px] font-black min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-pulse">
                          {unreadInboxCount > 9 ? '9+' : unreadInboxCount}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] mt-1.5 font-extrabold text-gray-800 leading-tight">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Plate 3: Full-Width 16:9 Banner Slider */}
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
                <i className="bx bx-check-shield text-primary-700" /> আমাদের বিশ্বস্ত পার্টনার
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

          {/* Plate 6: Trust & Security Badges */}
          <section className="w-full bg-white border-y border-gray-100 shadow-sm py-4">
            <div className="max-w-xl mx-auto px-4">
              <div className="bg-primary-50/70 border-2 border-primary-200 rounded-2xl p-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                  <div className="bg-white rounded-xl p-2.5 border border-primary-100 shadow-sm flex flex-col items-center gap-1">
                    <i className="bx bxs-zap text-2xl text-primary-600" />
                    <span className="text-[11px] font-extrabold text-gray-800">দ্রুত অনুমোদন</span>
                  </div>
                  <div className="bg-white rounded-xl p-2.5 border border-primary-100 shadow-sm flex flex-col items-center gap-1">
                    <i className="bx bx-support text-2xl text-primary-600" />
                    <span className="text-[11px] font-extrabold text-gray-800">২৪/৭ সাপোর্ট</span>
                  </div>
                  <div className="bg-white rounded-xl p-2.5 border border-primary-100 shadow-sm flex flex-col items-center gap-1">
                    <i className="bx bxs-lock-alt text-2xl text-primary-600" />
                    <span className="text-[11px] font-extrabold text-gray-800">নিরাপদ তথ্য</span>
                  </div>
                  <div className="bg-white rounded-xl p-2.5 border border-primary-100 shadow-sm flex flex-col items-center gap-1">
                    <i className="bx bx-calendar-check text-2xl text-primary-600" />
                    <span className="text-[11px] font-extrabold text-gray-800">সহজ কিস্তি</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Plate 7: Mini Guide & Quick Q&A */}
          <section className="w-full bg-white border-y border-gray-100 shadow-sm py-5 text-left">
            <div className="max-w-xl mx-auto px-4">
              <h3 className="text-sm sm:text-base font-extrabold text-gray-900 mb-3 flex items-center gap-2">
                <i className="bx bx-bulb text-primary-600 text-xl" /> কীভাবে মাত্র ৫ মিনিটে লোন নেবেন?
              </h3>

              <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                <div className="bg-primary-50/70 rounded-xl p-2.5 border border-primary-100">
                  <div className="w-7 h-7 rounded-full bg-primary-600 text-white text-xs font-black flex items-center justify-center mx-auto mb-1">
                    ১
                  </div>
                  <p className="text-[10px] font-bold text-gray-800 leading-tight">ব্যাংক ও এমাউন্ট নির্বাচন</p>
                </div>
                <div className="bg-primary-50/70 rounded-xl p-2.5 border border-primary-100">
                  <div className="w-7 h-7 rounded-full bg-primary-600 text-white text-xs font-black flex items-center justify-center mx-auto mb-1">
                    ২
                  </div>
                  <p className="text-[10px] font-bold text-gray-800 leading-tight">এনআইডি ও তথ্য যাচাই</p>
                </div>
                <div className="bg-primary-50/70 rounded-xl p-2.5 border border-primary-100">
                  <div className="w-7 h-7 rounded-full bg-primary-600 text-white text-xs font-black flex items-center justify-center mx-auto mb-1">
                    ৩
                  </div>
                  <p className="text-[10px] font-bold text-gray-800 leading-tight">ব্যালেন্স গ্রহণ করুন</p>
                </div>
              </div>

              <div className="space-y-2 border-t border-gray-100 pt-3">
                <p className="text-xs font-extrabold text-primary-700 mb-1 flex items-center gap-1">
                  <i className="bx bx-help-circle text-base" /> সংক্ষিপ্ত প্রশ্ন-উত্তর
                </p>
                {QUICK_FAQS.map((item, idx) => {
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
          <footer className="w-full bg-white text-gray-800 pt-10 text-left border-t-4 border-primary-600">
            <div className="max-w-xl mx-auto px-5 pb-8 grid grid-cols-1 sm:grid-cols-2 gap-7">
              <div className="space-y-3 sm:col-span-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-primary-600 flex items-center justify-center p-1 shadow-sm">
                    <img src={appLogo} className="w-full h-full object-contain rounded" alt="Logo" />
                  </div>
                  <span className="font-extrabold text-xl text-gray-900">{brandName}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  একটি আধুনিক অনলাইন আর্থিক প্ল্যাটফর্ম যা বাংলাদেশের ব্যাংক এবং আর্থিক প্রতিষ্ঠানগুলোর সেবা সবার কাছে সহজলভ্য করে তোলে এবং ডিজিটাল অর্থায়নের প্রসার ঘটায়।
                </p>
              </div>

              <div>
                <div className="inline-block bg-primary-50 text-primary-700 font-bold text-xs px-4 py-1.5 rounded-full mb-3.5 shadow-sm border border-primary-100">
                  Our Company
                </div>
                <ul className="space-y-2 text-xs text-gray-600">
                  <li><button type="button" onClick={() => navigate('about-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> About Us</button></li>
                  <li><button type="button" onClick={() => setCustomerCareOpen(true)} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> Contact Us</button></li>
                  <li><button type="button" onClick={() => navigate('about-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> FAQ</button></li>
                  <li><button type="button" onClick={() => navigate('about-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> Privacy Policy</button></li>
                </ul>
              </div>

              <div>
                <div className="inline-block bg-primary-50 text-primary-700 font-bold text-xs px-4 py-1.5 rounded-full mb-3.5 shadow-sm border border-primary-100">
                  Products
                </div>
                <ul className="space-y-2 text-xs text-gray-600">
                  <li><button type="button" onClick={() => navigate('apply-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> পার্সোনাল রিটেল লোন</button></li>
                  <li><button type="button" onClick={() => navigate('apply-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> এসএমই ও ব্যবসা লোন</button></li>
                  <li><button type="button" onClick={() => navigate('apply-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> কৃষি ও প্রবাসী লোন</button></li>
                  <li><button type="button" onClick={() => navigate('apply-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> জরুরি ক্যাশ ক্রেডিট</button></li>
                </ul>
              </div>

              <div className="sm:col-span-2 pt-2 border-t border-gray-200">
                <div className="inline-block bg-primary-50 text-primary-700 font-bold text-xs px-4 py-1.5 rounded-full mb-3.5 shadow-sm border border-primary-100">
                  Contact Us
                </div>
                <ul className="space-y-2.5 text-xs text-gray-700">
                  <li className="flex items-start gap-2.5"><i className="bx bxs-map text-primary-600 text-base mt-0.5" /> <span>গুলশান ১, ১২০২, ঢাকা, বাংলাদেশ</span></li>
                  <li className="flex items-center gap-2.5"><i className="bx bxs-envelope text-primary-600 text-base" /> <span>{DEFAULT_SUPPORT_EMAIL}</span></li>
                  <li className="flex items-center gap-2.5"><i className="bx bxs-phone-call text-primary-600 text-base" /> <span>+880 31-524120</span></li>
                </ul>
                <div className="mt-4 border border-gray-200 rounded-xl p-3 bg-gray-50 flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Member of:</span>
                  <div className="flex items-center gap-4 font-black text-sm tracking-wider">
                    <span className="text-emerald-600">BASIS</span> • <span className="text-sky-600">e-CAB</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 py-4 px-5 border-t border-gray-200">
              <div className="max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
                <p>© Copyright 2026 <strong className="text-gray-900">{brandName}</strong>. All Rights Reserved.</p>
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
