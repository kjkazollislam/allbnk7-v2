import React, { useState, useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import { svgPlaceholder } from '../../shared/helpers';

export default function FeesTab() {
  const { settings, saveSetting, uploadToImgBB, openAlert } = useAdmin();

  const [loanFeePercent, setLoanFeePercent] = useState('5');
  const [verifyFeePercent, setVerifyFeePercent] = useState('5');
  const [interestRate, setInterestRate] = useState('3');

  const [bkashNum, setBkashNum] = useState('01351365314');
  const [nagadNum, setNagadNum] = useState('01356032642');
  const [rocketNum, setRocketNum] = useState('018103462879');

  useEffect(() => {
    setLoanFeePercent(settings.app_loan_fee_percent || '5');
    setVerifyFeePercent(settings.app_verify_fee_percent || '5');
    setInterestRate(settings.app_interest_rate || '3');
    setBkashNum(settings.app_bkash || '01351365314');
    setNagadNum(settings.app_nagad || '01356032642');
    setRocketNum(settings.app_rocket || '018103462879');
  }, [settings]);

  const handleSaveFees = async () => {
    await saveSetting('app_loan_fee_percent', loanFeePercent || '5');
    await saveSetting('app_verify_fee_percent', verifyFeePercent || '5');
    await saveSetting('app_interest_rate', interestRate || '3');
    openAlert('সফল!', 'লোন ফি (%), ক্যাশ আউট ফি (%) এবং সুদের হার সফলভাবে সেভ হয়েছে!', 'success');
  };

  const handleSaveGateways = async () => {
    await saveSetting('app_bkash', bkashNum.trim());
    await saveSetting('app_nagad', nagadNum.trim());
    await saveSetting('app_rocket', rocketNum.trim());
    openAlert('সফল!', 'পেমেন্ট নম্বরসমূহ সফলভাবে সেভ হয়েছে!', 'success');
  };

  const handleLogoUpload = async (e, settingKey) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadToImgBB(file);
    if (url) {
      await saveSetting(settingKey, url);
      openAlert('সফল!', 'পেমেন্ট লোগো সফলভাবে আপলোড হয়েছে!', 'success');
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="border-b border-slate-700 pb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white">ফি, সুদের হার ও পেমেন্ট গেটওয়ে সেটিং</h2>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full">
        <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 space-y-4 w-full">
          <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
            <i className="bx bx-dollar-circle text-primary-500" /> ফি ও সুদের হার সেটিং
          </h3>
          <div>
            <label className="block text-xs text-slate-400 mb-1">লোন আবেদন জামানত ফি (%)</label>
            <input
              type="number"
              step="0.1"
              value={loanFeePercent}
              onChange={(e) => setLoanFeePercent(e.target.value)}
              placeholder="5"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-500"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">ক্যাশ আউট সঞ্চয় জমা ফি (%)</label>
            <input
              type="number"
              step="0.1"
              value={verifyFeePercent}
              onChange={(e) => setVerifyFeePercent(e.target.value)}
              placeholder="5"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-500"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">লোনের সুদের হার (%)</label>
            <input
              type="number"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              placeholder="3"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-500"
            />
          </div>
          <button
            type="button"
            onClick={handleSaveFees}
            className="w-full bg-primary-700 hover:bg-primary-600 text-white font-bold py-3 rounded-xl transition-colors"
          >
            ফি ও সুদের হার সেভ করুন
          </button>
        </div>

        <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 space-y-4 w-full">
          <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
            <i className="bx bx-wallet text-orange-400" /> বিকাশ, নগদ ও রকেট সেটিং
          </h3>

          <div className="space-y-2 p-3 rounded-xl bg-slate-900/60 border border-pink-500/20">
            <label className="block text-xs font-bold text-pink-400">bKash (বিকাশ) সেটিং</label>
            <input
              type="tel"
              value={bkashNum}
              onChange={(e) => setBkashNum(e.target.value)}
              placeholder="বিকাশ নম্বর (013XXXXXXXX)"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-pink-500 mb-2"
            />
            <div className="flex items-center gap-3">
              <img
                src={settings.app_bkash_logo || svgPlaceholder('bKash', '#e2136e')}
                alt="bKash"
                className="w-10 h-10 rounded-full border border-slate-700 bg-slate-800 object-cover flex-shrink-0"
              />
              <div className="flex-1 overflow-hidden">
                <label className="block text-[10px] text-slate-400 mb-1">লোগো আপলোড:</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleLogoUpload(e, 'app_bkash_logo')}
                  className="w-full text-[10px] text-slate-300 file:mr-2 file:py-1 file:px-2 file:rounded-lg file:border-0 file:font-semibold file:bg-pink-600 file:text-white cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2 p-3 rounded-xl bg-slate-900/60 border border-orange-500/20">
            <label className="block text-xs font-bold text-orange-400">Nagad (নগদ) সেটিং</label>
            <input
              type="tel"
              value={nagadNum}
              onChange={(e) => setNagadNum(e.target.value)}
              placeholder="নগদ নম্বর (013XXXXXXXX)"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-orange-500 mb-2"
            />
            <div className="flex items-center gap-3">
              <img
                src={settings.app_nagad_logo || svgPlaceholder('Nagad', '#ed1c24')}
                alt="Nagad"
                className="w-10 h-10 rounded-full border border-slate-700 bg-slate-800 object-cover flex-shrink-0"
              />
              <div className="flex-1 overflow-hidden">
                <label className="block text-[10px] text-slate-400 mb-1">লোগো আপলোড:</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleLogoUpload(e, 'app_nagad_logo')}
                  className="w-full text-[10px] text-slate-300 file:mr-2 file:py-1 file:px-2 file:rounded-lg file:border-0 file:font-semibold file:bg-orange-600 file:text-white cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2 p-3 rounded-xl bg-slate-900/60 border border-purple-500/20">
            <label className="block text-xs font-bold text-purple-400">Rocket (রকেট) সেটিং</label>
            <input
              type="tel"
              value={rocketNum}
              onChange={(e) => setRocketNum(e.target.value)}
              placeholder="রকেট নম্বর (018XXXXXXXX)"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-purple-500 mb-2"
            />
            <div className="flex items-center gap-3">
              <img
                src={settings.app_rocket_logo || svgPlaceholder('Rocket', '#8c159e')}
                alt="Rocket"
                className="w-10 h-10 rounded-full border border-slate-700 bg-slate-800 object-cover flex-shrink-0"
              />
              <div className="flex-1 overflow-hidden">
                <label className="block text-[10px] text-slate-400 mb-1">লোগো আপলোড:</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleLogoUpload(e, 'app_rocket_logo')}
                  className="w-full text-[10px] text-slate-300 file:mr-2 file:py-1 file:px-2 file:rounded-lg file:border-0 file:font-semibold file:bg-purple-600 file:text-white cursor-pointer"
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSaveGateways}
            className="w-full bg-primary-700 hover:bg-primary-600 text-white font-bold py-3 rounded-xl transition-colors"
          >
            পেমেন্ট নম্বর সেভ করুন
          </button>
        </div>
      </div>
    </div>
  );
}
