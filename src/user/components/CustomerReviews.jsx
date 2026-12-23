import React from 'react';

function MaleAvatar({ bg = '#d1fae5', shirt = '#047857', hair = '#1f2937' }) {
  return (
    <svg viewBox="0 0 80 80" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="80" height="80" rx="40" fill={bg} />
      <path d="M16 80c2-15 11-22 24-22s22 7 24 22" fill={shirt} />
      <rect x="34" y="47" width="12" height="14" rx="5" fill="#f1c27d" />
      <ellipse cx="40" cy="36" rx="15" ry="17" fill="#f6cfa0" />
      <path d="M24 33c0-11 7-19 16-19s16 8 16 19c-3-6-9-9-16-9s-13 3-16 9z" fill={hair} />
      <circle cx="25" cy="37" r="3" fill="#f1c27d" />
      <circle cx="55" cy="37" r="3" fill="#f1c27d" />
      <circle cx="34.5" cy="36" r="2" fill="#1f2937" />
      <circle cx="45.5" cy="36" r="2" fill="#1f2937" />
      <path d="M31 31.5c2-1.5 5-1.5 7 0" stroke={hair} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M42 31.5c2-1.5 5-1.5 7 0" stroke={hair} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M34 44c3.5 3.5 8.5 3.5 12 0" stroke="#92400e" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M32 58l8 9 8-9" fill="#ffffff" />
    </svg>
  );
}

function FemaleAvatar({ bg = '#fce7f3', scarf = '#059669', shirt = '#065f46' }) {
  return (
    <svg viewBox="0 0 80 80" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="80" height="80" rx="40" fill={bg} />
      <path d="M15 80c3-16 12-23 25-23s22 7 25 23" fill={shirt} />
      <path d="M20 40c0-14 9-25 20-25s20 11 20 25v22c-6 5-13 8-20 8s-14-3-20-8V40z" fill={scarf} />
      <ellipse cx="40" cy="38" rx="13.5" ry="15.5" fill="#f7d5ab" />
      <path d="M26 37c2-9 8-14 14-14s12 5 14 14c-3-4-8-6-14-6s-11 2-14 6z" fill={scarf} />
      <circle cx="34.5" cy="38" r="2" fill="#1f2937" />
      <circle cx="45.5" cy="38" r="2" fill="#1f2937" />
      <circle cx="30" cy="43" r="2.6" fill="#fda4af" opacity="0.55" />
      <circle cx="50" cy="43" r="2.6" fill="#fda4af" opacity="0.55" />
      <path d="M35 45.5c3 3 7 3 10 0" stroke="#9d174d" strokeWidth="2.1" strokeLinecap="round" fill="none" />
    </svg>
  );
}

const REVIEWS_DATA = [
  {
    id: 1,
    name: 'মোঃ রফিকুল ইসলাম',
    location: 'ঢাকা',
    gender: 'male',
    bg: '#d1fae5',
    accent: '#047857',
    stars: 5,
    time: '২ দিন আগে',
    text: 'ব্যবসার জরুরি প্রয়োজনে ৫০,০০০ টাকা লোন নিয়েছিলাম। কোনো ঝামেলা ছাড়াই দ্রুত অনুমোদন পেয়েছি। সেবাটি সত্যিই অসাধারণ!',
  },
  {
    id: 2,
    name: 'তানিয়া আক্তার',
    location: 'সিলেট',
    gender: 'female',
    bg: '#fce7f3',
    accent: '#059669',
    stars: 5,
    time: '৩ দিন আগে',
    text: 'অন্যান্য জায়গায় অনেক কাগজপত্র লাগে, কিন্তু এখানে মোবাইল থেকেই সহজে আবেদন করে টাকা পেয়েছি। খুব ভালো সার্ভিস!',
  },
  {
    id: 3,
    name: 'মেহেদী হাসান',
    location: 'রাজশাহী',
    gender: 'male',
    bg: '#dbeafe',
    accent: '#1d4ed8',
    stars: 5,
    time: '৫ দিন আগে',
    text: 'কাস্টমার সাপোর্ট টিম খুবই আন্তরিক। বিকাশে দ্রুত পেমেন্ট ও পরিশোধের সিস্টেমটা আমার কাছে সবচেয়ে সহজ লেগেছে।',
  },
  {
    id: 4,
    name: 'নাসরিন সুলতানা',
    location: 'চট্টগ্রাম',
    gender: 'female',
    bg: '#fef3c7',
    accent: '#047857',
    stars: 5,
    time: '১ সপ্তাহ আগে',
    text: 'বাড়ির জরুরি কাজের জন্য লোন নিয়েছিলাম। কিস্তির হিসাব একদম স্বচ্ছ এবং কোনো বাড়তি ঝামেলা ছিল না। ধন্যবাদ!',
  },
  {
    id: 5,
    name: 'কামরুল ইসলাম',
    location: 'খুলনা',
    gender: 'male',
    bg: '#ede9fe',
    accent: '#065f46',
    stars: 5,
    time: '১ সপ্তাহ আগে',
    text: 'কৃষি খামারের জন্য ৩০,০০০ টাকা নিয়েছিলাম। মাত্র কয়েক মিনিটেই আবেদন কনফার্ম হয়ে গেছে। সবার জন্য নির্ভরযোগ্য প্ল্যাটফর্ম।',
  },
  {
    id: 6,
    name: 'ফারজানা ইয়াসমিন',
    location: 'বগুড়া',
    gender: 'female',
    bg: '#dcfce7',
    accent: '#be185d',
    stars: 4,
    time: '২ সপ্তাহ আগে',
    text: 'সন্তানের শিক্ষার খরচের জন্য জরুরি সহায়তা পেয়েছি। ওয়েবসাইটের ডিজাইন খুব সুন্দর ও মোবাইলে ব্যবহার করা সহজ।',
  },
];

export default function CustomerReviews({ variant = 'slider' }) {
  const renderCard = (review, isSlider) => (
    <div
      key={review.id}
      className={`bg-white rounded-2xl p-4 border-2 border-primary-100 shadow-sm text-left flex flex-col justify-between relative ${
        isSlider ? 'w-[270px] shrink-0 snap-start' : 'w-full h-full hover:shadow-md transition-shadow'
      }`}
    >
      <i className="bx bxs-quote-right absolute top-3 right-3 text-3xl text-primary-100 pointer-events-none" />

      <div>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary-500 shadow-sm shrink-0 bg-white">
            {review.gender === 'female' ? (
              <FemaleAvatar bg={review.bg} scarf={review.accent} />
            ) : (
              <MaleAvatar bg={review.bg} shirt={review.accent} />
            )}
          </div>
          <div className="min-w-0">
            <h4 className="font-extrabold text-gray-900 text-xs sm:text-sm truncate flex items-center gap-1">
              {review.name}
              <i className="bx bxs-badge-check text-primary-600 text-sm shrink-0" />
            </h4>
            <p className="text-[11px] text-gray-500 flex items-center gap-1.5">
              <span>{review.location}</span>
              <span>•</span>
              <span className="text-emerald-600 font-bold">ভেরিফাইড গ্রাহক</span>
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mb-2">
          <div className="flex text-amber-400 text-sm">
            {Array.from({ length: 5 }, (_, i) => (
              <i key={i} className={`bx ${i < review.stars ? 'bxs-star' : 'bx-star text-gray-300'}`} />
            ))}
          </div>
          <span className="text-[10px] text-gray-400">{review.time}</span>
        </div>

        <p className="text-xs text-gray-600 leading-relaxed">"{review.text}"</p>
      </div>
    </div>
  );

  if (variant === 'grid') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {REVIEWS_DATA.map((review) => renderCard(review, false))}
      </div>
    );
  }

  return (
    <div className="mt-7 mb-2">
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="text-base sm:text-lg font-extrabold text-gray-800 border-b-2 border-primary-600 pb-0.5 flex items-center gap-1.5">
          <i className="bx bxs-message-rounded-check text-primary-700" /> গ্রাহকদের মতামত
        </h3>
        <span className="text-[11px] font-bold text-primary-700 bg-primary-50 px-2.5 py-0.5 rounded-full border border-primary-200">
          ৪.৯ ★ রিভিউ
        </span>
      </div>

      <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 hide-scrollbar ios-scroll">
        {REVIEWS_DATA.map((review) => renderCard(review, true))}
      </div>
    </div>
  );
}
