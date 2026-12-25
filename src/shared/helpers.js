export const DEFAULT_BRAND_NAME = 'allbnk7.com';
export const DEFAULT_SUPPORT_EMAIL = 'support@allbnk7.com';
export const DEFAULT_USER_AVATAR = 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png';
export const BD_PHONE_REGEX = /^01[3-9]\d{8}$/;

export function parseAmountToNumber(amountStr) {
  if (!amountStr) return 0;
  const banglaToEng = {
    '০': '0',
    '১': '1',
    '২': '2',
    '৩': '3',
    '৪': '4',
    '৫': '5',
    '৬': '6',
    '৭': '7',
    '৮': '8',
    '৯': '9',
  };
  const cleaned = amountStr
    .toString()
    .replace(/[০-৯]/g, (m) => banglaToEng[m])
    .replace(/[^0-9]/g, '');
  return parseInt(cleaned, 10) || 0;
}

export function calculateUserBalance(loansList = [], userObj = null, fallbackLoanFee = '500') {
  if (!userObj || !userObj.phone) return 0;
  const myPhone = String(userObj.phone).trim();

  let totalApproved = 0;
  let totalCashout = 0;

  loansList.forEach((l) => {
    if (!l) return;
    const belongsToUser =
      String(l.phone || '').trim() === myPhone ||
      String(l.userPhone || '').trim() === myPhone;
    if (!belongsToUser || l.status !== 'এপ্রুভড') return;

    if (l.type === 'CASHOUT') {
      totalCashout += parseAmountToNumber(l.amount);
    } else if (l.type === 'SAVINGS') {
      // Exact approved savings deposit amount (no extra fallback loan fee)
      totalApproved += parseAmountToNumber(l.amount);
    } else {
      const mainAmt = parseAmountToNumber(l.amount);
      const depAmt = l.depositFee
        ? parseAmountToNumber(l.depositFee)
        : parseAmountToNumber(fallbackLoanFee || '500');
      totalApproved += mainAmt + depAmt;
    }
  });

  const manualBal = userObj.manualBalance ? Number(userObj.manualBalance) : 0;
  return Math.max(0, totalApproved - totalCashout + manualBal);
}

export function svgPlaceholder(text, bg = '#047857', fg = '#ffffff') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="160" viewBox="0 0 300 160"><rect width="100%" height="100%" fill="${bg}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="${fg}" font-family="sans-serif" font-weight="bold" font-size="20">${text}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

export function makeBankBannerSvg(title, c1, c2) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="220" viewBox="0 0 400 220"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="400" height="220" fill="url(#g)"/><circle cx="350" cy="40" r="70" fill="rgba(255,255,255,0.08)"/><circle cx="45" cy="190" r="60" fill="rgba(255,255,255,0.06)"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="800" font-size="30" letter-spacing="1">${title}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

export const BANKS_CONFIG = [
  { key: 'asha', code: 'ASA BANK', c1: '#1e3a8a', c2: '#1d4ed8', bg: '#2c3e50', bn: 'আশা ব্যাংক' },
  { key: 'brac', code: 'BRAC BANK', c1: '#be185d', c2: '#e11d48', bg: '#e91e63', bn: 'ব্র্যাক ব্যাংক' },
  { key: 'sonali', code: 'SONALI BANK', c1: '#b45309', c2: '#d97706', bg: '#d97706', bn: 'সোনালী ব্যাংক' },
  { key: 'city', code: 'CITY BANK', c1: '#991b1b', c2: '#dc2626', bg: '#c0392b', bn: 'সিটি ব্যাংক' },
  { key: 'islami', code: 'ISLAMI BANK', c1: '#065f46', c2: '#059669', bg: '#008542', bn: 'ইসলামী ব্যাংক' },
  { key: 'prime', code: 'PRIME BANK', c1: '#1e40af', c2: '#2563eb', bg: '#2980b9', bn: 'প্রাইম ব্যাংক' },
  { key: 'dbbl', code: 'DUTCH-BANGLA', c1: '#166534', c2: '#16a34a', bg: '#16a34a', bn: 'ডাচ-বাংলা ব্যাংক' },
  { key: 'eastern', code: 'EASTERN BANK', c1: '#581c87', c2: '#7e22ce', bg: '#8e44ad', bn: 'ইস্টার্ন ব্যাংক' },
  { key: 'pubali', code: 'PUBALI BANK', c1: '#115e59', c2: '#0d9488', bg: '#0f766e', bn: 'পূবালী ব্যাংক' },
  { key: 'agrani', code: 'AGRANI BANK', c1: '#7c2d12', c2: '#ea580c', bg: '#b45309', bn: 'অগ্রণী ব্যাংক' },
  { key: 'janata', code: 'JANATA BANK', c1: '#0369a1', c2: '#0284c7', bg: '#0284c7', bn: 'জনতা ব্যাংক' },
  { key: 'ucb', code: 'UCB BANK', c1: '#9f1239', c2: '#e11d48', bg: '#e11d48', bn: 'ইউসিবি ব্যাংক' },
];
