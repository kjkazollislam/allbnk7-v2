import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import BottomNav from '../components/BottomNav';
import { DEFAULT_SUPPORT_EMAIL, DEFAULT_USER_AVATAR, svgPlaceholder } from '../../shared/helpers';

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
    showPopup,
  } = useApp();

  const [isShowingBalance, setIsShowingBalance] = useState(false);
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

  // Auto-scroll banner slider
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
    <div className="flex flex-col min-h-screen animate-fadeIn">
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

        {/* Sticky Glassmorphism Header */}
        <section
          style={headerStyle}
          className="mb-3 sticky top-0 z-40 ios-glass-header rounded-b-3xl pb-6 pt-3 px-4 shadow-sm transition-all"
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

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="w-11 h-11 rounded-full bg-primary-50 hover:bg-primary-100 text-primary-700 border border-primary-200 shadow-sm flex items-center justify-center active:scale-90 transition-all"
                title="সার্চ করুন"
              >
                <i className="bx bx-search-alt-2 text-2xl" />
              </button>
              <button
                type="button"
                onClick={toggleDarkMode}
                className="w-10 h-10 rounded-full bg-primary-50 text-primary-600 dark:bg-gray-800 dark:text-amber-400 flex items-center justify-center hover:bg-primary-100 transition-all shadow-sm border border-primary-200 dark:border-gray-700"
                title="Dark/Light Mode"
              >
                <i className={`bx ${darkMode ? 'bx-sun text-amber-400' : 'bx-moon text-primary-600'} text-xl`} />
              </button>
            </div>
          </div>
        </section>

        <div className="max-w-xl mx-auto">
          {/* Welcome + Ticker + 12 Banks Grid */}
          <div className="bg-white mx-4 mt-2 relative z-10 rounded-3xl shadow-md border border-gray-100 p-4 mb-6">
            <h2 className="text-base sm:text-lg font-extrabold text-primary-700 mb-2 flex items-center justify-center gap-1.5">
              <i className="bx bxs-sparkles text-amber-500" /> {welcomeText}
            </h2>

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

            {/* 8 Option Menu */}
            <div className="grid grid-cols-4 gap-y-5 gap-x-2 text-center text-sm mt-8 mb-7 px-2">
              <button type="button" onClick={() => navigate('apply-page')} className="flex flex-col items-center group">
                <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-3 rounded-2xl shadow-sm border border-emerald-200 group-hover:shadow-md group-hover:-translate-y-1 group-active:scale-95 transition-all duration-300 w-14 h-14 flex items-center justify-center">
                  <i className="bx bx-shield-plus text-3xl text-primary-600" />
                </div>
                <span className="text-[11px] mt-1.5 font-bold text-gray-800">লোন আবেদন</span>
              </button>

              <button type="button" onClick={handleCashoutClick} className="flex flex-col items-center group">
                <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-3 rounded-2xl shadow-sm border border-amber-200 group-hover:shadow-md group-hover:-translate-y-1 group-active:scale-95 transition-all duration-300 w-14 h-14 flex items-center justify-center">
                  <i className="bx bx-shield-minus text-3xl text-amber-600" />
                </div>
                <span className="text-[11px] mt-1.5 font-bold text-gray-800">ক্যাশ আউট</span>
              </button>

              <button type="button" onClick={() => navigate('deposit-page')} className="flex flex-col items-center group">
                <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-3 rounded-2xl shadow-sm border border-emerald-200 group-hover:shadow-md group-hover:-translate-y-1 group-active:scale-95 transition-all duration-300 w-14 h-14 flex items-center justify-center">
                  <i className="bx bx-wallet text-3xl text-primary-600" />
                </div>
                <span className="text-[11px] mt-1.5 font-bold text-gray-800">জমা দিন</span>
              </button>

              <button type="button" onClick={() => navigate('profile-page')} className="flex flex-col items-center group">
                <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-3 rounded-2xl shadow-sm border border-amber-200 group-hover:shadow-md group-hover:-translate-y-1 group-active:scale-95 transition-all duration-300 w-14 h-14 flex items-center justify-center">
                  <i className="bx bx-user-circle text-3xl text-amber-600" />
                </div>
                <span className="text-[11px] mt-1.5 font-bold text-gray-800">প্রোফাইল</span>
              </button>

              <button type="button" onClick={() => navigate('my-loans-page')} className="flex flex-col items-center group">
                <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-3 rounded-2xl shadow-sm border border-amber-200 group-hover:shadow-md group-hover:-translate-y-1 group-active:scale-95 transition-all duration-300 w-14 h-14 flex items-center justify-center">
                  <i className="bx bx-spreadsheet text-3xl text-amber-600" />
                </div>
                <span className="text-[11px] mt-1.5 font-bold text-gray-800">আমার লোন</span>
              </button>

              <button type="button" onClick={() => navigate('profile-page')} className="flex flex-col items-center group">
                <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-3 rounded-2xl shadow-sm border border-emerald-200 group-hover:shadow-md group-hover:-translate-y-1 group-active:scale-95 transition-all duration-300 w-14 h-14 flex items-center justify-center">
                  <i className="bx bx-refresh text-3xl text-primary-600" />
                </div>
                <span className="text-[11px] mt-1.5 font-bold text-gray-800">হালনাগাদ</span>
              </button>

              <button type="button" onClick={() => setCustomerCareOpen(true)} className="flex flex-col items-center group">
                <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-3 rounded-2xl shadow-sm border border-amber-200 group-hover:shadow-md group-hover:-translate-y-1 group-active:scale-95 transition-all duration-300 w-14 h-14 flex items-center justify-center">
                  <i className="bx bx-support text-3xl text-amber-600" />
                </div>
                <span className="text-[11px] mt-1.5 font-bold text-gray-800">যোগাযোগ</span>
              </button>

              <button type="button" onClick={() => navigate('about-page')} className="flex flex-col items-center group">
                <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-3 rounded-2xl shadow-sm border border-emerald-200 group-hover:shadow-md group-hover:-translate-y-1 group-active:scale-95 transition-all duration-300 w-14 h-14 flex items-center justify-center">
                  <i className="bx bx-info-circle text-3xl text-primary-600" />
                </div>
                <span className="text-[11px] mt-1.5 font-bold text-gray-800">সম্পর্কে</span>
              </button>
            </div>

            {/* Touch-Swipe Banner Slider */}
            <div className="mb-8">
              <div className="relative overflow-hidden group rounded-3xl shadow-md border-2 border-primary-600">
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
                  className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-2 pb-1 bg-white cursor-grab active:cursor-grabbing select-none"
                  style={{ scrollBehavior: 'smooth', touchAction: 'pan-y' }}
                >
                  {banners.map((src, idx) => (
                    <img
                      key={idx}
                      draggable={false}
                      src={src}
                      alt={`Banner ${idx + 1}`}
                      loading="lazy"
                      className="w-full shrink-0 snap-center object-cover aspect-video rounded-2xl shadow-sm border border-gray-100 pointer-events-none"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Partners Marquee */}
            <div className="mb-6 mt-4">
              <h3 className="text-lg font-bold text-gray-800 mb-4 border-b-2 border-primary-600 inline-block pb-1">
                <i className="bx bx-check-shield text-primary-700" /> আমাদের বিশ্বস্ত পার্টনার
              </h3>

              <div className="marquee-container bg-white py-3 rounded-t-2xl border-t border-l border-r border-gray-200">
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

              <div className="marquee-container bg-white py-3 rounded-b-2xl border border-gray-200 shadow-sm">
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
          </div>

          {/* Home Footer */}
          <footer className="w-full bg-white text-gray-800 pt-10 mt-8 text-left border-t-4 border-primary-600">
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

      <BottomNav />
    </div>
  );
}
