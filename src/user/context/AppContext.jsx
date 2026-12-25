import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  db,
  ref,
  set,
  update,
  onValue,
  get,
  query,
  orderByChild,
  equalTo,
  serverTimestamp,
} from '../../shared/firebase';
import {
  DEFAULT_BRAND_NAME,
  DEFAULT_USER_AVATAR,
  calculateUserBalance,
  parseAmountToNumber,
  BANKS_CONFIG,
  makeBankBannerSvg,
} from '../../shared/helpers';
import {
  getText,
  formatNumber,
  translateStatus,
  translateDuration,
  BANK_NAMES_EN,
} from '../../shared/translations';

const HOT_BANK_RATES = [2.1, 2.15, 2.1];

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [settings, setSettings] = useState({});
  const [loggedPhone, setLoggedPhone] = useState(() => localStorage.getItem('logged_user_phone') || '');
  const [currentUser, setCurrentUser] = useState(null);
  const [userLoans, setUserLoans] = useState([]);
  const [appReady, setAppReady] = useState(false);

  const [activePage, setActivePage] = useState(() => {
    const savedPhone = localStorage.getItem('logged_user_phone');
    const savedPage = localStorage.getItem('active_app_page');
    if (savedPhone) {
      if (!savedPage || ['landing-page', 'login-page', 'register-page'].includes(savedPage)) {
        return 'home-page';
      }
      return savedPage;
    }
    if (savedPage && ['landing-page', 'login-page', 'register-page'].includes(savedPage)) {
      return savedPage;
    }
    return 'landing-page';
  });

  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('app_theme_mode') === 'dark');
  const [lang, setLang] = useState(() => localStorage.getItem('app_selected_lang') || 'bn');

  const [currentLoan, setCurrentLoan] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem('current_loan_data') || 'null') || {
          amount: 0,
          duration: 0,
          reason: '',
          calculatedFee: 0,
          nidFront: '',
          nidBack: '',
        }
      );
    } catch {
      return { amount: 0, duration: 0, reason: '', calculatedFee: 0, nidFront: '', nidBack: '' };
    }
  });

  const [selectedBank, setSelectedBank] = useState(
    () => localStorage.getItem('selected_bank_name') || 'পূবালী ব্যাংক'
  );
  const [selectedBankRate, setSelectedBankRate] = useState(() => {
    const saved = localStorage.getItem('selected_bank_rate');
    if (saved !== null && saved !== '' && !Number.isNaN(Number(saved))) {
      return Number(saved);
    }
    return null;
  });

  // Overlays & Modals State
  const [spinnerVisible, setSpinnerVisible] = useState(false);
  const [popup, setPopup] = useState({ open: false, title: '', message: '', type: 'success', onClose: null });
  const [customerCareOpen, setCustomerCareOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  // Real-time Loan Approval Celebration Popup State
  const [approvedCongrats, setApprovedCongrats] = useState(null);

  // 1. Detect if currently running inside Standalone PWA App
  const checkIsStandalone = () => {
    if (typeof window === 'undefined') return false;
    return (
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true ||
      document.referrer.includes('android-app://')
    );
  };
  const [isStandalone, setIsStandalone] = useState(checkIsStandalone);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mql = window.matchMedia('(display-mode: standalone)');
    const onChange = (e) => setIsStandalone(e.matches || window.navigator.standalone === true);
    if (mql.addEventListener) {
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    }
  }, []);

  // 2. Track if user has installed once from browser (silences intrusive auto popup)
  const [hasInstalledOnce, setHasInstalledOnce] = useState(() => {
    try {
      return (
        localStorage.getItem('pwa_installed_once') === 'true' ||
        localStorage.getItem('pwa_installed_global') === 'true'
      );
    } catch {
      return false;
    }
  });

  const [installPopupOpen, setInstallPopupOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(() => window.__deferredInstallPrompt || null);
  const [showInstallGuide, setShowInstallGuide] = useState(false);

  // 3. Global App Download / Installing Animation State
  const [installStatus, setInstallStatus] = useState('idle');
  const [installProgress, setInstallProgress] = useState(0);
  const progressTimerRef = useRef(null);
  const fallbackTimerRef = useRef(null);

  const clearInstallTimers = useCallback(() => {
    if (progressTimerRef.current) {
      clearInterval(progressTimerRef.current);
      progressTimerRef.current = null;
    }
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearInstallTimers(), [clearInstallTimers]);

  const [readIds, setReadIds] = useState(() => {
    try {
      const arr = JSON.parse(localStorage.getItem('read_notification_ids') || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  });

  // Sync Dark Mode class
  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
    localStorage.setItem('app_theme_mode', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  const changeAppLanguage = useCallback((newLang) => {
    setLang(newLang);
    localStorage.setItem('app_selected_lang', newLang);
  }, []);

  // Listen to global settings once
  useEffect(() => {
    const unsub = onValue(ref(db, 'settings'), (snapshot) => {
      const data = snapshot.val() || {};
      setSettings(data);
    });
    return () => unsub();
  }, []);

  // Listen ONLY to the logged-in user & their own loans (Fast Indexed Query)
  useEffect(() => {
    if (!loggedPhone) {
      setCurrentUser(null);
      setUserLoans([]);
      setApprovedCongrats(null);
      setAppReady(true);
      return;
    }

    const userQuery = query(ref(db, 'users'), orderByChild('phone'), equalTo(loggedPhone));
    const unsubUser = onValue(
      userQuery,
      (snapshot) => {
        const val = snapshot.val();
        if (val) {
          const list = Object.values(val);
          const matched = list[0];
          const localPic = localStorage.getItem(`local_profile_pic_${loggedPhone}`);
          setCurrentUser({
            ...matched,
            profilePic: localPic || matched.profilePic || DEFAULT_USER_AVATAR,
          });
        } else {
          setCurrentUser(null);
          localStorage.removeItem('logged_user_phone');
          setLoggedPhone('');
          setActivePage('landing-page');
        }
        setAppReady(true);
      },
      () => setAppReady(true)
    );

    const loansQuery = query(ref(db, 'loans'), orderByChild('phone'), equalTo(loggedPhone));
    const unsubLoans = onValue(loansQuery, (snapshot) => {
      const val = snapshot.val();
      if (val) {
        const list = Object.values(val).sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0));
        setUserLoans(list);
      } else {
        setUserLoans([]);
      }
    });

    return () => {
      unsubUser();
      unsubLoans();
    };
  }, [loggedPhone]);

  // Real-time Check for Newly Approved Loan -> Show Congratulations Center Celebration Popup
  useEffect(() => {
    if (!loggedPhone || !currentUser || userLoans.length === 0) return;
    if (['landing-page', 'login-page', 'register-page'].includes(activePage)) return;

    let seenIds = [];
    try {
      seenIds = JSON.parse(localStorage.getItem(`approved_congrats_shown_${loggedPhone}`) || '[]');
      if (!Array.isArray(seenIds)) seenIds = [];
    } catch {
      seenIds = [];
    }

    const newlyApproved = userLoans.find(
      (l) => (!l.type || l.type === 'LOAN') && l.status === 'এপ্রুভড' && !seenIds.includes(String(l.id))
    );

    if (newlyApproved) {
      const loanAmt = parseAmountToNumber(newlyApproved.amount);
      const depositAmt = newlyApproved.depositFee
        ? parseAmountToNumber(newlyApproved.depositFee)
        : parseAmountToNumber(settings.app_loan_fee || '500');
      setApprovedCongrats({
        id: String(newlyApproved.id),
        loanAmt,
        depositAmt,
        totalCredited: loanAmt + depositAmt,
        trx: newlyApproved.trx || '',
      });
    }
  }, [loggedPhone, currentUser, userLoans, activePage, settings.app_loan_fee]);

  const markCongratsSeen = useCallback(
    (loanId) => {
      if (!loggedPhone || !loanId) return;
      try {
        const key = `approved_congrats_shown_${loggedPhone}`;
        const prev = JSON.parse(localStorage.getItem(key) || '[]');
        const arr = Array.isArray(prev) ? prev : [];
        if (!arr.includes(String(loanId))) {
          arr.push(String(loanId));
          localStorage.setItem(key, JSON.stringify(arr));
        }
      } catch {}
    },
    [loggedPhone]
  );

  const closeApprovedCongrats = useCallback(() => {
    if (approvedCongrats?.id) {
      markCongratsSeen(approvedCongrats.id);
    }
    setApprovedCongrats(null);
  }, [approvedCongrats, markCongratsSeen]);

  // Mark installed helper
  const markUserInstalled = useCallback(() => {
    setHasInstalledOnce(true);
    try {
      localStorage.setItem('pwa_installed_once', 'true');
      localStorage.setItem('pwa_installed_global', 'true');
      if (loggedPhone) {
        localStorage.setItem('pwa_installed_user_' + loggedPhone, 'true');
      }
    } catch {}
    if (currentUser?.id) {
      update(ref(db, 'users/' + currentUser.id), { appInstalled: true }).catch(() => {});
    }
  }, [loggedPhone, currentUser?.id]);

  const finishInstallSuccess = useCallback(() => {
    clearInstallTimers();
    setInstallProgress(100);
    setInstallStatus('success');
    setInstallPopupOpen(false);
    setShowInstallGuide(false);
    markUserInstalled();
  }, [clearInstallTimers, markUserInstalled]);

  const startDownloadAnimation = useCallback(() => {
    clearInstallTimers();
    setInstallPopupOpen(false);
    setShowInstallGuide(false);
    setInstallStatus('downloading');
    setInstallProgress(10);

    progressTimerRef.current = setInterval(() => {
      setInstallProgress((prev) => {
        if (prev >= 92) return 92;
        const step = Math.floor(Math.random() * 6) + 4;
        return Math.min(92, prev + step);
      });
    }, 380);

    fallbackTimerRef.current = setTimeout(() => {
      finishInstallSuccess();
    }, 9500);
  }, [clearInstallTimers, finishInstallSuccess]);

  const closeInstallStatus = useCallback(() => {
    clearInstallTimers();
    setInstallStatus('idle');
    setInstallProgress(0);
  }, [clearInstallTimers]);

  // Capture Chrome PWA Install Prompt & appinstalled events
  useEffect(() => {
    if (window.__deferredInstallPrompt) {
      setDeferredPrompt(window.__deferredInstallPrompt);
    }
    const onReady = () => {
      if (window.__deferredInstallPrompt) {
        setDeferredPrompt(window.__deferredInstallPrompt);
      }
    };
    const onInstalled = () => {
      setDeferredPrompt(null);
      finishInstallSuccess();
    };
    window.addEventListener('pwa-prompt-ready', onReady);
    window.addEventListener('pwa-installed-event', onInstalled);
    return () => {
      window.removeEventListener('pwa-prompt-ready', onReady);
      window.removeEventListener('pwa-installed-event', onInstalled);
    };
  }, [finishInstallSuccess]);

  // Brand & Title update
  const brandName = settings.app_name || DEFAULT_BRAND_NAME;
  const appLogo = settings.app_logo || DEFAULT_USER_AVATAR;

  // Translation Helpers
  const t = useMemo(() => getText(lang), [lang]);
  const formatNum = useCallback((num) => formatNumber(num, lang), [lang]);
  const formatStatus = useCallback((st) => translateStatus(st, lang), [lang]);
  const formatDuration = useCallback((dur) => translateDuration(dur, lang), [lang]);

  useEffect(() => {
    document.title = `${brandName} - ${t.siteTag}`;
  }, [brandName, t.siteTag]);

  // Persist currentLoan
  const updateCurrentLoan = useCallback((updater) => {
    setCurrentLoan((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      try {
        localStorage.setItem('current_loan_data', JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  // Compute user balance
  const userBalance = useMemo(
    () => calculateUserBalance(userLoans, currentUser, settings.app_loan_fee || '500'),
    [userLoans, currentUser, settings.app_loan_fee]
  );

  // Compute Inbox Items
  const visibleInboxItems = useMemo(() => {
    const items = [];
    const myPhone = currentUser?.phone ? String(currentUser.phone).trim() : '';

    let rawNotifs = [];
    try {
      const stored = settings.user_notifications;
      if (stored) {
        rawNotifs = typeof stored === 'string' ? JSON.parse(stored) : stored;
        if (!Array.isArray(rawNotifs)) rawNotifs = [];
      }
    } catch {
      rawNotifs = [];
    }

    rawNotifs.forEach((n) => {
      if (!n || (!n.title && !n.message)) return;
      const target = n.target ? String(n.target).trim() : 'ALL';
      if (target === 'ALL' || (myPhone && target === myPhone)) {
        items.push({
          uid: 'notif_' + (n.id || n.title),
          kind: 'ADMIN_NOTIF',
          title: n.title || 'নোটিফিকেশন',
          message: n.message || '',
          time: n.time || '',
          sortTime: Number(n.id) || 0,
        });
      }
    });

    if (myPhone) {
      userLoans.forEach((item) => {
        items.push({
          uid: `loan_${item.id}_${item.status || 'পেন্ডিং'}`,
          kind: 'LOAN_TX',
          type: item.type || 'LOAN',
          amount: item.amount || '0',
          trx: item.trx || 'N/A',
          status: item.status || 'পেন্ডিং',
          duration: item.duration || '',
          sortTime: Number(item.id) || 0,
        });
      });
    }

    items.sort((a, b) => b.sortTime - a.sortTime);
    return items;
  }, [settings.user_notifications, currentUser, userLoans]);

  const unreadInboxCount = useMemo(
    () => visibleInboxItems.filter((item) => !readIds.includes(item.uid)).length,
    [visibleInboxItems, readIds]
  );

  const markAllNotificationsAsRead = useCallback(() => {
    setReadIds((prev) => {
      const next = [...prev];
      let changed = false;
      visibleInboxItems.forEach((item) => {
        if (!next.includes(item.uid)) {
          next.push(item.uid);
          changed = true;
        }
      });
      if (changed) {
        try {
          localStorage.setItem('read_notification_ids', JSON.stringify(next));
        } catch {}
      }
      return changed ? next : prev;
    });
  }, [visibleInboxItems]);

  // Navigation with browser history
  const navigate = useCallback(
    (pageId, pushToHistory = true) => {
      setActivePage(pageId);
      localStorage.setItem('active_app_page', pageId);
      window.scrollTo(0, 0);

      if (pushToHistory) {
        window.history.pushState({ pageId }, '', '#' + pageId);
      }

      if (pageId === 'inbox-page') {
        markAllNotificationsAsRead();
      }
    },
    [markAllNotificationsAsRead]
  );

  const goToWithdrawFromCongrats = useCallback(() => {
    if (approvedCongrats?.id) {
      markCongratsSeen(approvedCongrats.id);
    }
    setApprovedCongrats(null);
    navigate('cashout-page');
  }, [approvedCongrats, markCongratsSeen, navigate]);

  // Automatic Install Popup on browser session if NOT already installed once
  useEffect(() => {
    if (isStandalone) return;
    if (hasInstalledOnce) return;
    if (approvedCongrats) return; // Don't overlap if congrats popup is open
    if (!loggedPhone || activePage !== 'home-page' || !currentUser) return;

    const sessionKey = 'session_install_shown_' + loggedPhone;
    if (sessionStorage.getItem(sessionKey) !== 'true') {
      sessionStorage.setItem(sessionKey, 'true');
      const timer = setTimeout(() => {
        setShowInstallGuide(false);
        setInstallPopupOpen(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isStandalone, hasInstalledOnce, approvedCongrats, loggedPhone, activePage, currentUser]);

  const triggerInstallApp = useCallback(async () => {
    const promptEvt = deferredPrompt || window.__deferredInstallPrompt;
    if (promptEvt) {
      try {
        await promptEvt.prompt();
        const choice = await promptEvt.userChoice;
        window.__deferredInstallPrompt = null;
        setDeferredPrompt(null);
        if (choice && choice.outcome === 'accepted') {
          startDownloadAnimation();
        }
      } catch {
        setShowInstallGuide(true);
        setInstallPopupOpen(true);
      }
    } else {
      setShowInstallGuide(true);
      setInstallPopupOpen(true);
    }
  }, [deferredPrompt, startDownloadAnimation]);

  const skipInstallPopup = useCallback(() => {
    setInstallPopupOpen(false);
    setShowInstallGuide(false);
  }, []);

  const confirmManualInstalled = useCallback(() => {
    startDownloadAnimation();
    setTimeout(() => {
      finishInstallSuccess();
    }, 1800);
  }, [startDownloadAnimation, finishInstallSuccess]);

  useEffect(() => {
    const handlePop = (e) => {
      if (e.state && e.state.pageId) {
        navigate(e.state.pageId, false);
      } else if (loggedPhone) {
        navigate('home-page', false);
      } else {
        navigate('landing-page', false);
      }
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, [loggedPhone, navigate]);

  const showSpinner = useCallback((callback) => {
    setSpinnerVisible(true);
    setTimeout(() => {
      setSpinnerVisible(false);
      if (callback) callback();
    }, 1200);
  }, []);

  const showPopup = useCallback((title, message, type = 'success', onClose = null) => {
    setPopup({ open: true, title, message, type, onClose });
  }, []);

  const closePopup = useCallback(() => {
    setPopup((prev) => {
      const cb = prev.onClose;
      if (cb) setTimeout(cb, 50);
      return { ...prev, open: false, onClose: null };
    });
  }, []);

  const handleUserLogout = useCallback(() => {
    localStorage.removeItem('logged_user_phone');
    localStorage.removeItem('active_app_page');
    setLoggedPhone('');
    setCurrentUser(null);
    setUserLoans([]);
    setApprovedCongrats(null);
    setInstallPopupOpen(false);
    navigate('login-page');
  }, [navigate]);

  const selectBankAndNavigate = useCallback(
    (bankName, pageId = 'apply-page', customRate = null) => {
      setSelectedBank(bankName);
      localStorage.setItem('selected_bank_name', bankName);
      if (customRate !== null && customRate !== undefined) {
        setSelectedBankRate(Number(customRate));
        localStorage.setItem('selected_bank_rate', String(customRate));
      } else {
        setSelectedBankRate(null);
        localStorage.removeItem('selected_bank_rate');
      }
      navigate(pageId);
    },
    [navigate]
  );

  const openWhatsApp = useCallback(() => {
    const wa = settings.app_whatsapp || '01700000000';
    window.open('https://wa.me/88' + wa, '_blank');
    setCustomerCareOpen(false);
  }, [settings.app_whatsapp]);

  const openLiveChat = useCallback(() => {
    showPopup(t.liveChatTitle, t.liveChatSoon, 'info');
  }, [showPopup, t.liveChatTitle, t.liveChatSoon]);

  // First 3 HOT banks carry special lower rates: 2.1%, 2.15%, 2.1%
  const getBankItems = useMemo(() => {
    return BANKS_CONFIG.map((b, idx) => ({
      key: b.key,
      logo: settings['bank_' + b.key] || makeBankBannerSvg(b.code, b.c1, b.c2),
      name:
        lang === 'en'
          ? BANK_NAMES_EN[b.key] || b.code
          : settings['bank_name_' + b.key] || b.bn,
      hotRate: idx < 3 ? HOT_BANK_RATES[idx] : null,
    }));
  }, [settings, lang]);

  // Firebase helpers exposed cleanly for pages
  const firebaseActions = useMemo(
    () => ({
      findUserByPhone: async (phone) => {
        const snap = await get(query(ref(db, 'users'), orderByChild('phone'), equalTo(phone)));
        const val = snap.val();
        return val ? Object.values(val)[0] : null;
      },
      createUser: async (userObj) => {
        await set(ref(db, 'users/' + userObj.id), userObj);
      },
      updateUser: async (userId, updates) => {
        await update(ref(db, 'users/' + userId), updates);
      },
      createLoanOrCashout: async (loanObj) => {
        await set(ref(db, 'loans/' + loanObj.id), {
          ...loanObj,
          serverTimestamp: serverTimestamp(),
        });
      },
    }),
    []
  );

  const value = {
    settings,
    brandName,
    appLogo,
    loggedPhone,
    setLoggedPhone,
    currentUser,
    setCurrentUser,
    userLoans,
    userBalance,
    appReady,
    activePage,
    navigate,
    darkMode,
    toggleDarkMode,
    lang,
    t,
    formatNum,
    formatStatus,
    formatDuration,
    changeAppLanguage,
    currentLoan,
    updateCurrentLoan,
    selectedBank,
    selectedBankRate,
    selectBankAndNavigate,
    visibleInboxItems,
    unreadInboxCount,
    markAllNotificationsAsRead,
    spinnerVisible,
    showSpinner,
    popup,
    showPopup,
    closePopup,
    customerCareOpen,
    setCustomerCareOpen,
    searchOpen,
    setSearchOpen,
    qrOpen,
    setQrOpen,
    approvedCongrats,
    closeApprovedCongrats,
    goToWithdrawFromCongrats,
    isStandalone,
    hasInstalledOnce,
    installPopupOpen,
    setInstallPopupOpen,
    showInstallGuide,
    installStatus,
    installProgress,
    closeInstallStatus,
    triggerInstallApp,
    skipInstallPopup,
    confirmManualInstalled,
    handleUserLogout,
    openWhatsApp,
    openLiveChat,
    getBankItems,
    firebaseActions,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
