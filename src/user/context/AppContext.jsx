import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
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
  BANKS_CONFIG,
  makeBankBannerSvg,
} from '../../shared/helpers';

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

  // Overlays & Modals State
  const [spinnerVisible, setSpinnerVisible] = useState(false);
  const [popup, setPopup] = useState({ open: false, title: '', message: '', type: 'success', onClose: null });
  const [customerCareOpen, setCustomerCareOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [firstVideoOpen, setFirstVideoOpen] = useState(false);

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

  // Brand & Title update
  const brandName = settings.app_name || DEFAULT_BRAND_NAME;
  const appLogo = settings.app_logo || DEFAULT_USER_AVATAR;

  useEffect(() => {
    document.title = `${brandName} - Secure App`;
  }, [brandName]);

  // Load Tawk.to Live Chat dynamically if enabled
  useEffect(() => {
    const enabled = settings.app_live_chat_enabled !== 'false';
    if (!enabled) return;
    if (document.getElementById('tawk-embed-script')) return;

    const propertyId = settings.app_tawk_property_id || '6ad046232c757534c7c45418/1k4up3vl9';
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();
    window.Tawk_API.onLoad = () => window.Tawk_API.hideWidget?.();
    window.Tawk_API.onChatMinimized = () => window.Tawk_API.hideWidget?.();

    const s = document.createElement('script');
    s.id = 'tawk-embed-script';
    s.async = true;
    s.src = `https://embed.tawk.to/${propertyId}`;
    s.charset = 'UTF-8';
    s.setAttribute('crossorigin', '*');
    document.body.appendChild(s);
  }, [settings.app_live_chat_enabled, settings.app_tawk_property_id]);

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

  // Show Help Video popup ONLY ONCE per login/registration session
  useEffect(() => {
    if (!loggedPhone || activePage !== 'home-page') return;
    const key = 'login_video_shown_' + loggedPhone;
    if (localStorage.getItem(key) !== 'true') {
      localStorage.setItem(key, 'true');
      const timer = setTimeout(() => setFirstVideoOpen(true), 400);
      return () => clearTimeout(timer);
    }
  }, [loggedPhone, activePage]);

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
    if (loggedPhone) {
      localStorage.removeItem('login_video_shown_' + loggedPhone);
      localStorage.removeItem('first_video_shown_' + loggedPhone);
    }
    localStorage.removeItem('logged_user_phone');
    localStorage.removeItem('active_app_page');
    setLoggedPhone('');
    setCurrentUser(null);
    setUserLoans([]);
    navigate('login-page');
  }, [navigate, loggedPhone]);

  const selectBankAndNavigate = useCallback(
    (bankName, pageId = 'apply-page') => {
      setSelectedBank(bankName);
      localStorage.setItem('selected_bank_name', bankName);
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
    const enabled = settings.app_live_chat_enabled !== 'false';
    if (!enabled) {
      showPopup(
        'লাইভ চ্যাট অফলাইন',
        'বর্তমানে লাইভ চ্যাট সাময়িকভাবে বন্ধ আছে। অনুগ্রহ করে হোয়াটসঅ্যাপে মেসেজ দিন।',
        'error'
      );
      return;
    }
    if (window.Tawk_API && typeof window.Tawk_API.maximize === 'function') {
      window.Tawk_API.showWidget?.();
      window.Tawk_API.maximize();
    } else if (settings.app_live_chat_url) {
      window.open(settings.app_live_chat_url, '_blank');
    } else {
      showPopup('অপেক্ষা করুন', 'লাইভ চ্যাট লোড হচ্ছে, দয়া করে কয়েক সেকেন্ড অপেক্ষা করুন।', 'info');
    }
  }, [settings.app_live_chat_enabled, settings.app_live_chat_url, showPopup]);

  const getBankItems = useMemo(() => {
    return BANKS_CONFIG.map((b) => ({
      key: b.key,
      logo: settings['bank_' + b.key] || makeBankBannerSvg(b.code, b.c1, b.c2),
      name: settings['bank_name_' + b.key] || b.bn,
    }));
  }, [settings]);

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
    changeAppLanguage,
    currentLoan,
    updateCurrentLoan,
    selectedBank,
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
    firstVideoOpen,
    setFirstVideoOpen,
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
