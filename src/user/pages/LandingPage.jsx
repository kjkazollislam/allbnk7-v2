import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import CustomerReviews from '../components/CustomerReviews';
import { DEFAULT_SUPPORT_EMAIL } from '../../shared/helpers';

const STATS = [
  { label: 'মোট নিবন্ধিত গ্রাহক', value: '৫০,০০০+', icon: 'bx-group' },
  { label: 'মোট বিতরণকৃত লোন', value: '৳ ১২০ কোটি+', icon: 'bx-money' },
  { label: 'গড় অনুমোদন সময়', value: '৫ মিনিট', icon: 'bx-timer' },
  { label: 'গ্রাহক সন্তুষ্টি হার', value: '৯৮%', icon: 'bx-happy-heart-eyes' },
];

const LANDING_FAQS = [
  {
    q: 'কারা এই লোন সেবার জন্য আবেদন করতে পারবেন?',
    a: 'বাংলাদেশের যেকোনো প্রাপ্তবয়স্ক নাগরিক যাদের বৈধ জাতীয় পরিচয়পত্র (NID) এবং সচল মোবাইল নাম্বার আছে, তারা ঘরে বসেই আবেদন করতে পারবেন।',
  },
  {
    q: 'সর্বোচ্চ কত টাকা এবং কত মাসের জন্য লোন নেওয়া যাবে?',
    a: '৫,০০০ টাকা থেকে শুরু করে সর্বোচ্চ ৫,০০,০০০ টাকা পর্যন্ত ৩, ৬, ৯, ১২, ১৮, ২৪ বা ৩৬ মাসের সহজ মেয়াদে আবেদন করা যায়।',
  },
  {
    q: 'লোন অনুমোদন হতে কত সময় লাগে?',
    a: 'সঠিক তথ্য ও প্রয়োজনীয় ধাপ সম্পন্ন করার পর সাধারণত ৫ থেকে ১৫ মিনিটের মধ্যেই আবেদন যাচাই করে অনুমোদন দেওয়া হয়।',
  },
  {
    q: 'অনুমোদিত টাকা কীভাবে গ্রহণ ও উত্তোলন করব?',
    a: 'আবেদন অনুমোদিত হলে টাকা সরাসরি আপনার অ্যাপ ব্যালেন্সে যোগ হবে এবং সেখান থেকে বিকাশ, নগদ বা রকেটে সহজেই উত্তোলন করতে পারবেন।',
  },
  {
    q: 'মাসিক কিস্তি কীভাবে পরিশোধ করতে হয়?',
    a: 'আপনার পছন্দের মোবাইল ব্যাংকিং (বিকাশ, নগদ বা রকেট) ব্যবহার করে নির্ধারিত তারিখে সহজেই মাসিক কিস্তি পরিশোধ করা যায়।',
  },
  {
    q: 'আমার ব্যক্তিগত তথ্য কি সম্পূর্ণ নিরাপদ?',
    a: 'হ্যাঁ, আমাদের প্ল্যাটফর্মে গ্রাহকের সকল তথ্য ও লেনদেন সম্পূর্ণ নিরাপদ এবং সুরক্ষিত ব্যবস্থায় সংরক্ষিত থাকে।',
  },
];

export default function LandingPage() {
  const { brandName, appLogo, navigate, setCustomerCareOpen, openWhatsApp } = useApp();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="flex flex-col min-h-screen bg-[#f4fbf8]">
      {/* Top Landing Navbar */}
      <header className="w-full ios-glass-header sticky top-0 z-50 px-4 md:px-12 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('landing-page')}>
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center p-1 shadow-md">
            <img src={appLogo} className="w-full h-full object-contain rounded-lg" alt="Logo" />
          </div>
          <span className="font-extrabold text-xl text-primary-800 tracking-tight">{brandName}</span>
        </div>
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => navigate('login-page')}
            className="px-4 sm:px-3 py-1.5 rounded-xl font-bold text-xs md:text-sm text-primary-700 bg-primary-50 hover:bg-primary-100 border border-primary-200 transition-all active:scale-95 flex items-center gap-1.5"
          >
            <i className="bx bx-log-in-circle text-base" /> লগইন করুন
          </button>
          <button
            type="button"
            onClick={() => navigate('register-page')}
            className="px-4 sm:px-3 py-1.5 rounded-xl font-bold text-xs md:text-sm text-white bg-gradient-to-r from-primary-700 to-primary-500 shadow-md hover:opacity-95 transition-all active:scale-95 flex items-center gap-1.5"
          >
            <i className="bx bx-user-plus text-base" /> একাউন্ট খুলুন
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full bg-gradient-to-br from-[#ecfdf5] via-[#f0fdf9] to-[#f4f5f7] py-12 md:py-20 px-4 md:px-12 border-b border-primary-100 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/90 border border-primary-200 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold text-primary-700 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-primary-600 animate-ping" /> ১০০% ডিজিটাল ও তাৎক্ষণিক ক্যাশ লোন সেবা
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight max-w-3xl mx-auto">
            সহজ শর্তে <span className="text-primary-600">ক্যাশ লোন</span> নিন সর্বোচ্চ ৫,০০,০০০ টাকা পর্যন্ত
          </h1>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto">
            অনলাইনে "ক্যাশ লোন" সেবার জন্য আবেদন করুন এবং মাত্র কয়েক মিনিটের মধ্যে আপনার বিকাশ, নগদ বা ব্যাংক একাউন্টে অর্থ গ্রহণ করুন। কোনো জামানত বা অতিরিক্ত কাগজপত্রের ঝামেলা ছাড়াই।
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              type="button"
              onClick={() => navigate('register-page')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-extrabold text-sm md:text-base text-white bg-gradient-to-r from-primary-800 via-primary-600 to-primary-500 shadow-[0_10px_25px_rgba(5,150,105,0.35)] hover:shadow-[0_15px_30px_rgba(5,150,105,0.5)] hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <i className="bx bx-user-plus text-xl" /> একাউন্ট খুলুন (রেজিস্ট্রেশন)
            </button>
            <button
              type="button"
              onClick={() => navigate('login-page')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-extrabold text-sm md:text-base text-primary-800 bg-white hover:bg-primary-50 border-2 border-primary-300 shadow-md hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <i className="bx bx-log-in-circle text-xl" /> লগইন করুন
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8 text-left">
            <div className="bg-white/90 backdrop-blur p-4 rounded-2xl border border-primary-100 shadow-sm flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 font-black text-sm border border-primary-200">
                24/7
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-xs md:text-sm">সার্বক্ষণিক অনলাইন সেবা</h4>
                <p className="text-[11px] text-gray-500 mt-0.5">দিন-রাত ২৪ ঘণ্টা যেকোনো সময় আবেদন করা যায়।</p>
              </div>
            </div>
            <div className="bg-white/90 backdrop-blur p-4 rounded-2xl border border-primary-100 shadow-sm flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 text-2xl border border-primary-200">
                <i className="bx bx-timer" />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-xs md:text-sm">অগ্রিম পরিশোধের সুবিধা</h4>
                <p className="text-[11px] text-gray-500 mt-0.5">কোনো অতিরিক্ত কমিশন ফি ছাড়াই আগে পরিশোধ করুন।</p>
              </div>
            </div>
            <div className="bg-white/90 backdrop-blur p-4 rounded-2xl border border-primary-100 shadow-sm flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 font-black text-base border border-primary-200">
                0%
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-xs md:text-sm">৫ মিনিটে লোন ক্রেডিট</h4>
                <p className="text-[11px] text-gray-500 mt-0.5">যাচাই সম্পন্ন হলেই দ্রুততম সময়ে ব্যালেন্স যুক্ত হয়।</p>
              </div>
            </div>
            <div className="bg-white/90 backdrop-blur p-4 rounded-2xl border border-primary-100 shadow-sm flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 text-2xl border border-primary-200">
                <i className="bx bx-credit-card-front" />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-xs md:text-sm">সহজ কিস্তি পরিশোধ</h4>
                <p className="text-[11px] text-gray-500 mt-0.5">মোবাইল ব্যাংকিংয়ের মাধ্যমে অটোমেটিক পেমেন্ট কনফিগারেশন।</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section (সংখ্যায় আমাদের সাফল্য) */}
      <section className="w-full py-10 px-4 md:px-12 bg-gradient-to-r from-primary-900 via-primary-800 to-primary-700 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-xl md:text-2xl font-extrabold mb-6 text-emerald-50">
            সংখ্যায় আমাদের সাফল্য ও গ্রাহক আস্থা
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map((st, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-5 text-center shadow-lg"
              >
                <i className={`bx ${st.icon} text-3xl text-emerald-300 mb-2`} />
                <h3 className="text-2xl md:text-3xl font-black text-white">{st.value}</h3>
                <p className="text-xs text-emerald-100 mt-1 font-semibold">{st.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Icon Cards Section */}
      <section className="w-full py-12 px-4 md:px-12 bg-[#f4f5f7]">
        <div className="max-w-6xl mx-auto">
          <div className="text-left mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">অন্যান্য ব্যাংক লোন থেকে আমাদের পার্থক্য</h2>
            <p className="text-xs md:text-sm text-gray-600 max-w-2xl leading-relaxed">
              ‘ক্যাশ লোন’ এমন একটি ডিজিটাল সেবা যার মাধ্যমে যেকোনো প্রয়োজনে ঘরে বসেই তহবিল পাওয়া যায়। আপনি ৩, ৬, ১২, ২৪ বা ৩৬ মাসের সহজ মেয়াদে এই ঋণের জন্য আবেদন করতে পারবেন।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div className="w-20 h-20 rounded-2xl bg-amber-50 flex items-center justify-center mb-5 shadow-inner border border-amber-100">
                <span className="text-3xl font-black text-amber-500 drop-shadow">0%</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-2">কমিশন ছাড়াই টাকা উত্তোলন</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  আপনার অনুমোদিত লোনের অর্থ বিকাশ বা নগদে উত্তোলন করুন কোনো অতিরিক্ত ক্যাশআউট চার্জ ছাড়াই।
                </p>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div className="w-20 h-20 rounded-2xl bg-emerald-50 flex items-center justify-center mb-5 shadow-inner border border-emerald-100">
                <i className="bx bxs-wallet-alt text-5xl text-emerald-500 drop-shadow" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-2">যেকোনো প্রয়োজনে ঋণ</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  ব্যবসা, কৃষি, চিকিৎসা, বাড়ি মেরামত বা প্রবাস যাত্রার জন্য যেকোনো সময় লোন গ্রহণ করুন।
                </p>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div className="w-20 h-20 rounded-2xl bg-emerald-50 flex items-center justify-center mb-5 shadow-inner border border-emerald-100">
                <span className="text-4xl font-black text-primary-600 drop-shadow">%</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-2">সবচেয়ে সাশ্রয়ী ইন্টারেস্ট রেট</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  আমাদের বার্ষিক ও মাসিক মুনাফার হার অত্যন্ত নমনীয়, যা সাধারণ গ্রাহকদের সাধ্যের মধ্যে।
                </p>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div className="w-20 h-20 rounded-2xl bg-indigo-50 flex items-center justify-center mb-5 shadow-inner border border-indigo-100">
                <i className="bx bxs-zap text-5xl text-indigo-500 drop-shadow" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-2">দ্রুততম অনুমোদন প্রক্রিয়া</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  মাত্র ৫ মিনিটে অনলাইন ফর্ম পূরণ ও এনআইডি যাচাইয়ের মাধ্যমে তাৎক্ষণিক লোন অনুমোদন।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Steps */}
      <section className="w-full py-12 px-4 md:px-12 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-8">মাত্র ৩টি সহজ ধাপে লোন নিন</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 shadow-sm relative z-10 hover:-translate-y-1 transition-transform">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg border-4 border-white">
                ১
              </div>
              <h3 className="font-bold text-gray-900 mb-2">একাউন্ট ও এনআইডি যাচাই</h3>
              <p className="text-xs text-gray-500">আপনার সঠিক তথ্য এবং এনআইডি কার্ডের ছবি দিয়ে প্রোফাইল ভেরিফাই করুন।</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 shadow-sm relative z-10 hover:-translate-y-1 transition-transform">
              <div className="w-16 h-16 bg-amber-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg border-4 border-white">
                ২
              </div>
              <h3 className="font-bold text-gray-900 mb-2">লোনের জন্য আবেদন</h3>
              <p className="text-xs text-gray-500">আপনার প্রয়োজনীয় এমাউন্ট এবং মেয়াদ সিলেক্ট করে সাবমিট করুন।</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 shadow-sm relative z-10 hover:-translate-y-1 transition-transform">
              <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg border-4 border-white">
                ৩
              </div>
              <h3 className="font-bold text-gray-900 mb-2">তাৎক্ষণিক অর্থ গ্রহণ</h3>
              <p className="text-xs text-gray-500">আবেদন অনুমোদিত হওয়ার ৫ মিনিটের মধ্যে টাকা আপনার অ্যাকাউন্টে।</p>
            </div>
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
            <h3 className="font-bold text-sm md:text-base tracking-widest uppercase">Live Payouts</h3>
          </div>
          <div className="ticker-wrapper flex-1">
            <div className="ticker-text font-medium text-sm text-primary-100">
              <span className="text-white font-bold">মোঃ শরিফুল</span> পেয়েছেন ৳২০,০০০ (bKash) •{' '}
              <span className="text-white font-bold">আরিফ হোসেন</span> পেয়েছেন ৳৫০,০০০ (Nagad) •{' '}
              <span className="text-white font-bold">সুমাইয়া আক্তার</span> পেয়েছেন ৳১০,০০০ (Rocket) •{' '}
              <span className="text-white font-bold">রানা মাহমুদ</span> পেয়েছেন ৳১,০০,০০০ (Bank)
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews with Cartoon Avatars */}
      <section className="w-full py-12 px-4 md:px-12 bg-[#f4f5f7]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">আমাদের গ্রাহকরা কী বলছেন</h2>
          <p className="text-xs md:text-sm text-gray-500 mb-8">সারা বাংলাদেশের হাজারো সন্তুষ্ট গ্রাহকের অভিজ্ঞতা</p>
          <CustomerReviews variant="grid" />
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="w-full py-12 px-4 md:px-12 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">সাধারণ জিজ্ঞাসা (FAQ)</h2>
            <p className="text-xs md:text-sm text-gray-500">আপনার মনে থাকা সাধারণ কিছু প্রশ্নের সহজ উত্তর</p>
          </div>

          <div className="space-y-3">
            {LANDING_FAQS.map((item, idx) => {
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
            <h2 className="text-2xl md:text-3xl font-extrabold">কোনো প্রশ্ন আছে? আমরা আছি আপনার পাশে</h2>
            <p className="text-xs md:text-sm text-emerald-100 max-w-xl mx-auto">
              লোন আবেদন বা একাউন্ট সংক্রান্ত যেকোনো সহায়তার জন্য সরাসরি আমাদের ২৪/৭ সাপোর্ট টিমের সাথে যোগাযোগ করুন অথবা এখনই নতুন একাউন্ট খুলুন।
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('register-page')}
                className="w-full sm:w-auto px-7 py-3.5 bg-white text-primary-800 font-extrabold text-sm rounded-2xl shadow-md hover:bg-emerald-50 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <i className="bx bx-user-plus text-xl" /> এখনই একাউন্ট খুলুন
              </button>
              <button
                type="button"
                onClick={openWhatsApp}
                className="w-full sm:w-auto px-7 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-sm rounded-2xl shadow-md border border-white/30 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <i className="bx bxl-whatsapp text-xl" /> হোয়াটসঅ্যাপ সাপোর্ট
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Footer */}
      <footer className="w-full bg-white text-gray-800 pt-12 mt-auto border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 md:px-12 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          <div className="space-y-4">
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
            <div className="inline-block bg-primary-50 text-primary-700 font-bold text-xs px-4 py-1.5 rounded-full mb-4 shadow-sm border border-primary-100">
              আমাদের কোম্পানি
            </div>
            <ul className="space-y-2.5 text-xs text-gray-600">
              <li><button type="button" onClick={() => navigate('login-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> আমাদের সম্পর্কে (About Us)</button></li>
              <li><button type="button" onClick={() => setCustomerCareOpen(true)} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> যোগাযোগ করুন (Contact Us)</button></li>
              <li><button type="button" onClick={() => navigate('login-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> সাধারণ জিজ্ঞাসা (FAQ)</button></li>
              <li><button type="button" onClick={() => navigate('login-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> গোপনীয়তা নীতি (Privacy Policy)</button></li>
            </ul>
          </div>
          <div>
            <div className="inline-block bg-primary-50 text-primary-700 font-bold text-xs px-4 py-1.5 rounded-full mb-4 shadow-sm border border-primary-100">
              লোন সেবাসমূহ
            </div>
            <ul className="space-y-2.5 text-xs text-gray-600">
              <li><button type="button" onClick={() => navigate('register-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> পার্সোনাল রিটেল লোন</button></li>
              <li><button type="button" onClick={() => navigate('register-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> এসএমই ও ব্যবসা লোন</button></li>
              <li><button type="button" onClick={() => navigate('register-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> কৃষি ও প্রবাসী লোন</button></li>
              <li><button type="button" onClick={() => navigate('register-page')} className="hover:text-primary-600 flex items-center gap-2"><i className="bx bx-redo text-primary-500 text-base" /> জরুরি ক্যাশ ক্রেডিট</button></li>
            </ul>
          </div>
          <div>
            <div className="inline-block bg-primary-50 text-primary-700 font-bold text-xs px-4 py-1.5 rounded-full mb-4 shadow-sm border border-primary-100">
              যোগাযোগের ঠিকানা
            </div>
            <ul className="space-y-3 text-xs text-gray-700">
              <li className="flex items-start gap-2.5"><i className="bx bxs-map text-primary-600 text-base mt-0.5" /> <span>গুলশান ১, ১২০২, ঢাকা, বাংলাদেশ</span></li>
              <li className="flex items-center gap-2.5"><i className="bx bxs-envelope text-primary-600 text-base" /> <span>{DEFAULT_SUPPORT_EMAIL}</span></li>
              <li className="flex items-center gap-2.5"><i className="bx bxs-phone-call text-primary-600 text-base" /> <span>+880 31-524120</span></li>
            </ul>
            <div className="mt-4 border border-gray-200 rounded-xl p-3 bg-gray-50">
              <p className="text-[10px] text-gray-500 mb-1">Member of:</p>
              <div className="flex items-center gap-4 font-black text-sm tracking-wider">
                <span className="text-emerald-600">BASIS</span> • <span className="text-sky-600">e-CAB</span>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-gray-50 py-4 px-4 md:px-12 border-t border-gray-200">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
            <p>© Copyright 2026 <strong className="text-gray-900">{brandName}</strong>. All Rights Reserved.</p>
            <div className="flex items-center gap-3">
              <span>সোশ্যাল মিডিয়া:</span>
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
