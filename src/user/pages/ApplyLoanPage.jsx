import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import CustomSelectModal from '../components/CustomSelectModal';

const AMOUNT_OPTIONS = [
  { value: '5000', label: '৫,০০০ টাকা' },
  { value: '10000', label: '১০,০০০ টাকা' },
  { value: '15000', label: '১৫,০০০ টাকা' },
  { value: '20000', label: '২০,০০০ টাকা' },
  { value: '25000', label: '২৫,০০০ টাকা' },
  { value: '30000', label: '৩০,০০০ টাকা' },
  { value: '40000', label: '৪০,০০০ টাকা' },
  { value: '50000', label: '৫০,০০০ টাকা' },
  { value: '70000', label: '৭০,০০০ টাকা' },
  { value: '80000', label: '৮০,০০০ টাকা' },
  { value: '100000', label: '১,০০,০০০ টাকা (১ লক্ষ)' },
  { value: '150000', label: '১,৫০,০০০ টাকা (দেড় লক্ষ)' },
  { value: '200000', label: '২,০০,০০০ টাকা (২ লক্ষ)' },
  { value: '250000', label: '২,৫০,০০০ টাকা (আড়াই লক্ষ)' },
  { value: '300000', label: '৩,০০,০০০ টাকা (তিন লক্ষ)' },
  { value: '400000', label: '৪,০০,০০০ টাকা (চার লক্ষ)' },
  { value: '500000', label: '৫,০০,০০০ টাকা (পাঁচ লক্ষ)' },
];

const DURATION_OPTIONS = [
  { value: '3', label: '৩ মাস' },
  { value: '6', label: '৬ মাস' },
  { value: '9', label: '৯ মাস' },
  { value: '12', label: '১২ মাস' },
  { value: '18', label: '১৮ মাস' },
  { value: '24', label: '২৪ মাস (২ বছর)' },
  { value: '36', label: '৩৬ মাস (৩ বছর)' },
];

const REASON_OPTIONS = [
  { value: 'ক্ষুদ্র ও মাঝারি ব্যবসা পরিচালনা', label: '১. ক্ষুদ্র ও মাঝারি ব্যবসা পরিচালনা' },
  { value: 'কৃষি কাজ, খামার ও পোল্ট্রি ব্যবসা', label: '২. কৃষি কাজ, খামার ও পোল্ট্রি ব্যবসা' },
  { value: 'জরুরি চিকিৎসা ও হাসপাতাল খরচ', label: '৩. জরুরি চিকিৎসা ও হাসপাতাল খরচ' },
  { value: 'প্রবাস গমন ও ভিসা প্রসেসিং', label: '৪. প্রবাস গমন ও ভিসা প্রসেসিং' },
  { value: 'বাড়ি নির্মাণ, ফ্ল্যাট বা ঘর মেরামত', label: '৫. বাড়ি নির্মাণ, ফ্ল্যাট বা ঘর মেরামত' },
  { value: 'সন্তানদের উচ্চশিক্ষা ও ভর্তি ফি', label: '৬. সন্তানদের উচ্চশিক্ষা ও ভর্তি ফি' },
  { value: 'মোটরসাইকেল, গাড়ি বা বাণিজ্যিক যানবাহন ক্রয়', label: '৭. মোটরসাইকেল, গাড়ি বা বাণিজ্যিক যানবাহন ক্রয়' },
  { value: 'পূর্বের বকেয়া ঋণ বা মহাজনি দেনা পরিশোধ', label: '৮. পূর্বের বকেয়া ঋণ বা মহাজনি দেনা পরিশোধ' },
  { value: 'বিবাহ বা পারিবারিক অনুষ্ঠানের খরচ', label: '৯. বিবাহ বা পারিবারিক অনুষ্ঠানের খরচ' },
  { value: 'ফ্রিল্যান্সিং সরঞ্জাম ও ব্যক্তিগত জরুরি প্রয়োজন', label: '১০. ফ্রিল্যান্সিং সরঞ্জাম ও ব্যক্তিগত জরুরি প্রয়োজন' },
];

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
      <div
        className="w-full bg-primary-800 text-white px-4 pb-4 flex items-center justify-between shadow-md z-50 shrink-0 sticky top-0"
        style={{ paddingTop: 'calc(1rem + env(safe-area-inset-top, 0px))' }}
      >
        <button type="button" onClick={() => navigate('home-page')} className="hover:-translate-y-1 transition-transform">
          <i className="bx bx-arrow-back text-2xl" />
        </button>
        <span className="font-bold text-base tracking-wide">লোন এপ্লিকেশন</span>
        <button type="button" onClick={() => navigate('profile-page')} className="hover:-translate-y-1 transition-transform">
          <i className="bx bx-user text-2xl" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto ios-scroll px-4 pt-6 pb-28 flex justify-center">
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6 border-t-4 border-primary-700 h-fit">
          <h2 className="text-center text-xl font-bold text-gray-800 mb-6 flex justify-center items-center gap-2">
            <i className="bx bx-edit text-primary-700" /> লোন ফর্ম
          </h2>

          <form onSubmit={handleApply} className="space-y-5 text-left">
            <CustomSelectModal
              label="লোনের পরিমাণ (সর্বোচ্চ ৫ লক্ষ):"
              icon="bx-money"
              placeholder="নির্বাচন করুন"
              value={amount}
              options={AMOUNT_OPTIONS}
              onChange={setAmount}
            />

            <CustomSelectModal
              label="মেয়াদ (মাস):"
              icon="bx-time-five"
              placeholder="নির্বাচন করুন"
              value={duration}
              options={DURATION_OPTIONS}
              onChange={setDuration}
            />

            <CustomSelectModal
              label="ঋণ গ্রহণের কারণ:"
              icon="bx-list-ul"
              placeholder="লোন নেওয়ার কারণ নির্বাচন করুন"
              value={reason}
              options={REASON_OPTIONS}
              onChange={setReason}
            />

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
