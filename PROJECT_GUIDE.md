# allbnk7.com — Master Project Guide (for Maintainers & AI Assistants)

This repository (`kjkazollislam/allbnk7-v2`) is a **Vite + React 18 + Tailwind CSS v3 + Firebase (Free Spark Plan)** banking & loan web application deployed automatically to **GitHub Pages** via **GitHub Actions**.

- **User Website:** `https://allbnk7.com/` (entry: `index.html` → `src/user/main.jsx`)
- **Admin Panel:** `https://allbnk7.com/admin.html` (entry: `admin.html` → `src/admin/main.jsx`)
- **Firebase Project:** `bdrin7-65818` (configured in `src/shared/firebase.js`)
- **Authorized Admin UID:** `yRuVfxXaAshw6bqIVV3lUiK1icX2` (enforced in both RTDB Rules and `AdminContext.jsx`)

---

## Core Architecture & Rules (DO NOT BREAK)
1. **Separate Entry Points & Lazy Loading:** `index.html` (User) and `admin.html` (Admin) are separate Vite inputs. Pages and Admin tabs are lazy-loaded via `React.lazy`.
2. **100% Bilingual User Site (`bn` ↔ `en`):** All User UI strings live in `src/shared/translations.js` and are accessed via `t` from `useApp()`. Firebase database values (`status`: `'পেন্ডিং'`, `'এপ্রুভড'`, `'বাতিল'`, `reason`: Bengali text) stay consistent for Admin Panel compatibility and are translated for display in English mode.
3. **Admin Panel Language & Controls:** Admin Panel stays Bengali-only.
4. **Image Uploads:**
   - **Admin Panel ONLY** uses ImgBB API (inside `src/admin/context/AdminContext.jsx`) for logos, bank images, banners, certificates, and header background.
   - **User Panel** uses **NO server/ImgBB API** — profile pics and NID previews stay strictly in the user's browser (`localStorage`/local preview).
5. **Firebase RTDB Rules Note:** New loan/cashout writes from User Panel MUST include `serverTimestamp: serverTimestamp()`.
6. **Live Chat / Tawk.to:** Removed intentionally. Support menu keeps WhatsApp + Live Chat placeholder popup.
7. **Auth Checkboxes:**
   - Login page has **NO** checkbox/captcha.
   - Register page has **ONLY** a plain Terms & Conditions checkbox (no fake Cloudflare animation).
8. **Hot Banks Interest Rates:** First 3 banks on Home Page show `HOT` badge + special lower rates (`1st: 2.1%`, `2nd: 2.15%`, `3rd: 2.1%`), overriding the Admin default interest rate in `SummaryPage.jsx`. Banks 4–12 use `settings.app_interest_rate`.
9. **Cashout Page:** Two withdrawal tabs (`Mobile Banking` & `Bank Transfer`). Step 1 replaces video with a styled HTML/CSS `4.5%` monthly savings profit card.
10. **PWA Install System:**
    - Files in `public/`: `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`.
    - Inside Standalone PWA (`isStandalone === true`): all install buttons, strips, and popups are hidden.
    - Inside Browser (`!isStandalone`): manual download buttons stay visible (Landing top/hero/bottom, Home top/bottom, Profile top/bottom). Automatic popup shows only if user has not installed before. Clicking install shows an animated progress overlay until `appinstalled` completes.
11. **Deployment:** Any commit to `main` triggers `.github/workflows/deploy.yml`, which builds `dist/` and deploys to GitHub Pages automatically. `vite.config.js` dynamically reads `BASE_PATH` (`/` for custom domain, `/allbnk7-v2/` for subpath preview).

---

## Complete File Map

### Root & Config
- `package.json` — Dependencies & Vite scripts (`dev`, `build`, `preview`)
- `vite.config.js` — Multi-page Vite config (`index.html`, `admin.html`) & dynamic `base`
- `tailwind.config.js` — Theme colors (`primary` Royal Emerald Green, `admin-dark`, `admin-card`)
- `postcss.config.js` — PostCSS config
- `.github/workflows/deploy.yml` — GitHub Actions auto-build & deploy to GitHub Pages
- `index.html` — User App HTML shell, fonts, icons, PWA manifest, SW registration, early `beforeinstallprompt` capture
- `admin.html` — Admin Panel HTML shell
- `public/manifest.webmanifest` — PWA metadata & icons
- `public/sw.js` — Network-first Service Worker (excludes `admin.html` & Firebase APIs)
- `public/icon-192.png` & `public/icon-512.png` — Official round white-background app icons

### Shared Core (`src/shared/` & `src/styles/`)
- `src/styles/index.css` — Global styles, Noto Serif Bengali + iOS fallbacks, Dark Mode (`body.dark-mode`), Liquid/Frosted glass nav, marquee, ticker, HOT fire animation
- `src/shared/firebase.js` — Firebase v10 modular init & exports (`db`, `auth`, `ADMIN_UID`, RTDB helpers)
- `src/shared/helpers.js` — Brand defaults (`allbnk7.com`), phone regex, `calculateUserBalance`, `parseAmountToNumber`, `BANKS_CONFIG`, SVG placeholders
- `src/shared/reviewsData.js` — Shared 20 reviews (10 female + 10 male real photos, `bn` & `en` text) used by both `CustomerReviews.jsx` and live toast in `GlobalOverlays.jsx`
- `src/shared/translations.js` — Full `bn` & `en` dictionaries, `AMOUNT_VALUES`, `DURATION_VALUES`, `LOAN_REASONS`, `BANK_NAMES_EN`, status/duration formatters

### User App (`src/user/`)
- `src/user/main.jsx` — React root mount for User App
- `src/user/App.jsx` — Lazy-loading page router, background preloader, persistent `BottomNav`
- `src/user/context/AppContext.jsx` — Central state (settings, indexed user/loans listeners, balance, language, dark mode, hot bank rate, PWA install state & animation)
- `src/user/components/BottomNav.jsx` — Floating frosted 5-item nav (`Home`, `Loan`, `Bangla QR`, `Cash Out`, `Profile`)
- `src/user/components/CustomSelectModal.jsx` — Portal-based centered scrollable dropdown picker
- `src/user/components/CustomerReviews.jsx` — Swipeable auto-scrolling reviews (2 opposite rows on Landing, 1 row on Home)
- `src/user/components/GlobalOverlays.jsx` — Support menu, Customer Care, Search, QR Scanner, Live Activity Toast (with real reviewer photos), PWA Install Popup, Install Progress/Success Overlay, Spinner, Alerts
- `src/user/components/MenuIcons.jsx` — 8 corporate duotone SVG icons for Home menu

#### User Pages (`src/user/pages/`)
- `LandingPage.jsx` — Public landing page with `বাং / EN` toggle, top/hero/bottom app download options, stats, steps, reviews, FAQ, CTA, footer
- `LoginPage.jsx` — Phone + password login (no checkbox), 3-attempt lockout
- `RegisterPage.jsx` — Registration with plain Terms checkbox & Gender picker
- `HomePage.jsx` — Glass header (balance pill, search, theme, bell), top/bottom install strips, ticker, 12 banks (first 3 HOT with `2.1%`/`2.15%`/`2.1%`), 8 corporate menu icons, 16:9 banner slider, partners, reviews, trust badges, mini guide/FAQ, footer
- `ApplyLoanPage.jsx` — Loan amount, duration, reason (custom pickers)
- `NidVerifyPage.jsx` — Local-only NID front/back preview & user verification flag
- `SummaryPage.jsx` — Dynamic interest rate (`selectedBankRate` for HOT banks or Admin rate), total payable, compact scrollable schedule, pinned `h-[100dvh]` proceed button
- `DepositPage.jsx` — bKash/Nagad/Rocket security deposit payment & TrxID submission (`serverTimestamp`)
- `CashoutPage.jsx` — `Mobile Banking` & `Bank` withdrawal tabs, `ALL` button, Step 1 `4.5%` monthly savings profit card, default loan package picker, TrxID submission
- `MyLoansPage.jsx` — User loan & cashout history
- `InboxPage.jsx` — Broadcast/targeted Admin notifications + transaction status updates
- `ProfilePage.jsx` — Language switcher, top/bottom install cards, local avatar, personal info, NID status, loan stats, password change, logout
- `AboutPage.jsx` — About text & 3 certificates

### Admin Panel (`src/admin/`)
- `src/admin/main.jsx` — React root mount for Admin Panel
- `src/admin/AdminApp.jsx` — Auth-gated lazy-loading tab router
- `src/admin/context/AdminContext.jsx` — Firebase Auth + `ADMIN_UID` lock, real-time listeners, ImgBB upload helper, modals
- `src/admin/components/` — `AdminLogin.jsx`, `AdminSidebar.jsx`, `AdminModals.jsx`, `LoanCard.jsx`
- `src/admin/tabs/` — `DashboardTab.jsx`, `LoanApplyTab.jsx`, `CashoutsTab.jsx`, `UsersTab.jsx`, `FeesTab.jsx`, `BrandTab.jsx`, `BannerTab.jsx`, `SettingsTab.jsx`, `NotificationsTab.jsx`, `SecurityTab.jsx`

---

## How to Request Updates from Any AI
1. Download the repo ZIP from GitHub (`Code -> Download ZIP`) or open the specific file you want to edit.
2. Share this `PROJECT_GUIDE.md` along with the specific file(s) you want modified.
3. Commit changes to `main` — GitHub Actions automatically rebuilds and updates `https://allbnk7.com/`.
