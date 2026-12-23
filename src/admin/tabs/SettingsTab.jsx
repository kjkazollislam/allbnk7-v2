import React, { useState, useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import { DEFAULT_BRAND_NAME, svgPlaceholder } from '../../shared/helpers';

export default function SettingsTab() {
  const { settings, saveSetting, uploadToImgBB, openAlert } = useAdmin();

  const [whatsapp, setWhatsapp] = useState('01700000000');
  const [liveChatEnabled, setLiveChatEnabled] = useState('true');
  const [tawkPropertyId, setTawkPropertyId] = useState('');
  const [liveChatUrl, setLiveChatUrl] = useState('');

  const [helpVideoTitle, setHelpVideoTitle] = useState('স্বাগতম! সাহায্যের প্রয়োজন?');
  const [helpVideoUrl, setHelpVideoUrl] = useState('');
  const [helpVideoText, setHelpVideoText] = useState(
    'সহজে লোন আবেদন করা ও জামানত জমা দিয়ে ব্যালেন্স পাওয়ার নিয়ম জানতে ভিডিওটি দেখতে পারেন।'
  );
  const [verifyVideoUrl, setVerifyVideoUrl] = useState('');
  const [aboutText, setAboutText] = useState('');

  useEffect(() => {
    setWhatsapp(settings.app_whatsapp || '01700000000');
    setLiveChatEnabled(settings.app_live_chat_enabled !== 'false' ? 'true' : 'false');
    setTawkPropertyId(settings.app_tawk_property_id || '');
    setLiveChatUrl(settings.app_live_chat_url || '');

    setHelpVideoTitle(settings.app_help_video_title || 'স্বাগতম! সাহায্যের প্রয়োজন?');
    setHelpVideoText(
      settings.app_help_video_text ||
        'সহজে লোন আবেদন করা ও জামানত জমা দিয়ে ব্যালেন্স পাওয়ার নিয়ম জানতে ভিডিওটি দেখতে পারেন।'
    );
    setHelpVideoUrl(settings.app_help_video || '');
    setVerifyVideoUrl(settings.app_verify_video || '');

    setAboutText(
      settings.app_about ||
        `${DEFAULT_BRAND_NAME} একটি সম্পূর্ণ স্বাধীন এবং প্রাইভেট লোন সেবাদানকারী প্রতিষ্ঠান। ব্যবহারকারীদের প্রদানকৃত এনআইডি (NID) এবং ব্যক্তিগত তথ্য সম্পূর্ণ এনক্রিপ্টেড অবস্থায় সুরক্ষিত রাখা হয়।`
    );
  }, [settings]);

  const handleSaveWhatsApp = async () => {
    await saveSetting('app_whatsapp', whatsapp.trim());
    openAlert('সফল!', 'হোয়াটসঅ্যাপ নাম্বার সেভ করা হয়েছে!', 'success');
  };

  const handleSaveLiveChat = async () => {
    await saveSetting('app_live_chat_enabled', liveChatEnabled);
    await saveSetting('app_tawk_property_id', tawkPropertyId.trim());
    await saveSetting('app_live_chat_url', liveChatUrl.trim());
    openAlert('সফল!', 'লাইভ চ্যাট (Tawk.to ও ডাইরেক্ট চ্যাট লিংক) সেটিংস সফলভাবে সেভ হয়েছে!', 'success');
  };

  const handleSaveHelpVideo = async () => {
    if (helpVideoTitle.trim()) await saveSetting('app_help_video_title', helpVideoTitle.trim());
    if (helpVideoText.trim()) await saveSetting('app_help_video_text', helpVideoText.trim());
    await saveSetting('app_help_video', helpVideoUrl.trim());
    openAlert('সফল!', 'সাহায্য ভিডিওর লিঙ্ক, শিরোনাম ও টেক্সট সফলভাবে সেভ করা হয়েছে!', 'success');
  };

  const handleSaveVerifyVideo = async () => {
    await saveSetting('app_verify_video', verifyVideoUrl.trim());
    openAlert('সফল!', 'ভেরিফিকেশন ভিডিওর লিংক সফলভাবে সেভ করা হয়েছে!', 'success');
  };

  const handleCertUpload = async (e, key) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadToImgBB(file);
    if (url) {
      await saveSetting(key, url);
      openAlert('সফল!', 'সার্টিফিকেটের ছবি সফলভাবে আপলোড করা হয়েছে!', 'success');
    }
  };

  const handleSaveAbout = async () => {
    await saveSetting('app_about', aboutText);
    openAlert('সফল!', 'সম্পর্কে বিস্তারিত তথ্য আপডেট হয়েছে!', 'success');
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="border-b border-slate-700 pb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          হোয়াটসঅ্যাপ, লাইভ চ্যাট (Tawk.to), ভিডিও ও সার্টিফিকেট সেটআপ
        </h2>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full">
        {/* WhatsApp */}
        <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 w-full flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
              <i className="bx bxl-whatsapp text-emerald-400 text-2xl" /> হোয়াটসঅ্যাপ সাপোর্ট নম্বর
            </h3>
            <div>
              <label className="block text-xs text-slate-400 mb-1">WhatsApp নম্বর (যেমন: 017XXXXXXXX)</label>
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="01700000000"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={handleSaveWhatsApp}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-colors mt-4"
          >
            হোয়াটসঅ্যাপ সেভ করুন
          </button>
        </div>

        {/* Live Chat */}
        <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-primary-700/40 w-full space-y-4">
          <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
            <i className="bx bx-conversation text-primary-500 text-2xl" /> ফ্লোটিং লাইভ চ্যাট (Tawk.to / Direct Chat)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">লাইভ চ্যাট স্ট্যাটাস</label>
              <select
                value={liveChatEnabled}
                onChange={(e) => setLiveChatEnabled(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-3 text-xs text-white outline-none focus:border-primary-500 font-bold"
              >
                <option value="true">চালু (Online / Enabled)</option>
                <option value="false">বন্ধ (Offline / Disabled)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Tawk.to Property ID (ঐচ্ছিক)</label>
              <input
                type="text"
                value={tawkPropertyId}
                onChange={(e) => setTawkPropertyId(e.target.value)}
                placeholder="যেমন: 65a1b2c3d4e5f6/1hijk"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-3 text-xs text-white outline-none focus:border-primary-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">
              সরাসরি লাইভ চ্যাট লিংক (Direct Chat URL / Telegram / Messenger)
            </label>
            <input
              type="text"
              value={liveChatUrl}
              onChange={(e) => setLiveChatUrl(e.target.value)}
              placeholder="https://t.me/your_support অথবা চ্যাট লিংক..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-primary-500"
            />
          </div>
          <button
            type="button"
            onClick={handleSaveLiveChat}
            className="w-full bg-primary-700 hover:bg-primary-600 text-white font-bold py-3 rounded-xl transition-colors"
          >
            লাইভ চ্যাট সেটিংস সেভ করুন
          </button>
        </div>

        {/* Help Video */}
        <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 xl:col-span-2 space-y-4 w-full">
          <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
            <i className="bx bx-video text-primary-500" /> প্রথমবার লগইন সাহায্য ভিডিও ও পপ-আপ
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">পপ-আপ শিরোনাম (Title)</label>
              <input
                type="text"
                value={helpVideoTitle}
                onChange={(e) => setHelpVideoTitle(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">ভিডিও লিংক (YouTube / Online URL)</label>
              <input
                type="text"
                value={helpVideoUrl}
                onChange={(e) => setHelpVideoUrl(e.target.value)}
                placeholder="https://youtube.com/..."
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">পপ-আপ বার্তা (Body Message)</label>
            <textarea
              rows={2}
              value={helpVideoText}
              onChange={(e) => setHelpVideoText(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-primary-500"
            />
          </div>
          <button
            type="button"
            onClick={handleSaveHelpVideo}
            className="bg-primary-700 hover:bg-primary-600 text-white font-bold px-6 py-3 rounded-xl transition-colors w-full sm:w-auto"
          >
            ভিডিও ও টেক্সট সেভ করুন
          </button>
        </div>

        {/* Cashout Verify Video */}
        <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 xl:col-span-2 space-y-4 w-full">
          <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
            <i className="bx bx-play-circle text-primary-500" /> ক্যাশআউট ৩-ধাপের ভেরিফিকেশন টিউটোরিয়াল ভিডিও
          </h3>
          <div>
            <label className="block text-xs text-slate-400 mb-1">ভিডিও লিংক (YouTube / Online URL)</label>
            <input
              type="text"
              value={verifyVideoUrl}
              onChange={(e) => setVerifyVideoUrl(e.target.value)}
              placeholder="https://youtube.com/..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-500"
            />
          </div>
          <button
            type="button"
            onClick={handleSaveVerifyVideo}
            className="bg-primary-700 hover:bg-primary-600 text-white font-bold px-6 py-3 rounded-xl transition-colors w-full sm:w-auto"
          >
            ভেরিফিকেশন ভিডিও সেভ করুন
          </button>
        </div>

        {/* Certificates */}
        <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 xl:col-span-2 space-y-4 w-full">
          <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
            <i className="bx bx-certification text-amber-400" /> 'সম্পর্কে' পেজের সার্টিফিকেটসমূহ আপলোড
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 space-y-2 overflow-hidden">
              <label className="block text-xs font-bold text-slate-300">ই-টিন (TIN) ছবি:</label>
              <img
                src={settings.app_tin_cert || svgPlaceholder('TIN Certificate', '#047857')}
                alt="TIN"
                className="w-full h-24 sm:h-32 object-cover rounded-lg border border-slate-800 bg-slate-950 mb-2"
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleCertUpload(e, 'app_tin_cert')}
                className="w-full text-[10px] text-slate-300 file:py-1 file:px-2 file:rounded file:border-0 file:bg-primary-700 file:text-white cursor-pointer"
              />
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 space-y-2 overflow-hidden">
              <label className="block text-xs font-bold text-slate-300">ট্রেড লাইসেন্স ছবি:</label>
              <img
                src={settings.app_gov_cert || svgPlaceholder('Gov License', '#065f46')}
                alt="Gov License"
                className="w-full h-24 sm:h-32 object-cover rounded-lg border border-slate-800 bg-slate-950 mb-2"
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleCertUpload(e, 'app_gov_cert')}
                className="w-full text-[10px] text-slate-300 file:py-1 file:px-2 file:rounded file:border-0 file:bg-blue-600 file:text-white cursor-pointer"
              />
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 space-y-2 overflow-hidden">
              <label className="block text-xs font-bold text-slate-300">শরীয়াহ সনদ ছবি:</label>
              <img
                src={settings.app_cert_3 || svgPlaceholder('Shariah Cert', '#059669')}
                alt="Shariah"
                className="w-full h-24 sm:h-32 object-cover rounded-lg border border-slate-800 bg-slate-950 mb-2"
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleCertUpload(e, 'app_cert_3')}
                className="w-full text-[10px] text-slate-300 file:py-1 file:px-2 file:rounded file:border-0 file:bg-amber-600 file:text-white cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* About Us Text */}
        <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 xl:col-span-2 w-full">
          <h3 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
            <i className="bx bx-info-circle text-blue-400" /> 'সম্পর্কে' (About Us) বিস্তারিত তথ্য
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">কোম্পানি/অ্যাপের পরিচিতি বক্তব্য:</label>
              <textarea
                rows={4}
                value={aboutText}
                onChange={(e) => setAboutText(e.target.value)}
                placeholder="এখানে অ্যাপের তথ্য লিখুন..."
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-primary-500"
              />
            </div>
            <button
              type="button"
              onClick={handleSaveAbout}
              className="bg-primary-700 hover:bg-primary-600 text-white font-bold px-6 py-3 rounded-xl transition-colors w-full sm:w-auto"
            >
              তথ্য আপডেট করুন
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
