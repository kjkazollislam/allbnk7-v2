import React from 'react';
import { useApp } from '../context/AppContext';
import { DEFAULT_SUPPORT_EMAIL, svgPlaceholder } from '../../shared/helpers';

export default function AboutPage() {
  const { settings, brandName, navigate } = useApp();

  const tinCert = settings.app_tin_cert || svgPlaceholder('TIN Certificate', '#047857');
  const govCert = settings.app_gov_cert || svgPlaceholder('Government License', '#065f46');
  const cert3 = settings.app_cert_3 || svgPlaceholder('Shariah Approval', '#059669');

  return (
    <div className="flex flex-col bg-body min-h-screen pb-20 animate-fadeIn">
      <div className="w-full bg-primary-700 text-white px-4 py-4 flex items-center justify-between sticky top-0 shadow-md z-50">
        <button type="button" onClick={() => navigate('home-page')} className="hover:-translate-y-1 transition-transform">
          <i className="bx bx-arrow-back text-2xl" />
        </button>
        <span className="font-bold text-base tracking-wide">আমাদের সম্পর্কে</span>
        <button type="button" onClick={() => navigate('profile-page')} className="hover:-translate-y-1 transition-transform">
          <i className="bx bx-user text-2xl" />
        </button>
      </div>

      <div className="max-w-md mx-auto pt-6 pb-10 px-4 space-y-5 w-full text-left">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-sm text-gray-700 leading-relaxed">
          <div className="flex items-center gap-3 mb-4 border-b pb-3">
            <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center">
              <i className="bx bx-buildings text-primary-700 text-2xl" />
            </div>
            <h2 className="text-xl font-bold text-primary-800">{brandName}</h2>
          </div>

          {settings.app_about ? (
            <div className="space-y-3 whitespace-pre-line">{settings.app_about}</div>
          ) : (
            <div className="space-y-3">
              <p>
                <strong>{brandName}</strong> একটি সম্পূর্ণ স্বাধীন এবং প্রাইভেট লোন সেবাদানকারী প্রতিষ্ঠান। বাংলাদেশের কোনো সরকারি বা বেসরকারি ব্যাংকের সাথে আমাদের কোনো প্রকার ব্যবসায়িক বা দাপ্তরিক সম্পর্ক নেই।
              </p>
              <p>
                <strong>প্রাইভেসি পলিসি:</strong> ব্যবহারকারীদের প্রদানকৃত এনআইডি (NID) এবং ব্যক্তিগত তথ্য সম্পূর্ণ এনক্রিপ্টেড অবস্থায় সুরক্ষিত রাখা হয় এবং কোনো তৃতীয় পক্ষের সাথে শেয়ার করা হয় না।
              </p>
              <p>
                <strong>যোগাযোগের ঠিকানা:</strong>
                <br />
                ইমেইল: {DEFAULT_SUPPORT_EMAIL}
                <br />
                অফিস: গুলশান ১, ঢাকা, বাংলাদেশ
              </p>
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 text-sm mb-4 border-b pb-2 flex items-center gap-2">
            <i className="bx bx-certification text-primary-700 text-xl" /> সরকারি অনুমোদন ও সার্টিফিকেটসমূহ
          </h3>
          <div className="space-y-4">
            <div className="border border-gray-100 rounded-xl p-3 bg-gray-50/80">
              <p className="text-xs font-bold text-gray-700 mb-2 flex items-center gap-1.5">
                <i className="bx bx-badge-check text-primary-700 text-base" /> ই-টিন (TIN) সার্টিফিকেট
              </p>
              <img src={tinCert} className="w-full rounded-xl object-cover border border-gray-200 shadow-sm max-h-52" alt="TIN Certificate" />
            </div>

            <div className="border border-gray-100 rounded-xl p-3 bg-gray-50/80">
              <p className="text-xs font-bold text-gray-700 mb-2 flex items-center gap-1.5">
                <i className="bx bx-shield-quarter text-blue-600 text-base" /> সরকারি ট্রেড লাইসেন্স ও অনুমোদন
              </p>
              <img src={govCert} className="w-full rounded-xl object-cover border border-gray-200 shadow-sm max-h-52" alt="Government License" />
            </div>

            <div className="border border-gray-100 rounded-xl p-3 bg-gray-50/80">
              <p className="text-xs font-bold text-gray-700 mb-2 flex items-center gap-1.5">
                <i className="bx bx-check-shield text-amber-600 text-base" /> ইসলামিক শরীয়াহ অনুমোদন সনদ
              </p>
              <img src={cert3} className="w-full rounded-xl object-cover border border-gray-200 shadow-sm max-h-52" alt="Shariah Approval" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
