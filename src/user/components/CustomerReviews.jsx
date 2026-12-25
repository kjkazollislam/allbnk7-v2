import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FEMALE_REVIEWS,
  MALE_REVIEWS,
  ALL_REVIEWS_INTERLEAVED,
} from '../../shared/reviewsData';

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

function ReviewCard({ review, lang, verifiedLabel }) {
  const [imgError, setImgError] = useState(false);
  const content = review[lang === 'en' ? 'en' : 'bn'];

  return (
    <div className="bg-white rounded-2xl p-4 border-2 border-primary-100 shadow-sm text-left flex flex-col justify-between relative w-[270px] sm:w-[290px] shrink-0 select-none">
      <i className="bx bxs-quote-right absolute top-3 right-3 text-3xl text-primary-100 pointer-events-none" />

      <div>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary-500 shadow-sm shrink-0 bg-primary-50">
            {review.photo && !imgError ? (
              <img
                src={review.photo}
                alt={content.name}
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
              {content.name}
              <i className="bx bxs-badge-check text-primary-600 text-sm shrink-0" />
            </h4>
            <p className="text-[11px] text-gray-500 flex items-center gap-1.5">
              <span>{content.location}</span>
              <span>•</span>
              <span className="text-emerald-600 font-bold">{verifiedLabel}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mb-2">
          <div className="flex text-amber-400 text-sm">
            {Array.from({ length: 5 }, (_, i) => (
              <i key={i} className={`bx ${i < review.stars ? 'bxs-star' : 'bx-star text-gray-300'}`} />
            ))}
          </div>
          <span className="text-[10px] text-gray-400">{content.time}</span>
        </div>

        <p className="text-xs text-gray-600 leading-relaxed">"{content.text}"</p>
      </div>
    </div>
  );
}

function AutoSwipeRow({ items, direction = 'rtl', speed = 0.45, lang, verifiedLabel }) {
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
        <ReviewCard
          key={`${review.id}-${idx}`}
          review={review}
          lang={lang}
          verifiedLabel={verifiedLabel}
        />
      ))}
    </div>
  );
}

export default function CustomerReviews({ variant = 'slider' }) {
  const { lang, t } = useApp();

  if (variant === 'grid') {
    return (
      <div className="space-y-4">
        <AutoSwipeRow items={MALE_REVIEWS} direction="rtl" speed={0.5} lang={lang} verifiedLabel={t.hVerifiedCustomer} />
        <AutoSwipeRow items={FEMALE_REVIEWS} direction="ltr" speed={0.5} lang={lang} verifiedLabel={t.hVerifiedCustomer} />
        <p className="text-[11px] text-gray-400 text-center pt-1">{t.hSwipeHint}</p>
      </div>
    );
  }

  return (
    <div className="mt-7 mb-2">
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="text-base sm:text-lg font-extrabold text-gray-800 border-b-2 border-primary-600 pb-0.5 flex items-center gap-1.5">
          <i className="bx bxs-message-rounded-check text-primary-700" /> {t.hReviewsTitle}
        </h3>
        <span className="text-[11px] font-bold text-primary-700 bg-primary-50 px-2.5 py-0.5 rounded-full border border-primary-200">
          {t.hReviewsBadge}
        </span>
      </div>

      <AutoSwipeRow items={ALL_REVIEWS_INTERLEAVED} direction="ltr" speed={0.4} lang={lang} verifiedLabel={t.hVerifiedCustomer} />
    </div>
  );
}
