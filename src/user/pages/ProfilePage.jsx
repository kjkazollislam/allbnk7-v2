import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { BD_PHONE_REGEX, DEFAULT_USER_AVATAR } from '../../shared/helpers';

export default function ProfilePage() {
  const {
    currentUser,
    setCurrentUser,
    setLoggedPhone,
    userLoans,
    navigate,
    lang,
    changeAppLanguage,
    showPopup,
    handleUserLogout,
    firebaseActions,
    isStandalone,
    triggerInstallApp,
    t,
    formatNum,
  } = useApp();

  const [profName, setProfName] = useState('');
  const [profPhone, setProfPhone] = useState('');
  const [profAddress, setProfAddress] = useState(t.prAddressDefault);
  const [curPassInput, setCurPassInput] = useState('');
  const [newPassInput, setNewPassInput] = useState('');

  const [nidFrontLocal, setNidFrontLocal] = useState('');
  const [nidBackLocal, setNidBackLocal] = useState('');

  useEffect(() => {
    if (currentUser) {
      setProfName(currentUser.name || '');
      setProfPhone(currentUser.phone || '');
      setProfAddress(
        currentUser.address || localStorage.getItem(`local_addr_${currentUser.phone}`) || t.prAddressDefault
      );
    }
  }, [currentUser, t.prAddressDefault]);

  const { pendingCount, approvedCount } = useMemo(() => {
    let p = 0;
    let a = 0;
    userLoans.forEach((l) => {
      if (l.status === 'পেন্ডিং') p++;
      else if (l.status === 'এপ্রুভড') a++;
    });
    return { pendingCount: p, approvedCount: a };
  }, [userLoans]);

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (!result) return;
      if (currentUser?.phone) {
        try {
          localStorage.setItem(`local_profile_pic_${currentUser.phone}`, result);
        } catch {}
      }
      setCurrentUser((prev) => (prev ? { ...prev, profilePic: result } : prev));
      showPopup(t.success, t.prAvatarUpdated, 'success');
    };
    reader.readAsDataURL(file);
  };

  const handleNidFile = (e, side) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const url = ev.target?.result || '';
      if (side === 'front') setNidFrontLocal(url);
      else setNidBackLocal(url);
    };
    reader.readAsDataURL(file);
  };

  const submitProfileNid = async () => {
    if (!nidFrontLocal || !nidBackLocal) {
      showPopup(t.error, t.prNidBothErr, 'error');
      return;
    }

    if (currentUser?.id) {
      try {
        await firebaseActions.updateUser(currentUser.id, { verified: true });
      } catch {}
    }
    showPopup(t.success, t.prNidOkMsg, 'success');
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    const cleanName = profName.trim();
    const cleanPhone = profPhone.trim();

    if (!BD_PHONE_REGEX.test(cleanPhone)) {
      showPopup(t.error, t.aInvalidPhone, 'error');
      return;
    }

    try {
      localStorage.setItem(`local_addr_${cleanPhone}`, profAddress);
      if (currentUser?.id) {
        await firebaseActions.updateUser(currentUser.id, {
          name: cleanName,
          phone: cleanPhone,
          address: profAddress,
        });
      }
      localStorage.setItem('logged_user_phone', cleanPhone);
      setLoggedPhone(cleanPhone);
      showPopup(t.success, t.prInfoUpdated, 'success');
    } catch {
      showPopup(t.error, t.prInfoFail, 'error');
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (newPassInput.length < 6) {
      showPopup(t.error, t.aShortPass, 'error');
      return;
    }
    if (currentUser?.pass && curPassInput !== currentUser.pass) {
      showPopup(t.error, t.prCurPassErr, 'error');
      return;
    }

    if (currentUser?.id) {
      try {
        await firebaseActions.updateUser(currentUser.id, { pass: newPassInput });
      } catch {}
    }
    setCurPassInput('');
    setNewPassInput('');
    showPopup(t.success, t.prPassOk, 'success');
  };

  const isVerified = currentUser?.verified === true;

  return (
    <div className="flex flex-col bg-body min-h-screen pb-32 animate-fadeIn">
      <div
        className="w-full bg-primary-800 text-white px-4 pb-4 flex items-center justify-between shadow-md sticky top-0 z-40"
        style={{ paddingTop: 'calc(1rem + env(safe-area-inset-top, 0px))' }}
      >
        <button type="button" onClick={() => navigate('home-page')} className="hover:-translate-y-1 transition-transform">
          <i className="bx bx-arrow-back text-2xl" />
        </button>
        <span className="font-bold text-base tracking-wide">{t.prHeader}</span>
        <button type="button" onClick={handleUserLogout} className="hover:-translate-y-1 transition-transform">
          <i className="bx bx-log-out text-2xl" />
        </button>
      </div>

      <div className="max-w-md mx-auto pt-4 px-4 w-full">
        {/* Language Switcher */}
        <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <i className="bx bx-globe text-primary-600 text-xl" />
            <span className="text-xs font-extrabold text-gray-800">{t.prLangLabel}</span>
          </div>
          <div className="flex items-center bg-gray-100 p-1 rounded-xl border border-gray-200">
            <button
              type="button"
              onClick={() => changeAppLanguage('bn')}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                lang === 'bn' ? 'bg-primary-600 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => changeAppLanguage('en')}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                lang === 'en' ? 'bg-primary-600 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* TOP DEDICATED APP DOWNLOAD CARD (Profile Page Top - Hidden inside Standalone App) */}
        {!isStandalone && (
          <div className="bg-gradient-to-r from-primary-800 via-primary-700 to-primary-600 rounded-2xl p-4 text-white shadow-md mb-4 flex items-center justify-between gap-3 text-left border border-emerald-400/30">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src="./icon-192.png"
                alt="App"
                className="w-10 h-10 rounded-xl bg-white p-0.5 border border-white/80 shrink-0 shadow"
              />
              <div className="min-w-0">
                <h4 className="font-extrabold text-xs sm:text-sm truncate">{t.profileInstallTitle}</h4>
                <p className="text-[10px] text-emerald-100 truncate">{t.profileInstallSub}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={triggerInstallApp}
              className="shrink-0 bg-white hover:bg-emerald-50 text-primary-800 font-extrabold text-xs px-3.5 py-2 rounded-xl shadow-sm active:scale-95 transition-all flex items-center gap-1"
            >
              <i className="bx bx-download text-sm" /> {t.downloadAppBtn}
            </button>
          </div>
        )}

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-5 border border-gray-100">
          <div className="relative mb-12">
            <div className="w-full h-32 bg-gradient-to-r from-primary-800 via-primary-700 to-primary-500 shadow-inner" />
            <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 group w-[100px] h-[100px] z-10">
              <img
                src={currentUser?.profilePic || DEFAULT_USER_AVATAR}
                alt="Profile"
                className="w-full h-full rounded-full border-4 border-white bg-white object-cover shadow-lg"
              />
              <label className="absolute bottom-0 right-0 bg-primary-700 text-white rounded-full p-2 cursor-pointer shadow-md border-2 border-white hover:bg-primary-800 transition-colors">
                <i className="bx bx-camera text-sm" />
                <input type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
              </label>
            </div>
          </div>

          <div className="pb-6 text-center px-4">
            <h2 className="text-xl font-bold text-gray-800">{currentUser?.name || t.guestUser}</h2>
            <p className="text-sm text-gray-500 mt-1 flex justify-center items-center gap-1 font-medium">
              <i className="bx bx-phone text-primary-700" /> {currentUser?.phone || '01XXXXXXXXX'}
            </p>

            {isVerified ? (
              <span className="mt-3 inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 text-xs px-4 py-1.5 rounded-full font-bold border border-emerald-200">
                <i className="bx bx-check-shield text-base" /> {t.prVerifiedBadge}
              </span>
            ) : (
              <span className="mt-3 inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-xs px-4 py-1.5 rounded-full font-bold border border-amber-200">
                <i className="bx bx-time text-base" /> {t.prUnverifiedBadge}
              </span>
            )}
          </div>
        </div>

        {/* Personal Info */}
        <div className="bg-white rounded-2xl shadow-sm mb-5 border border-gray-100 p-5 text-left">
          <h3 className="text-sm font-bold text-gray-800 mb-4 border-b pb-2 flex items-center gap-2">
            <i className="bx bx-edit text-primary-700 text-lg" /> {t.prInfoTitle}
          </h3>
          <form onSubmit={handleUpdateProfile}>
            <label className="block text-xs font-bold text-gray-500 mb-1">{t.aName}</label>
            <input
              type="text"
              value={profName}
              onChange={(e) => setProfName(e.target.value)}
              placeholder={t.aNamePh}
              required
              className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm outline-none mb-3 focus:border-primary-700"
            />

            <label className="block text-xs font-bold text-gray-500 mb-1">{t.aPhone}</label>
            <input
              type="tel"
              value={profPhone}
              onChange={(e) => setProfPhone(e.target.value)}
              placeholder="017XXXXXXXX"
              required
              className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm outline-none mb-3 focus:border-primary-700"
            />

            <label className="block text-xs font-bold text-gray-500 mb-1">{t.prAddress}</label>
            <textarea
              value={profAddress}
              onChange={(e) => setProfAddress(e.target.value)}
              placeholder={t.prAddressPh}
              rows={2}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm outline-none mb-4 focus:border-primary-700"
            />

            <button
              type="submit"
              className="w-full bg-primary-800 hover:bg-primary-900 text-white py-3 rounded-xl font-bold text-sm shadow-md transition-colors active:scale-95"
            >
              {t.prSave}
            </button>
          </form>
        </div>

        {/* Profile NID */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-6 text-left">
          <h3 className="text-sm font-extrabold text-gray-800 mb-3 flex items-center gap-2">
            <i className="bx bx-id-card text-primary-600 text-lg" /> {t.nidHeader}
          </h3>

          {isVerified ? (
            <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 text-emerald-800 text-xs sm:text-sm font-bold flex items-center gap-3 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 text-xl font-black">
                ✓
              </div>
              <div>
                <p className="font-extrabold text-emerald-900 text-sm">{t.prNidVerifiedTitle}</p>
                <p className="text-[11px] sm:text-xs text-emerald-700 font-medium mt-0.5">
                  {t.prNidVerifiedSub}
                </p>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-xs text-gray-500 mb-3">{t.prNidSub}</p>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <label className="border-2 border-dashed border-gray-200 rounded-2xl p-3 text-center cursor-pointer hover:border-primary-400 transition-colors bg-gray-50/50 block">
                  <i className="bx bx-cloud-upload text-2xl text-primary-600" />
                  <p className="text-[11px] font-bold text-gray-700 mt-1">{t.nidFront}</p>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleNidFile(e, 'front')} />
                  {nidFrontLocal && (
                    <img src={nidFrontLocal} alt={t.nidFront} className="w-full h-16 object-cover rounded-xl mt-2 border border-gray-200" />
                  )}
                </label>

                <label className="border-2 border-dashed border-gray-200 rounded-2xl p-3 text-center cursor-pointer hover:border-primary-400 transition-colors bg-gray-50/50 block">
                  <i className="bx bx-cloud-upload text-2xl text-primary-600" />
                  <p className="text-[11px] font-bold text-gray-700 mt-1">{t.nidBack}</p>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleNidFile(e, 'back')} />
                  {nidBackLocal && (
                    <img src={nidBackLocal} alt={t.nidBack} className="w-full h-16 object-cover rounded-xl mt-2 border border-gray-200" />
                  )}
                </label>
              </div>
              <button
                type="button"
                onClick={submitProfileNid}
                className="w-full bg-primary-600 text-white py-2.5 rounded-xl font-bold text-xs hover:bg-primary-700 transition-colors active:scale-95 shadow-sm"
              >
                {t.prNidSubmit}
              </button>
            </div>
          )}
        </div>

        {/* Loan Status */}
        <div className="bg-white rounded-2xl shadow-sm mb-5 border border-gray-100 p-5 text-left">
          <h3 className="text-sm font-bold text-gray-800 mb-4 border-b pb-2 flex items-center gap-2">
            <i className="bx bx-stats text-primary-700 text-lg" /> {t.prStatusTitle}
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                  <i className="bx bx-wallet text-xl" />
                </div>
                <span className="text-sm text-gray-700 font-bold">{t.prLoanLimit}</span>
              </div>
              <span className="font-bold text-gray-900 bg-white px-3 py-1 rounded-lg border border-gray-200 shadow-sm">
                ৳ {formatNum(500000)}
              </span>
            </div>
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                  <i className="bx bx-time-five text-xl" />
                </div>
                <span className="text-sm text-gray-700 font-bold">{t.prPendingLoans}</span>
              </div>
              <span className="font-bold text-gray-900 bg-white px-4 py-1 rounded-lg border border-gray-200 shadow-sm">
                {formatNum(pendingCount)}
              </span>
            </div>
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <i className="bx bx-check-circle text-xl" />
                </div>
                <span className="text-sm text-gray-700 font-bold">{t.prApprovedLoans}</span>
              </div>
              <span className="font-bold text-gray-900 bg-white px-4 py-1 rounded-lg border border-gray-200 shadow-sm">
                {formatNum(approvedCount)}
              </span>
            </div>
          </div>
        </div>

        {/* BOTTOM DEDICATED APP DOWNLOAD CARD (Profile Page Bottom - Hidden inside Standalone App) */}
        {!isStandalone && (
          <div className="bg-white rounded-2xl shadow-sm mb-5 border border-gray-100 p-5 text-left">
            <h3 className="text-sm font-bold text-gray-800 mb-3 border-b pb-2 flex items-center gap-2">
              <i className="bx bx-mobile-alt text-primary-700 text-lg" /> {t.profileInstallTitle}
            </h3>
            <div className="space-y-3">
              <p className="text-xs text-gray-600 leading-relaxed">{t.profileInstallSub}</p>
              <button
                type="button"
                onClick={triggerInstallApp}
                className="w-full bg-gradient-to-r from-primary-800 to-primary-600 text-white font-bold py-3 rounded-xl text-xs shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2"
              >
                <i className="bx bx-download text-lg" /> {t.downloadAppBtn}
              </button>
            </div>
          </div>
        )}

        {/* Password Update */}
        <div className="bg-white rounded-2xl shadow-sm mb-5 border border-gray-100 p-5 text-left">
          <h3 className="text-sm font-bold text-gray-800 mb-4 border-b pb-2 flex items-center gap-2">
            <i className="bx bx-lock-alt text-primary-700 text-lg" /> {t.prPassTitle}
          </h3>
          <form onSubmit={handlePasswordUpdate}>
            <input
              type="password"
              value={curPassInput}
              onChange={(e) => setCurPassInput(e.target.value)}
              placeholder={t.prCurPassPh}
              required
              className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm outline-none mb-3 focus:border-primary-700"
            />
            <input
              type="password"
              value={newPassInput}
              onChange={(e) => setNewPassInput(e.target.value)}
              placeholder={t.prNewPassPh}
              required
              minLength={6}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm outline-none mb-4 focus:border-primary-700"
            />
            <button
              type="submit"
              className="w-full bg-primary-800 hover:bg-primary-900 text-white py-3 rounded-xl font-bold text-sm shadow-md transition-colors active:scale-95"
            >
              {t.prPassBtn}
            </button>
          </form>
        </div>

        <button
          type="button"
          onClick={handleUserLogout}
          className="w-full bg-red-50 text-red-600 border border-red-100 py-3.5 rounded-xl font-bold text-sm shadow-sm flex items-center justify-center gap-2 hover:bg-red-100 transition-colors mb-6"
        >
          <i className="bx bx-log-out text-xl" /> {t.prLogout}
        </button>
      </div>
    </div>
  );
}
