import React, { useEffect, useRef, useState } from 'react';

function FallbackAvatar({ gender, bg = '#d1fae5', accent = '#047857' }) {
  if (gender === 'female') {
    return (
      <svg viewBox="0 0 80 80" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="80" height="80" rx="40" fill={bg} />
        <path d="M15 80c3-16 12-23 25-23s22 7 25 23" fill="#065f46" />
        <path d="M20 40c0-14 9-25 20-25s20 11 20 25v22c-6 5-13 8-20 8s-14-3-20-8V40z" fill={accent} />
        <ellipse cx="40" cy="38" rx="13.5" ry="15.5" fill="#f7d5ab" />
        <circle cx="34.5" cy="38" r="2" fill="#1f2937" />
        <circle cx="45.5" cy="38" r="2" fill="#1f2937" />
        <path d="M35 45.5c3 3 7 3 10 0" stroke="#9d174d" strokeWidth="2.1" strokeLinecap="round" fill="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="80" height="80" rx="40" fill={bg} />
      <path d="M16 80c2-15 11-22 24-22s22 7 24 22" fill={accent} />
      <rect x="34" y="47" width="12" height="14" rx="5" fill="#f1c27d" />
      <ellipse cx="40" cy="36" rx="15" ry="17" fill="#f6cfa0" />
      <path d="M24 33c0-11 7-19 16-19s16 8 16 19c-3-6-9-9-16-9s-13 3-16 9z" fill="#1f2937" />
      <circle cx="34.5" cy="36" r="2" fill="#1f2937" />
      <circle cx="45.5" cy="36" r="2" fill="#1f2937" />
      <path d="M34 44c3.5 3.5 8.5 3.5 12 0" stroke="#92400e" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

const FEMALE_REVIEWS = [
  {
    id: 'f1',
    name: 'তানিয়া আক্তার',
    location: 'সিলেট',
    gender: 'female',
    photo: 'https://i.ibb.co.com/xS4xvhWY/celebration-deity-navratri-23-2151220073.avif',
    stars: 5,
    time: '১ দিন আগে',
    text: 'অন্যান্য জায়গায় অনেক কাগজপত্র লাগে, কিন্তু এখানে মোবাইল থেকেই সহজে আবেদন করে টাকা পেয়েছি। খুব ভালো সার্ভিস!',
  },
  {
    id: 'f2',
    name: 'নাসরিন সুলতানা',
    location: 'চট্টগ্রাম',
    gender: 'female',
    photo: 'https://i.ibb.co.com/TDrsttzY/4f8c8c79f4ab469af7c71642eb226c64.jpg',
    stars: 5,
    time: '২ দিন আগে',
    text: 'বাড়ির জরুরি কাজের জন্য লোন নিয়েছিলাম। কিস্তির হিসাব একদম স্বচ্ছ এবং কোনো বাড়তি ঝামেলা ছিল না। ধন্যবাদ!',
  },
  {
    id: 'f3',
    name: 'ফারজানা ইয়াসমিন',
    location: 'বগুড়া',
    gender: 'female',
    photo: 'https://i.ibb.co.com/CpQqvjhY/happy-smiling-student-girl-with-at-outdoor-shoot-photo.jpg',
    stars: 5,
    time: '৩ দিন আগে',
    text: 'সন্তানের শিক্ষার খরচের জন্য জরুরি সহায়তা পেয়েছি। ওয়েবসাইটের ডিজাইন খুব সুন্দর ও মোবাইলে ব্যবহার করা সহজ।',
  },
  {
    id: 'f4',
    name: 'সুমাইয়া রহমান',
    location: 'ঢাকা',
    gender: 'female',
    photo: 'https://i.ibb.co.com/Sp1hhzJ/images-5.jpg',
    stars: 5,
    time: '৪ দিন আগে',
    text: 'অনলাইন বুটিক ব্যবসার জন্য ৩০,০০০ টাকা নিয়েছিলাম। কয়েক মিনিটের মধ্যেই অনুমোদন পেয়ে খুব উপকৃত হয়েছি।',
  },
  {
    id: 'f5',
    name: 'মাহমুদা খাতুন',
    location: 'রাজশাহী',
    gender: 'female',
    photo: 'https://i.ibb.co.com/Kz8kCXCn/portrait-bengali-young-woman-nature-1611476-392.avif',
    stars: 5,
    time: '৫ দিন আগে',
    text: 'চিকিৎসার জরুরি প্রয়োজনে দ্রুত লোন পাওয়ায় অনেক বড় দুশ্চিন্তা কমেছে। সাপোর্ট টিমের ব্যবহার সত্যিই প্রশংসনীয়।',
  },
  {
    id: 'f6',
    name: 'জান্নাতুল ফেরদৌস',
    location: 'কুমিল্লা',
    gender: 'female',
    photo: 'https://i.ibb.co.com/v4SPr0DW/images-4.jpg',
    stars: 4,
    time: '৬ দিন আগে',
    text: 'ঘরে বসেই বিকাশের মাধ্যমে টাকা উত্তোলন ও কিস্তি পরিশোধের সুবিধাটা আমার কাছে সবচেয়ে ভালো লেগেছে।',
  },
  {
    id: 'f7',
    name: 'সাদিয়া আফরিন',
    location: 'খুলনা',
    gender: 'female',
    photo: 'https://i.ibb.co.com/ymJnpTt2/images-3.jpg',
    stars: 5,
    time: '১ সপ্তাহ আগে',
    text: 'একদম নির্ভরযোগ্য একটি প্ল্যাটফর্ম। সবকিছু পরিষ্কারভাবে বোঝা যায় এবং কোনো লুকানো চার্জ নেই।',
  },
  {
    id: 'f8',
    name: 'শারমিন আক্তার',
    location: 'রংপুর',
    gender: 'female',
    photo: 'https://i.ibb.co.com/HpFsSHfH/images-2.jpg',
    stars: 5,
    time: '১ সপ্তাহ আগে',
    text: 'পারিবারিক প্রয়োজনে ২০,০০০ টাকা লোন নিয়েছি। খুবই কম সময়ে ভেরিফিকেশন সম্পন্ন হয়ে গেছে।',
  },
  {
    id: 'f9',
    name: 'তাহমিনা বেগম',
    location: 'ময়মনসিংহ',
    gender: 'female',
    photo: 'https://i.ibb.co.com/dsBk4k8S/images-1.jpg',
    stars: 5,
    time: '১০ দিন আগে',
    text: 'হোয়াটসঅ্যাপ সাপোর্টে মেসেজ দেওয়ার সাথে সাথেই সমাধান পেয়েছি। এমন সেবা আগে কখনো পাইনি।',
  },
  {
    id: 'f10',
    name: 'আফরিন জাহান',
    location: 'বরিশাল',
    gender: 'female',
    photo: 'https://i.ibb.co.com/39DSkTj1/images.jpg',
    stars: 5,
    time: '২ সপ্তাহ আগে',
    text: 'নিজের ছোট ব্যবসার জন্য সহজ কিস্তিতে লোন নিতে পেরেছি। সবাইকে নিশ্চিন্তে ব্যবহার করার পরামর্শ দেব।',
  },
];

const MALE_REVIEWS = [
  {
    id: 'm1',
    name: 'মোঃ রফিকুল ইসলাম',
    location: 'ঢাকা',
    gender: 'male',
    photo: 'https://i.ibb.co.com/ccvVdzYq/download-8.jpg',
    stars: 5,
    time: '১ দিন আগে',
    text: 'ব্যবসার জরুরি প্রয়োজনে ৫০,০০০ টাকা লোন নিয়েছিলাম। কোনো ঝামেলা ছাড়াই দ্রুত অনুমোদন পেয়েছি। সেবাটি সত্যিই অসাধারণ!',
  },
  {
    id: 'm2',
    name: 'মেহেদী হাসান',
    location: 'রাজশাহী',
    gender: 'male',
    photo: 'https://i.ibb.co.com/TBLZ0YPb/download-7.jpg',
    stars: 5,
    time: '২ দিন আগে',
    text: 'কাস্টমার সাপোর্ট টিম খুবই আন্তরিক। বিকাশে দ্রুত পেমেন্ট ও পরিশোধের সিস্টেমটা আমার কাছে সবচেয়ে সহজ লেগেছে।',
  },
  {
    id: 'm3',
    name: 'কামরুল ইসলাম',
    location: 'খুলনা',
    gender: 'male',
    photo: 'https://i.ibb.co.com/JN2WjdZ/download-6.jpg',
    stars: 5,
    time: '৩ দিন আগে',
    text: 'কৃষি খামারের জন্য ৩০,০০০ টাকা নিয়েছিলাম। মাত্র কয়েক মিনিটেই আবেদন কনফার্ম হয়ে গেছে। নির্ভরযোগ্য প্ল্যাটফর্ম।',
  },
  {
    id: 'm4',
    name: 'আরিফ হোসেন',
    location: 'চট্টগ্রাম',
    gender: 'male',
    photo: 'https://i.ibb.co.com/qMFnRZsP/download-5.jpg',
    stars: 5,
    time: '৪ দিন আগে',
    text: 'দোকানের মালামাল তোলার জন্য ১ লক্ষ টাকা লোন নিয়েছি। কিস্তির মেয়াদ ২৪ মাস হওয়ায় পরিশোধ করা খুব সহজ হচ্ছে।',
  },
  {
    id: 'm5',
    name: 'সোহেল রানা',
    location: 'সিলেট',
    gender: 'male',
    photo: 'https://i.ibb.co.com/rfMz08sm/download-4.jpg',
    stars: 5,
    time: '৫ দিন আগে',
    text: 'ভিসা প্রসেসিংয়ের কাজে জরুরি টাকা দরকার ছিল। ব্যাংকিং ঝামেলা ছাড়াই মোবাইল থেকে সব কাজ হয়ে গেছে।',
  },
  {
    id: 'm6',
    name: 'জাহাঙ্গীর আলম',
    location: 'গাজীপুর',
    gender: 'male',
    photo: 'https://i.ibb.co.com/HLJ82y5y/download-3.jpg',
    stars: 4,
    time: '৬ দিন আগে',
    text: 'অ্যাপের ইন্টারফেস খুব ফাস্ট এবং পরিষ্কার। নগদের মাধ্যমে কিস্তি দেওয়া খুবই সুবিধাজনক।',
  },
  {
    id: 'm7',
    name: 'সুমন আহমেদ',
    location: 'নারায়ণগঞ্জ',
    gender: 'male',
    photo: 'https://i.ibb.co.com/yFx9pdTM/download-1.jpg',
    stars: 5,
    time: '১ সপ্তাহ আগে',
    text: 'ফ্রিল্যান্সিংয়ের জন্য নতুন ল্যাপটপ কিনতে লোন নিয়েছিলাম। খুবই দ্রুত প্রসেসিং এবং দারুণ সাপোর্ট পেয়েছি।',
  },
  {
    id: 'm8',
    name: 'তানভীর মাহমুদ',
    location: 'যশোর',
    gender: 'male',
    photo: 'https://i.ibb.co.com/fYtmbX9y/download.jpg',
    stars: 5,
    time: '১ সপ্তাহ আগে',
    text: 'বাড়ি মেরামতের জন্য ৭০,০০০ টাকা নিয়েছি। ইন্টারেস্ট রেট একদম সাধ্যের মধ্যে এবং সব নিয়ম খুব পরিষ্কার।',
  },
  {
    id: 'm9',
    name: 'মাসুদ পারভেজ',
    location: 'রংপুর',
    gender: 'male',
    photo: 'https://i.ibb.co.com/DD6nTyN5/images-8.jpg',
    stars: 5,
    time: '১০ দিন আগে',
    text: 'পূর্বের জরুরি দেনা পরিশোধে অনেক সাহায্য হয়েছে। কোনো দালাল বা অতিরিক্ত ভোগান্তি নেই। ধন্যবাদ!',
  },
  {
    id: 'm10',
    name: 'সাইফুল ইসলাম',
    location: 'কুমিল্লা',
    gender: 'male',
    photo: '',
    stars: 5,
    time: '২ সপ্তাহ আগে',
    text: 'মোটরসাইকেল ক্রয়ের জন্য সহজ কিস্তিতে লোন পেয়েছি। পুরো প্রক্রিয়াটি মাত্র কয়েক মিনিটেই সম্পন্ন হয়েছে।',
  },
];

// Interleaved 20 reviews for Home Page
const ALL_REVIEWS_INTERLEAVED = MALE_REVIEWS.flatMap((m, i) =>
  FEMALE_REVIEWS[i] ? [m, FEMALE_REVIEWS[i]] : [m]
);

function ReviewCard({ review }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="bg-white rounded-2xl p-4 border-2 border-primary-100 shadow-sm text-left flex flex-col justify-between relative w-[270px] sm:w-[290px] shrink-0 select-none">
      <i className="bx bxs-quote-right absolute top-3 right-3 text-3xl text-primary-100 pointer-events-none" />

      <div>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary-500 shadow-sm shrink-0 bg-primary-50">
            {review.photo && !imgError ? (
              <img
                src={review.photo}
                alt={review.name}
                loading="lazy"
                draggable={false}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <FallbackAvatar gender={review.gender} />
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
}

function AutoSwipeRow({ items, direction = 'rtl', speed = 0.45 }) {
  const containerRef = useRef(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollStartRef = useRef(0);
  const posRef = useRef(0);
  const resumeTimerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const initTimer = setTimeout(() => {
      const half = el.scrollWidth / 2;
      if (direction === 'ltr' && half > 0) {
        el.scrollLeft = half;
        posRef.current = half;
      } else {
        el.scrollLeft = 0;
        posRef.current = 0;
      }
    }, 100);

    let rafId;
    const step = () => {
      const node = containerRef.current;
      if (node && !pausedRef.current && !draggingRef.current) {
        const half = node.scrollWidth / 2;
        if (half > 0) {
          if (direction === 'rtl') {
            posRef.current += speed;
            if (posRef.current >= half) posRef.current -= half;
          } else {
            posRef.current -= speed;
            if (posRef.current <= 0) posRef.current += half;
          }
          node.scrollLeft = posRef.current;
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);

    return () => {
      clearTimeout(initTimer);
      clearTimeout(resumeTimerRef.current);
      cancelAnimationFrame(rafId);
    };
  }, [direction, speed]);

  const pauseNow = () => {
    clearTimeout(resumeTimerRef.current);
    pausedRef.current = true;
  };

  const resumeLater = () => {
    clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      if (containerRef.current) {
        posRef.current = containerRef.current.scrollLeft;
      }
      pausedRef.current = false;
    }, 700);
  };

  const doubled = [...items, ...items];

  return (
    <div
      ref={containerRef}
      onMouseEnter={pauseNow}
      onMouseLeave={() => {
        draggingRef.current = false;
        resumeLater();
      }}
      onTouchStart={pauseNow}
      onTouchEnd={resumeLater}
      onTouchCancel={resumeLater}
      onMouseDown={(e) => {
        const el = containerRef.current;
        if (!el) return;
        draggingRef.current = true;
        pauseNow();
        startXRef.current = e.pageX - el.offsetLeft;
        scrollStartRef.current = el.scrollLeft;
      }}
      onMouseMove={(e) => {
        if (!draggingRef.current || !containerRef.current) return;
        e.preventDefault();
        const x = e.pageX - containerRef.current.offsetLeft;
        containerRef.current.scrollLeft = scrollStartRef.current - (x - startXRef.current) * 1.4;
      }}
      onMouseUp={() => {
        draggingRef.current = false;
        if (containerRef.current) {
          posRef.current = containerRef.current.scrollLeft;
        }
        resumeLater();
      }}
      className="flex overflow-x-auto gap-3.5 pb-2 hide-scrollbar ios-scroll cursor-grab active:cursor-grabbing"
      style={{ touchAction: 'pan-y' }}
    >
      {doubled.map((review, idx) => (
        <ReviewCard key={`${review.id}-${idx}`} review={review} />
      ))}
    </div>
  );
}

export default function CustomerReviews({ variant = 'slider' }) {
  // Landing Page: 2 opposite-direction animated + swipeable rows (Top: 10 Male RTL, Bottom: 10 Female LTR)
  if (variant === 'grid') {
    return (
      <div className="space-y-4">
        <AutoSwipeRow items={MALE_REVIEWS} direction="rtl" speed={0.5} />
        <AutoSwipeRow items={FEMALE_REVIEWS} direction="ltr" speed={0.5} />
        <p className="text-[11px] text-gray-400 text-center pt-1">
          পড়ার জন্য ছুঁয়ে থামান বা হাত দিয়ে ডানে-বামে সোয়াইপ করুন
        </p>
      </div>
    );
  }

  // Home Page: Smooth Left-to-Right animated + swipeable row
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

      <AutoSwipeRow items={ALL_REVIEWS_INTERLEAVED} direction="ltr" speed={0.4} />
    </div>
  );
}
