import React, { Suspense, lazy, useEffect } from 'react';
import { useApp } from './context/AppContext';
import GlobalOverlays from './components/GlobalOverlays';
import BottomNav from './components/BottomNav';

const loadLanding = () => import('./pages/LandingPage');
const loadLogin = () => import('./pages/LoginPage');
const loadRegister = () => import('./pages/RegisterPage');
const loadHome = () => import('./pages/HomePage');
const loadApply = () => import('./pages/ApplyLoanPage');
const loadNidVerify = () => import('./pages/NidVerifyPage');
const loadSummary = () => import('./pages/SummaryPage');
const loadDeposit = () => import('./pages/DepositPage');
const loadCashout = () => import('./pages/CashoutPage');
const loadSavings = () => import('./pages/SavingsPage');
const loadMyLoans = () => import('./pages/MyLoansPage');
const loadInbox = () => import('./pages/InboxPage');
const loadProfile = () => import('./pages/ProfilePage');
const loadAbout = () => import('./pages/AboutPage');

const LandingPage = lazy(loadLanding);
const LoginPage = lazy(loadLogin);
const RegisterPage = lazy(loadRegister);
const HomePage = lazy(loadHome);
const ApplyLoanPage = lazy(loadApply);
const NidVerifyPage = lazy(loadNidVerify);
const SummaryPage = lazy(loadSummary);
const DepositPage = lazy(loadDeposit);
const CashoutPage = lazy(loadCashout);
const SavingsPage = lazy(loadSavings);
const MyLoansPage = lazy(loadMyLoans);
const InboxPage = lazy(loadInbox);
const ProfilePage = lazy(loadProfile);
const AboutPage = lazy(loadAbout);

const NAV_PAGES = ['home-page', 'apply-page', 'cashout-page', 'inbox-page', 'profile-page'];

function FullLoader({ brandName }) {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#f4f5f7]">
      <div className="spin-loader mb-3" />
      <span className="text-xs font-extrabold text-primary-700 tracking-wider animate-pulse">
        {brandName || 'allbnk7.com'}
      </span>
    </div>
  );
}

function SoftTabLoader() {
  return (
    <div className="min-h-[70vh] w-full flex items-center justify-center bg-transparent">
      <div className="w-8 h-8 rounded-full border-[3px] border-primary-200 border-t-primary-600 animate-spin" />
    </div>
  );
}

export default function App() {
  const { activePage, appReady, brandName, loggedPhone } = useApp();

  // Background preload main pages after login so switching tabs has ZERO flicker
  useEffect(() => {
    if (!loggedPhone) return;
    const timer = setTimeout(() => {
      loadHome();
      loadApply();
      loadSavings();
      loadInbox();
      loadProfile();
      loadCashout();
      loadMyLoans();
    }, 600);
    return () => clearTimeout(timer);
  }, [loggedPhone]);

  if (!appReady) {
    return <FullLoader brandName={brandName} />;
  }

  const showBottomNav = Boolean(loggedPhone) && NAV_PAGES.includes(activePage);

  const renderPage = () => {
    if (!loggedPhone) {
      if (activePage === 'login-page') return <LoginPage />;
      if (activePage === 'register-page') return <RegisterPage />;
      return <LandingPage />;
    }

    switch (activePage) {
      case 'landing-page':
        return <LandingPage />;
      case 'login-page':
        return <LoginPage />;
      case 'register-page':
        return <RegisterPage />;
      case 'home-page':
        return <HomePage />;
      case 'apply-page':
        return <ApplyLoanPage />;
      case 'nid-verify-page':
        return <NidVerifyPage />;
      case 'summary-page':
        return <SummaryPage />;
      case 'deposit-page':
        return <DepositPage />;
      case 'cashout-page':
        return <CashoutPage />;
      case 'savings-page':
        return <SavingsPage />;
      case 'my-loans-page':
        return <MyLoansPage />;
      case 'inbox-page':
        return <InboxPage />;
      case 'profile-page':
        return <ProfilePage />;
      case 'about-page':
        return <AboutPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <>
      <Suspense fallback={showBottomNav ? <SoftTabLoader /> : <FullLoader brandName={brandName} />}>
        <div key={activePage} className="animate-fadeIn">
          {renderPage()}
        </div>
      </Suspense>
      {showBottomNav && <BottomNav />}
      <GlobalOverlays />
    </>
  );
}
