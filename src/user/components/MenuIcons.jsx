import React from 'react';

export default function MenuIcon({ id }) {
  switch (id) {
    // ১. লোন আবেদন — অফিশিয়াল ব্যাংক বন্ড/ডকুমেন্ট ও অনুমোদন সিল
    case 'apply':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M8 6.5C8 5.12 9.12 4 10.5 4H21.5L27 9.5V27.5C27 28.88 25.88 30 24.5 30H10.5C9.12 30 8 28.88 8 27.5V6.5Z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M21 4V10H27" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M12.5 14.5H20.5M12.5 19H18" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="25.5" cy="25.5" r="6.5" fill="#d97706" stroke="#ffffff" strokeWidth="1.8" />
          <path d="M22.8 25.6L24.7 27.5L28.5 23.7" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // ২. সঞ্চয় জমা — কর্পোরেট রিজার্ভ গ্রোথ চার্ট ও ৪.৫% গোল্ড সিল
    case 'savings':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect
            x="4.5"
            y="6"
            width="27"
            height="24"
            rx="4"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <path d="M9.5 24V19M15 24V15.5M20.5 24V13" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M9.5 15L15 11.5L20.5 9.5L25.5 7.5" stroke="#059669" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="26.5" cy="24.5" r="6" fill="#059669" stroke="#ffffff" strokeWidth="1.7" />
          <path d="M26.5 21.5V27.5M24 24.5H29" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    // ক্যাশ আউট — কর্পোরেট কার্ড ও টাকা উত্তোলনের তীর
    case 'cashout':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect
            x="4"
            y="10"
            width="24"
            height="18"
            rx="3.5"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <path d="M4 15.5H28" stroke="currentColor" strokeWidth="2.1" />
          <rect x="8" y="20.5" width="6.5" height="3" rx="1" fill="currentColor" />
          <circle cx="27" cy="11" r="6.5" fill="#059669" stroke="#ffffff" strokeWidth="1.8" />
          <path d="M25 13L29 9M29 9H25.8M29 9V12.2" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // ৩. জমা দিন — নিরাপদ ব্যাংক ভল্ট ও ডিপোজিট চিহ্ন
    case 'deposit':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect
            x="5"
            y="8"
            width="26"
            height="22"
            rx="4"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <rect x="9" y="12" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" strokeOpacity="0.6" />
          <circle cx="18" cy="19" r="4" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="2" />
          <path d="M18 3V11M18 11L15 8M18 11L21 8" stroke="#d97706" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // ৪. ইনবক্স — কর্পোরেট ডিসপ্যাচ এনভেলপ ও আনরেড সিল
    case 'inbox':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect
            x="4.5"
            y="8.5"
            width="27"
            height="19"
            rx="3.5"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <path
            d="M5.5 10L18 19.5L30.5 10"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="28.5" cy="9.5" r="4.5" fill="#dc2626" stroke="#ffffff" strokeWidth="1.6" />
        </svg>
      );

    // ৫. আমার লোন — কর্পোরেট লেজার/হিসাব খাতা ও আর্থিক ব্যাজ
    case 'myloans':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect
            x="6.5"
            y="4.5"
            width="23"
            height="27"
            rx="3.5"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <path d="M11.5 11.5H24.5M11.5 16.5H24.5M11.5 21.5H18.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="24" cy="24.5" r="5.5" fill="#059669" stroke="#ffffff" strokeWidth="1.7" />
          <path d="M24 21.8V27.2M22.2 23.2H25.5" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    // ৬. হালনাগাদ — সিকিউরিটি শিল্ড ও প্রফেশনাল সিঙ্ক
    case 'update':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M18 4L29 8.5V17.5C29 24.4 24.3 29.8 18 32C11.7 29.8 7 24.4 7 17.5V8.5L18 4Z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M13.5 17A4.8 4.8 0 0 1 21.8 13.8M22.5 19A4.8 4.8 0 0 1 14.2 22.2"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path d="M22.2 11.2V14.2H19.2M13.8 24.8V21.8H16.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // ৭. যোগাযোগ — কর্পোরেট কাস্টমার কেয়ার হেডসেট
    case 'support':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M7.5 18.5V16.5C7.5 10.7 12.2 6 18 6C23.8 6 28.5 10.7 28.5 16.5V18.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <rect
            x="5.5"
            y="16.5"
            width="5"
            height="9"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="25.5"
            y="16.5"
            width="5"
            height="9"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M28 25.5C28 28.2 25.5 30 21.5 30H19"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <rect x="15.5" y="28.3" width="4.5" height="3.4" rx="1.7" fill="#d97706" />
        </svg>
      );

    // ৮. সম্পর্কে — সরকারি/কর্পোরেট ব্যাংক ভবন (স্তম্ভযুক্ত)
    case 'about':
    default:
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M5 13L18 5.5L31 13H5Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="10" r="1.5" fill="#d97706" />
          <path d="M9.5 16V26M15.2 16V26M20.8 16V26M26.5 16V26" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M5.5 29.5H30.5M7 26.5H29" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
}
