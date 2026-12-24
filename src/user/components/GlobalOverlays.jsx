import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

const TOAST_NAMES = [
  'মোঃ রফিকুল ইসলাম',
  'আব্দুল করিম',
  'সুমন হোসেন',
  'মাসুদ পারভেজ',
  'তানজিনা আক্তার',
  'সোহেল রানা',
  'হাসান মাহমুদ',
  'নাসরিন সুলতানা',
  'কামরুল হাসান',
  'মোঃ আরিফ চৌধুরী',
  'ফারজানা ইয়াসমিন',
  'জাহাঙ্গীর আলম',
];
const TOAST_AMOUNTS = ['৳ ৫,০০০', '৳ ১০,০০০', '৳ ২০,০০০', '৳ ৩০,০০০', '৳ ৫০,০০০', '৳ ১,০০,০০০', '৳ ১,৫০,০০০'];
const TOAST_METHODS = ['bKash', 'Nagad', 'Rocket'];
const TOAST_TIMES = ['মাত্র ১ মিনিট আগে', '২ মিনিট আগে', 'এখনই', '৩ মিনিট আগে'];

export default function GlobalOverlays() {
  const {
    settings,
    loggedPhone,
    activePage,
    navigate,
    userLoans,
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
    firstVideoOpen,
    setFirstVideoOpen,
    openWhatsApp,
    openLiveChat,
  } = useApp();

  const [supportMenuOpen, setSupportMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [qrStatusMsg, setQrStatusMsg] = useState('ক্যামেরা চালু হচ্ছে...');
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // Live Toast State
  const [toastDismissed, setToastDismissed] = useState(
    () => sessionStorage.getItem('live_toast_dismissed') === 'true'
  );
  const [toastVisible, setToastVisible] = useState(false);
  const [toastData, setToastData] = useState({
    name: 'মোঃ রফিকুল ইসলাম',
    amount: '৳ ১০,০০০',
    method: 'bKash',
    time: 'মাত্র ১ মিনিট আগে',
  });

  // Live Cashout Toast loop (only on home-page when logged in)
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
        setToastData({
          name: TOAST_NAMES[Math.floor(Math.random() * TOAST_NAMES.length)],
          amount: TOAST_AMOUNTS[Math.floor(Math.random() * TOAST_AMOUNTS.length)],
          method: TOAST_METHODS[Math.floor(Math.random() * TOAST_METHODS.length)],
          time: TOAST_TIMES[Math.floor(Math.random() * TOAST_TIMES.length)],
        });
        setToastVisible(true);
        hideTimer = setTimeout(() => {
          setToastVisible(false);
          scheduleNext();
        }, 3500);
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

  // Close support menu when leaving home page
  useEffect(() => {
    if (activePage !== 'home-page') {
      setSupportMenuOpen(false);
    }
  }, [activePage]);

  // Manage QR Camera stream
  useEffect(() => {
    if (!qrOpen) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      return;
    }

    let cancelled = false;
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices
        .getUserMedia({ video: { facingMode: 'environment' } })
        .then((stream) => {
          if (cancelled) {
            stream.getTracks().forEach((t) => t.stop());
            return;
          }
          streamRef.current = stream;
          if (videoRef.current) videoRef.current.srcObject = stream;
          setQrStatusMsg('QR কোডের ওপর ক্যামেরা ধরুন...');
        })
        .catch(() => {
          if (!cancelled) setQrStatusMsg('ক্যামেরা পারমিশন পাওয়া যায়নি। নিচের বাটনে চাপুন।');
        });
    } else {
      setQrStatusMsg('সরাসরি পেমেন্ট করতে নিচের বাটনে চাপুন।');
    }

    return () => {
      cancelled = true;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, [qrOpen]);

  const closeFirstVideo = () => {
    if (loggedPhone) {
      localStorage.setItem('login_video_shown_' + loggedPhone, 'true');
    }
    setFirstVideoOpen(false);
  };

  const quickServices = [
    { name: 'লোন আবেদন করুন', page: 'apply-page', icon: 'bx-shield-plus' },
    { name: 'ক্যাশ আউট / টাকা উত্তোলন', page: 'cashout-page', icon: 'bx-money-withdraw' },
    { name: 'জামানত জমা দিন', page: 'deposit-page', icon: 'bx-wallet' },
    { name: 'আমার লোনসমূহ', page: 'my-loans-page', icon: 'bx-spreadsheet' },
    { name: 'প্রোফাইল ও এনআইডি ভেরিফিকেশন', page: 'profile-page', icon: 'bx-id-card' },
  ];

  const qLower = searchQuery.toLowerCase().trim();
  const matchedServices = quickServices.filter((s) => s.name.toLowerCase().includes(qLower));
  const matchedTx = userLoans.filter((l) => {
    if (!qLower) return true;
    return (
      (l.trx && String(l.trx).toLowerCase().includes(qLower)) ||
      (l.amount && String(l.amount).includes(qLower)) ||
      (l.status && String(l.status).toLowerCase().includes(qLower))
    );
  });

  // First video setup
  const videoTitle = settings.app_help_video_title || 'স্বাগতম! সাহায্যের প্রয়োজন?';
  const videoText =
    settings.app_help_video_text ||
    'সহজে লোন আবেদন করা ও জামানত জমা দিয়ে ব্যালেন্স পাওয়ার নিয়ম জানতে ভিডিওটি দেখতে পারেন।';
  const videoSrc = settings.app_help_video || '';
  const videoHref = videoSrc
    ? videoSrc.startsWith('http://') || videoSrc.startsWith('https://')
      ? videoSrc
      : 'https://' + videoSrc
    : `https://wa.me/88${settings.app_whatsapp || '01700000000'}`;

  return (
    <>
      {/* Floating Support Menu & Button (Home Page Only) */}
      {activePage === 'home-page' && (
        <>
          {supportMenuOpen && (
            <div className="fixed bottom-44 right-4 z-[9998] flex flex-col items-end gap-2.5 animate-fadeIn">
              <button
                onClick={() => setSupportMenuOpen(false)}
                className="bg-gray-800/80 text-white w-8 h-8 rounded-full flex items-center justify-center shadow-md hover:bg-gray-900 active:scale-95 transition-all"
                title="লুকান"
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
                <i className="bx bxl-whatsapp text-xl" /> হোয়াটসঅ্যাপ সাপোর্ট
              </button>
              <button
                onClick={() => {
                  setSupportMenuOpen(false);
                  openLiveChat();
                }}
                className="bg-gradient-to-r from-primary-700 to-primary-500 text-white px-4 py-2.5 rounded-2xl shadow-lg flex items-center gap-2.5 font-bold text-xs hover:scale-105 active:scale-95 transition-all border border-white/40"
              >
                <i className="bx bx-conversation text-xl" /> লাইভ চ্যাট করুন
              </button>
            </div>
          )}

          <button
            onClick={() => setSupportMenuOpen((prev) => !prev)}
            className="fixed bottom-24 right-4 z-[9997] w-14 h-14 bg-gradient-to-br from-primary-700 to-primary-500 text-white rounded-full shadow-[0_6px_20px_rgba(5,150,105,0.45)] flex items-center justify-center hover:scale-105 transition-all duration-300 border-2 border-white"
          >
            <i className={`bx ${supportMenuOpen ? 'bx-x' : 'bx-support'} text-3xl`} />
          </button>
        </>
      )}

      {/* Live Cashout Toast — Redesigned Floating Activity Card */}
      {!toastDismissed && loggedPhone && activePage === 'home-page' && (
        <div
          className={`fixed bottom-28 left-3 z-[9996] w-[268px] max-w-[calc(100vw-24px)] transition-all duration-500 ease-out ${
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
              title="পপআপ বন্ধ করুন"
              className="absolute top-2 right-2 w-5 h-5 rounded-full bg-gray-100 hover:bg-red-500 text-gray-500 hover:text-white flex items-center justify-center transition-colors z-20 cursor-pointer"
            >
              <i className="bx bx-x text-sm font-bold" />
            </button>

            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-primary-700 text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-emerald-400/30">
              <i className="bx bx-check-shield text-2xl" />
            </div>

            <div className="text-left min-w-0 flex-1">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <p className="font-extrabold text-gray-900 text-xs truncate">
                  {toastData.name}
                </p>
              </div>
              <p className="text-[11px] font-bold text-primary-700 leading-snug">
                {toastData.amount}{' '}
                <span className="text-gray-500 font-semibold">উত্তোলন সফল</span>
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                <span
                  className={`font-extrabold px-1.5 py-0.5 rounded-md text-[9.5px] leading-none border ${
                    toastData.method === 'bKash'
                      ? 'text-pink-600 bg-pink-50 border-pink-200'
                      : toastData.method === 'Nagad'
                      ? 'text-orange-600 bg-orange-50 border-orange-200'
                      : 'text-purple-700 bg-purple-50 border-purple-200'
                  }`}
                >
                  {toastData.method}
                </span>
                <span className="text-[10px] text-gray-400">{toastData.time}</span>
              </div>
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
            <h3 className="text-xl font-bold text-gray-800 mb-2">কাস্টমার কেয়ার</h3>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              যেকোনো সমস্যা বা প্রয়োজনে আমাদের সাপোর্ট টিমের সাথে যোগাযোগ করুন।
            </p>
            <div className="space-y-3">
              <button
                onClick={openWhatsApp}
                className="w-full py-3.5 rounded-xl font-bold text-white shadow-md bg-gradient-to-r from-emerald-500 to-green-600 flex justify-center items-center gap-2 active:scale-95 transition-transform"
              >
                <i className="bx bxl-whatsapp text-xl" /> হোয়াটসঅ্যাপে মেসেজ দিন
              </button>
              <button
                onClick={() => {
                  setCustomerCareOpen(false);
                  openLiveChat();
                }}
                className="w-full py-3.5 rounded-xl font-bold text-white shadow-md bg-gradient-to-r from-primary-700 to-primary-500 flex justify-center items-center gap-2 active:scale-95 transition-transform"
              >
                <i className="bx bx-chat text-xl" /> লাইভ চ্যাট শুরু করুন
              </button>
              <button
                onClick={() => setCustomerCareOpen(false)}
                className="w-full py-3 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                বন্ধ করুন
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
                <i className="bx bx-search-alt text-primary-600 text-xl" /> ট্রানজেকশন ও সেবা খুঁজুন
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
                placeholder="TrxID, টাকার পরিমাণ বা সেবার নাম লিখুন..."
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-primary-600"
              />
            </div>
            <div className="max-h-72 overflow-y-auto space-y-2.5 pr-1 hide-scrollbar">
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
                    navigate('my-loans-page');
                  }}
                  className="p-3 bg-white rounded-xl border border-gray-200 flex items-center justify-between cursor-pointer hover:border-primary-400"
                >
                  <div>
                    <p className="text-xs font-bold text-gray-800">
                      {tx.type === 'CASHOUT' ? 'ক্যাশ আউট' : 'লোন আবেদন'} — ৳ {tx.amount}
                    </p>
                    <p className="text-[10px] text-gray-500 font-mono">TrxID: {tx.trx}</p>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-gray-100 text-gray-700">
                    {tx.status}
                  </span>
                </div>
              ))}
              {matchedServices.length === 0 && matchedTx.length === 0 && (
                <p className="text-xs text-gray-400 text-center py-6">কোনো তথ্য খুঁজে পাওয়া যায়নি।</p>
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
                <i className="bx bx-qr-scan text-primary-600 text-xl" /> QR স্ক্যান পেমেন্ট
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
                {qrStatusMsg}
              </p>
            </div>
            <p className="text-xs text-gray-500 mb-4">
              কিউআর কোড স্ক্যান করলে সরাসরি আমাদের অফিসিয়াল পেমেন্ট অপশনে নিয়ে যাওয়া হবে।
            </p>
            <button
              onClick={() => {
                setQrOpen(false);
                navigate('deposit-page');
                showPopup(
                  'পেমেন্ট গেটওয়ে প্রস্তুত',
                  'স্ক্যান সম্পন্ন! নিচে প্রদর্শিত অফিসিয়াল নাম্বারে সেন্ড মানি করে TrxID জমা দিন।',
                  'success'
                );
              }}
              className="w-full py-3.5 bg-gradient-to-r from-primary-800 to-primary-600 text-white rounded-xl font-bold text-xs shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              <i className="bx bx-check-shield text-lg" /> পেমেন্ট নাম্বারে যান (Direct Pay)
            </button>
          </div>
        </div>
      )}

      {/* First Login Help Video Modal */}
      {firstVideoOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9998] backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 text-center relative border-4 border-primary-600">
            <div className="w-16 h-16 rounded-full bg-primary-50 text-primary-700 flex items-center justify-center mx-auto mb-3 text-3xl animate-bounce">
              <i className="bx bx-video-plus" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">{videoTitle}</h3>
            <p className="text-xs text-gray-600 mb-4 leading-relaxed">{videoText}</p>
            <div className="mb-4">
              <a
                href={videoHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeFirstVideo}
                className="w-full py-3 bg-gradient-to-r from-primary-800 to-primary-600 text-white rounded-xl font-bold text-xs shadow-md transition-transform active:scale-95 flex items-center justify-center gap-1 my-2"
              >
                <i className="bx bx-play-circle text-base" /> ভিডিও দেখুন
              </a>
            </div>
            <button
              onClick={closeFirstVideo}
              className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold text-xs transition-colors"
            >
              বন্ধ করুন
            </button>
          </div>
        </div>
      )}

      {/* Loading Spinner */}
      {spinnerVisible && (
        <div className="fixed inset-0 bg-black/60 z-[9999] flex items-center justify-center backdrop-blur-sm">
          <div className="bg-white p-5 rounded-2xl flex flex-col items-center justify-center shadow-2xl">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary-600 mb-3" />
            <p className="text-sm font-bold text-gray-800">অপেক্ষা করুন...</p>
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
              ঠিক আছে
            </button>
          </div>
        </div>
      )}
    </>
  );
}
