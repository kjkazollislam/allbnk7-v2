import React, { useState, useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import { BANKS_CONFIG, DEFAULT_BRAND_NAME, svgPlaceholder } from '../../shared/helpers';

export default function BrandTab() {
  const { settings, saveSetting, uploadToImgBB, openAlert } = useAdmin();

  const [appName, setAppName] = useState(DEFAULT_BRAND_NAME);
  const [marqueeText, setMarqueeText] = useState('');
  const [bankNames, setBankNames] = useState({});

  useEffect(() => {
    setAppName(settings.app_name || DEFAULT_BRAND_NAME);
    setMarqueeText(
      settings.app_marquee_text ||
        '📢 লোন আবেদন করতে আপনার পছন্দের যেকোনো একটি ব্যাংক সিলেক্ট করুন — মাত্র ৫ মিনিটে সর্বোচ্চ ৫ লক্ষ টাকা পর্যন্ত তাৎক্ষণিক ক্যাশ লোন অনুমোদন!'
    );

    const namesMap = {};
    BANKS_CONFIG.forEach((b) => {
      namesMap[b.key] = settings['bank_name_' + b.key] || b.bn;
    });
    setBankNames(namesMap);
  }, [settings]);

  const handleUploadAppLogo = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadToImgBB(file);
    if (url) {
      await saveSetting('app_logo', url);
      openAlert('সফল!', 'মূল লোগো সফলভাবে আপলোড ও সেভ করা হয়েছে!', 'success');
    }
  };

  const handleSaveBrandName = async () => {
    if (!appName.trim()) return;
    await saveSetting('app_name', appName.trim());
    openAlert('সফল!', 'ওয়েবসাইটের নাম সফলভাবে সেভ করা হয়েছে!', 'success');
  };

  const handleUploadHeaderBg = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadToImgBB(file);
    if (url) {
      await saveSetting('app_header_bg', url);
      openAlert('সফল!', 'হোম হেডার ব্যাকগ্রাউন্ড ছবি সফলভাবে আপলোড ও সেভ করা হয়েছে!', 'success');
    }
  };

  const handleResetHeaderBg = async () => {
    await saveSetting('app_header_bg', '');
    openAlert('সফল!', 'হোম হেডার ব্যাকগ্রাউন্ড ছবি রিসেট করা হয়েছে।', 'info');
  };

  const handleSaveHomeTicker = async () => {
    await saveSetting('app_marquee_text', marqueeText.trim());
    openAlert('সফল!', 'হোম পেজের চলমান নিউজ টিকার সফলভাবে আপডেট করা হয়েছে!', 'success');
  };

  const handleUploadBankLogo = async (e, bankKey) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadToImgBB(file);
    if (url) {
      await saveSetting('bank_' + bankKey, url);
      openAlert('সফল!', 'ব্যাংক লোগো ছবি সফলভাবে আপলোড হয়েছে!', 'success');
    }
  };

  const handleSaveAllBankNames = async () => {
    for (const b of BANKS_CONFIG) {
      const val = (bankNames[b.key] || '').trim();
      if (val) {
        await saveSetting('bank_name_' + b.key, val);
      }
    }
    openAlert('সফল!', '১২টি ব্যাংকের নাম সফলভাবে সেভ ও সিঙ্ক করা হয়েছে!', 'success');
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="border-b border-slate-700 pb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          ওয়েবসাইট নাম, লোগো, ১২টি ব্যাংক ও হোম টিকার সেটিং
        </h2>
        <p className="text-xs text-slate-400">
          ইউজার প্যানেলের ব্র্যান্ডিং, হোম পেজের চলমান নিউজ টিকার, হেডার ব্যাকগ্রাউন্ড ও ১২টি ব্যাংকের লোগো এবং নাম পরিবর্তন করুন
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full">
        {/* Brand Name & Logo */}
        <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 space-y-4 w-full">
          <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
            <i className="bx bx-edit text-primary-500" /> ওয়েবসাইটের নাম ও মূল লোগো
          </h3>
          <div>
            <label className="block text-xs text-slate-400 mb-1">ওয়েবসাইট / অ্যাপের নাম (Brand Name)</label>
            <input
              type="text"
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              placeholder={DEFAULT_BRAND_NAME}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-500"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-2">অ্যাপের মূল লোগো আপলোড করুন:</label>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-slate-900 border border-slate-700 p-3 rounded-xl">
              <img
                src={settings.app_logo || svgPlaceholder('Logo', '#059669')}
                alt="App Logo"
                className="w-14 h-14 rounded-xl border border-slate-700 bg-slate-800 object-contain p-1"
              />
              <div className="flex-1 w-full overflow-hidden">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUploadAppLogo}
                  className="w-full text-xs text-slate-300 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:font-semibold file:bg-primary-700 file:text-white cursor-pointer"
                />
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleSaveBrandName}
            className="w-full bg-primary-700 hover:bg-primary-600 text-white font-bold py-3 rounded-xl transition-colors"
          >
            নাম সেভ করুন
          </button>
        </div>

        {/* Ticker & Header BG */}
        <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 space-y-4 w-full">
          <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
            <i className="bx bx-news text-amber-400" /> হোম পেজ নিউজ টিকার ও হেডার ব্যাকগ্রাউন্ড
          </h3>
          <div>
            <label className="block text-xs text-slate-400 mb-1">
              চলমান নিউজ টিকার টেক্সট (Scrolling Marquee Notice)
            </label>
            <textarea
              rows={2}
              value={marqueeText}
              onChange={(e) => setMarqueeText(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-primary-500"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-2">হোম হেডার ব্যাকগ্রাউন্ড ছবি (ঐচ্ছিক):</label>
            <div className="flex items-center gap-3 bg-slate-900 border border-slate-700 p-3 rounded-xl">
              <img
                src={settings.app_header_bg || svgPlaceholder('Header BG', '#1e293b')}
                alt="Header BG"
                className="w-16 h-12 rounded-lg border border-slate-700 bg-slate-800 object-cover flex-shrink-0"
              />
              <div className="flex-1 overflow-hidden">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUploadHeaderBg}
                  className="w-full text-[10px] text-slate-300 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:font-semibold file:bg-primary-700 file:text-white cursor-pointer"
                />
              </div>
              <button
                type="button"
                onClick={handleResetHeaderBg}
                className="text-xs text-red-400 hover:text-red-300 px-2 py-1 rounded bg-red-500/10 border border-red-500/20"
                title="রিসেট"
              >
                <i className="bx bx-trash" />
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={handleSaveHomeTicker}
            className="w-full bg-primary-700 hover:bg-primary-600 text-white font-bold py-3 rounded-xl transition-colors"
          >
            টিকার ও হেডার সেভ করুন
          </button>
        </div>

        {/* 12 Banks Grid */}
        <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 xl:col-span-2 w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-bold text-lg text-white flex items-center gap-2">
                <i className="bx bxs-bank text-primary-500" /> ১২টি ব্যাংকের ফুল-বক্স লোগো ও নিচের নাম সেটআপ
              </h3>
              <p className="text-xs text-slate-400">
                প্রতিটি ঘরে আপলোড করা ছবি ও ব্যাংকের নাম ইউজার হোম পেজে সরাসরি সিঙ্ক হবে
              </p>
            </div>
            <button
              type="button"
              onClick={handleSaveAllBankNames}
              className="bg-primary-700 hover:bg-primary-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition-colors shrink-0"
            >
              <i className="bx bx-save" /> সব ব্যাংকের নাম সেভ করুন
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4">
            {BANKS_CONFIG.map((b, idx) => (
              <div
                key={b.key}
                className={`bg-slate-900 p-3 rounded-xl border space-y-2.5 ${
                  idx >= 6 ? 'border-primary-600/40' : 'border-slate-700'
                }`}
              >
                <span className={`text-xs font-bold block ${idx >= 6 ? 'text-emerald-300' : 'text-slate-300'}`}>
                  {idx + 1} নম্বর ব্যাংক:
                </span>
                <img
                  src={settings['bank_' + b.key] || svgPlaceholder(b.code, b.bg)}
                  alt={b.bn}
                  className="w-full h-16 rounded-lg border border-slate-700 bg-slate-800 object-cover"
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUploadBankLogo(e, b.key)}
                  className="w-full text-[10px] text-slate-300 file:py-1 file:px-2 file:rounded file:border-0 file:bg-slate-700 file:text-white cursor-pointer"
                />
                <input
                  type="text"
                  value={bankNames[b.key] || ''}
                  onChange={(e) => setBankNames((prev) => ({ ...prev, [b.key]: e.target.value }))}
                  placeholder={`যেমন: ${b.bn}`}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white outline-none focus:border-primary-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
