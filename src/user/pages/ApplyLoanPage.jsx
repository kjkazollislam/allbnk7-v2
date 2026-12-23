import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function ApplyLoanPage() {
  const { settings, navigate, updateCurrentLoan, showPopup } = useApp();
  const [amount, setAmount] = useState('');
  const [duration, setDuration] = useState('');
  const [reason, setReason] = useState('');

  const handleApply = (e) => {
    e.preventDefault();
    const numAmount = parseInt(amount, 10);
    const numDuration = parseInt(duration, 10);

    if (!numAmount || !numDuration || !reason) {
      showPopup('ত্রুটি', 'অনুগ্রহ করে লোন এমাউন্ট, মেয়াদ এবং কারণ সিলেক্ট করুন।', 'error');
      return;
    }

    const loanFeePercent = parseFloat(settings.app_loan_fee_percent || '5');
    const calculatedFee = Math.ceil(numAmount * (loanFeePercent / 100));

    updateCurrentLoan({
      amount: numAmount,
      duration: numDuration,
      reason,
      calculatedFee,
      nidFront: '',
      nidBack: '',
    });

    navigate('nid-verify-page');
  };

  return (
    <div className="flex flex-col min-h-screen bg-body animate-fadeIn">
      <div className="w-full bg-primary-800 text-white px-4 py-4 flex items-center justify-between shadow-md z-50 shrink-0 sticky top-0">
        <button type="button" onClick={() => navigate('home-page')} className="hover:-translate-y-1 transition-transform">
          <i className="bx bx-arrow-back text-2xl" />
        </button>
        <span className="font-bold text-base tracking-wide">লোন এপ্লিকেশন</span>
        <button type="button" onClick={() => navigate('profile-page')} className="hover:-translate-y-1 transition-transform">
          <i className="bx bx-user text-2xl" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 hide-scrollbar flex justify-center">
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6 border-t-4 border-primary-700 h-fit hover:shadow-2xl transition-all duration-300">
          <h2 className="text-center text-xl font-bold text-gray-800 mb-6 flex justify-center items-center gap-2">
            <i className="bx bx-edit text-primary-700" /> লোন ফর্ম
          </h2>

          <form onSubmit={handleApply} className="space-y-5 text-left">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">লোনের পরিমাণ (সর্বোচ্চ ৫ লক্ষ):</label>
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-700 bg-gray-50">
                <span className="pl-4 text-primary-700"><i className="bx bx-money text-xl" /></span>
                <select
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-3 py-3 outline-none text-sm bg-transparent font-medium text-gray-700"
                  required
                >
                  <option value="" disabled>নির্বাচন করুন</option>
                  <option value="5000">৫,০০০ টাকা</option>
                  <option value="10000">১০,০০০ টাকা</option>
                  <option value="15000">১৫,০০০ টাকা</option>
                  <option value="20000">২০,০০০ টাকা</option>
                  <option value="25000">২৫,০০০ টাকা</option>
                  <option value="30000">৩০,০০০ টাকা</option>
                  <option value="40000">৪০,০০০ টাকা</option>
                  <option value="50000">৫০,০০০ টাকা</option>
                  <option value="70000">৭০,০০০ টাকা</option>
                  <option value="80000">৮০,০০০ টাকা</option>
                  <option value="100000">১,০০,০০০ টাকা (১ লক্ষ)</option>
                  <option value="150000">১,৫০,০০০ টাকা (দেড় লক্ষ)</option>
                  <option value="200000">২,০০,০০০ টাকা (২ লক্ষ)</option>
                  <option value="250000">২,৫০,০০০ টাকা (আড়াই লক্ষ)</option>
                  <option value="300000">৩,০০,০০০ টাকা (তিন লক্ষ)</option>
                  <option value="400000">৪,০০,০০০ টাকা (চার লক্ষ)</option>
                  <option value="500000">৫,০০,০০০ টাকা (পাঁচ লক্ষ)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">মেয়াদ (মাস):</label>
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-700 bg-gray-50">
                <span className="pl-4 text-primary-700"><i className="bx bx-time-five text-xl" /></span>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-3 py-3 outline-none text-sm bg-transparent font-medium text-gray-700"
                  required
                >
                  <option value="" disabled>নির্বাচন করুন</option>
                  <option value="3">৩ মাস</option>
                  <option value="6">৬ মাস</option>
                  <option value="9">৯ মাস</option>
                  <option value="12">১২ মাস</option>
                  <option value="18">১৮ মাস</option>
                  <option value="24">২৪ মাস (২ বছর)</option>
                  <option value="36">৩৬ মাস (৩ বছর)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-700 mb-1 font-bold">ঋণ গ্রহণের কারণ (Loan Reason)</label>
              <div className="flex items-center border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-white/90 shadow-sm">
                <span className="pl-3.5 text-primary-600"><i className="bx bx-list-ul text-xl" /></span>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  required
                  className="w-full px-3 py-3.5 outline-none text-gray-800 text-sm bg-transparent font-medium"
                >
                  <option value="" disabled>লোন নেওয়ার কারণ নির্বাচন করুন</option>
                  <option value="SME Business">১. ক্ষুদ্র ও মাঝারি ব্যবসা পরিচালনা (SME Business)</option>
                  <option value="Agriculture & Farming">২. কৃষি কাজ, খামার ও পোল্ট্রি ব্যবসা (Agriculture & Farming)</option>
                  <option value="Medical Emergency">৩. জরুরি চিকিৎসা ও হাসপাতাল খরচ (Medical Emergency)</option>
                  <option value="Abroad & Visa Processing">৪. প্রবাস গমন ও ভিসা প্রসেসিং (Abroad & Visa Processing)</option>
                  <option value="Home Construction & Repair">৫. বাড়ি নির্মাণ, ফ্ল্যাট বা ঘর মেরামত (Home Construction & Repair)</option>
                  <option value="Higher Education">৬. সন্তানদের উচ্চশিক্ষা ও ভর্তি ফি (Higher Education)</option>
                  <option value="Vehicle Purchase">৭. মোটরসাইকেল, গাড়ি বা বাণিজ্যিক যানবাহন ক্রয় (Vehicle Purchase)</option>
                  <option value="Debt Consolidation">৮. পূর্বের বকেয়া ঋণ বা মহাজনি দেনা পরিশোধ (Debt Consolidation)</option>
                  <option value="Marriage & Family Event">৯. বিবাহ বা পারিবারিক অনুষ্ঠানের খরচ (Marriage & Family Event)</option>
                  <option value="Freelancing & Personal Need">১০. ফ্রিল্যান্সিং সরঞ্জাম (ল্যাপটপ/পিসি) ও ব্যক্তিগত জরুরি প্রয়োজন (Freelancing & Personal Need)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary-800 to-primary-600 text-white py-3.5 rounded-xl flex justify-center items-center gap-2 shadow-lg font-bold mt-6 active:scale-95 transition-transform"
            >
              <i className="bx bx-check-circle text-xl" /> আবেদন করুন
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
