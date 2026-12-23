import React, { Suspense, lazy } from 'react';
import { useApp } from './context/AppContext';
import GlobalOverlays from './components/GlobalOverlays';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const HomePage = lazy(() => import('./pages/HomePage'));
const ApplyLoanPage = lazy(() => import('./pages/ApplyLoanPage'));
const NidVerifyPage = lazy(() => import('./pages/NidVerifyPage'));
const SummaryPage = lazy(() => import('./pages/SummaryPage'));
const DepositPage = lazy(() => import('./pages/DepositPage'));
const CashoutPage = lazy(() => import('./pages/CashoutPage'));
const MyLoansPage = lazy(() => import('./pages/MyLoansPage'));
const InboxPage = lazy(() => import('./pages/InboxPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));

function PageLoader({ brandName }) {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#f4f5f7]">
      <div className="spin-loader mb-3" />
      <span className="text-xs font-extrabold text-primary-700 tracking-wider animate-pulse">
        {brandName || 'allbnk7.com'}
      </span>
    </div>
  );
}

export default function App() {
  const { activePage, appReady, brandName, loggedPhone } = useApp();

  if (!appReady) {
    return <PageLoader brandName={brandName} />;
  }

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
      <Suspense fallback={<PageLoader brandName={brandName} />}>{renderPage()}</Suspense>
      <GlobalOverlays />
    </>
  );
}
