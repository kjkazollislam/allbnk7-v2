import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BD_PHONE_REGEX } from '../../shared/helpers';

export default function LoginPage() {
  const {
    brandName,
    appLogo,
    navigate,
    showPopup,
    showSpinner,
    setLoggedPhone,
    firebaseActions,
    t,
    formatNum,
  } = useApp();
  const [phone, setPhone] = useState('');
  const [pass, setPass] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const checkLoginLockout = () => {
    const lockUntil = parseInt(localStorage.getItem('login_lock_until') || '0', 10);
    const now = Date.now();
    if (lockUntil && now < lockUntil) {
      const remainingSec = Math.ceil((lockUntil - now) / 1000);
      showPopup(t.aLockTitle, t.aLockMsg(formatNum(remainingSec)), 'error');
      return true;
    }
    return false;
  };

  const registerFailedAttempt = () => {
    const nextAttempts = parseInt(localStorage.getItem('failed_login_attempts') || '0', 10) + 1;
    localStorage.setItem('failed_login_attempts', String(nextAttempts));
    if (nextAttempts >= 3) {
      localStorage.setItem('login_lock_until', String(Date.now() + 60000));
      showPopup(t.aWarnTitle, t.aWarnMsg, 'error');
    }
  };

  const resetLoginAttempts = () => {
    localStorage.removeItem('failed_login_attempts');
    localStorage.removeItem('login_lock_until');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (checkLoginLockout()) return;

    const cleanPhone = phone.trim();
    if (!BD_PHONE_REGEX.test(cleanPhone)) {
      registerFailedAttempt();
      showPopup(t.error, t.aInvalidPhone, 'error');
      return;
    }

    if (pass.length < 6) {
      registerFailedAttempt();
      showPopup(t.error, t.aShortPass, 'error');
      return;
    }

    setSubmitting(true);
    try {
      const matchedUser = await firebaseActions.findUserByPhone(cleanPhone);
      if (!matchedUser) {
        registerFailedAttempt();
        showPopup(t.aLoginFail, t.aNoUserFound, 'error');
        return;
      }

      if (matchedUser.pass !== pass) {
        registerFailedAttempt();
        showPopup(t.aLoginFail, t.aWrongPass, 'error');
        return;
      }

      resetLoginAttempts();
      showSpinner(() => {
        localStorage.setItem('logged_user_phone', cleanPhone);
        setLoggedPhone(cleanPhone);
        showPopup(t.aLoginOkTitle, t.aLoginOkMsg(matchedUser.name), 'success', () => {
          navigate('home-page');
        });
      });
    } catch {
      showPopup(t.connErrorTitle, t.connErrorMsg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-[#ecfdf5] via-[#f0fdf9] to-[#f4f5f7] relative overflow-hidden animate-fadeIn">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <i className="bx bxs-coin text-2xl text-primary-500/20 absolute top-[5%] left-[10%] floating-icon" />
        <i className="bx bx-shield-quarter text-xl text-emerald-500/20 absolute top-[8%] right-[15%] floating-icon-delay" />
        <i className="bx bxs-star text-lg text-amber-500/30 absolute top-[12%] left-[25%] floating-icon" />
        <i className="bx bxs-wallet text-3xl text-blue-500/10 absolute top-[6%] right-[35%] floating-icon-delay" />
        <i className="bx bx-check-shield text-2xl text-emerald-500/20 absolute bottom-[15%] left-[12%] floating-icon" />
        <i className="bx bxs-wallet text-xl text-blue-500/20 absolute bottom-[10%] right-[8%] floating-icon-delay" />
      </div>

      <header className="w-full ios-glass-header sticky top-0 z-50 px-4 md:px-12 pb-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('landing-page')}>
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center p-1 shadow-md">
            <img src={appLogo} className="w-full h-full object-contain rounded-lg" alt="Logo" />
          </div>
          <span className="font-extrabold text-xl text-primary-800 tracking-tight">{brandName}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('landing-page')}
            className="px-3.5 py-2 rounded-xl font-bold text-xs text-gray-700 bg-gray-100 hover:bg-gray-200 transition-all"
          >
            <i className="bx bx-home" /> {t.aHome}
          </button>
          <button
            type="button"
            onClick={() => navigate('register-page')}
            className="px-4 py-2 rounded-xl font-bold text-xs text-primary-700 bg-primary-50 border border-primary-200 hover:bg-primary-100 transition-all"
          >
            {t.aNewAccount}
          </button>
        </div>
      </header>

      <div className="px-4 pt-14 pb-12 flex justify-center items-center flex-1 relative z-10">
        <div className="w-full max-w-md auth-glass-card rounded-3xl p-6 sm:p-8 relative mt-6">
          <div className="absolute -top-11 left-1/2 transform -translate-x-1/2">
            <div
              className="rounded-2xl border-4 border-white shadow-xl bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center p-3"
              style={{ width: '84px', height: '84px' }}
            >
              <img src={appLogo} className="w-full h-full object-contain rounded-lg" alt="Logo" />
            </div>
          </div>

          <form onSubmit={handleLogin} className="pt-10" autoComplete="off">
            <div className="text-center mb-6">
              <span className="inline-block bg-primary-50 text-primary-700 text-[11px] font-extrabold px-3 py-1 rounded-full border border-primary-100 mb-2">
                {t.aLoginBadge}
              </span>
              <h2 className="text-2xl font-extrabold text-gray-900">{t.aLoginTitle}</h2>
              <p className="text-xs text-gray-500 mt-1">{t.aLoginSub}</p>
            </div>

            <div className="mb-4 text-left">
              <label className="block text-xs text-gray-700 mb-1 font-bold">{t.aPhone}</label>
              <div className="flex items-center border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-white/90 shadow-sm">
                <span className="pl-3.5 text-primary-600"><i className="bx bx-phone text-xl" /></span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.aPhonePh}
                  required
                  className="w-full px-3 py-3.5 outline-none text-gray-800 text-sm bg-transparent font-medium"
                />
              </div>
            </div>

            <div className="mb-6 text-left">
              <label className="block text-xs text-gray-700 mb-1 font-bold">{t.aPass}</label>
              <div className="flex items-center border border-gray-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-600 bg-white/90 shadow-sm">
                <span className="pl-3.5 text-primary-600"><i className="bx bx-lock-alt text-xl" /></span>
                <input
                  type="password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  placeholder={t.aPassPh}
                  required
                  className="w-full px-3 py-3.5 outline-none text-gray-800 text-sm bg-transparent font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-primary-800 via-primary-600 to-primary-500 text-white py-4 rounded-2xl flex justify-center items-center gap-2 shadow-lg hover:shadow-xl active:scale-95 transition-all font-extrabold text-sm disabled:opacity-60"
            >
              <i className="bx bx-log-in-circle text-xl" /> {submitting ? t.aChecking : t.lLogin}
            </button>

            <p className="mt-6 text-center text-xs text-gray-600">
              {t.aNoAcc}{' '}
              <button
                type="button"
                onClick={() => navigate('register-page')}
                className="text-primary-700 hover:underline font-extrabold"
              >
                {t.aCreateAcc}
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
