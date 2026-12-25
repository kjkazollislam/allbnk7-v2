import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  db,
  auth,
  ADMIN_UID,
  ref,
  set,
  update,
  remove,
  onValue,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updatePassword,
} from '../../shared/firebase';
import { DEFAULT_BRAND_NAME } from '../../shared/helpers';

const IMGBB_API_KEY = 'bdba6392f8cb6fb59e322b51c95580eb';

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const [adminUser, setAdminUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  const [settings, setSettings] = useState({});
  const [loans, setLoans] = useState([]);
  const [users, setUsers] = useState([]);
  const [bannedIps, setBannedIps] = useState({});

  const [activeTab, setActiveTab] = useState('dashboard');
  const [loanFilterInit, setLoanFilterInit] = useState('all');
  const [cashoutFilterInit, setCashoutFilterInit] = useState('all');
  const [savingsFilterInit, setSavingsFilterInit] = useState('all');
  const [userFilterInit, setUserFilterInit] = useState('all');

  const [deviceLogs, setDeviceLogs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('device_login_logs') || '[]');
    } catch {
      return [];
    }
  });
  const [clientIp, setClientIp] = useState('Unknown IP');

  // Modals State
  const [modal, setModal] = useState({
    open: false,
    title: '',
    message: '',
    type: 'info',
    isConfirm: false,
    onConfirm: null,
  });
  const [nidViewer, setNidViewer] = useState({ open: false, url: '', title: '' });
  const [editLoanModal, setEditLoanModal] = useState({ open: false, loan: null });

  // Fetch Admin IP once
  useEffect(() => {
    fetch('https://api.ipify.org?format=json')
      .then((r) => r.json())
      .then((d) => {
        if (d?.ip) setClientIp(d.ip);
      })
      .catch(() => {});
  }, []);

  // Strict Firebase Auth + Admin UID Lock
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        if (user.uid !== ADMIN_UID) {
          signOut(auth);
          setAdminUser(null);
          setAuthReady(true);
          return;
        }
        setAdminUser(user);
      } else {
        setAdminUser(null);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  // Attach Realtime Listeners ONLY when Admin is authenticated
  useEffect(() => {
    if (!adminUser) return;

    const unsubSettings = onValue(ref(db, 'settings'), (snap) => {
      setSettings(snap.val() || {});
    });

    const unsubLoans = onValue(ref(db, 'loans'), (snap) => {
      const val = snap.val();
      if (val) {
        const list = Object.values(val).sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0));
        setLoans(list);
      } else {
        setLoans([]);
      }
    });

    const unsubUsers = onValue(ref(db, 'users'), (snap) => {
      const val = snap.val();
      if (val) {
        const list = Object.values(val).sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0));
        setUsers(list);
      } else {
        setUsers([]);
      }
    });

    const unsubBanned = onValue(ref(db, 'banned_ips'), (snap) => {
      setBannedIps(snap.val() || {});
    });

    return () => {
      unsubSettings();
      unsubLoans();
      unsubUsers();
      unsubBanned();
    };
  }, [adminUser]);

  const brandName = settings.app_name || DEFAULT_BRAND_NAME;

  useEffect(() => {
    document.title = `${brandName} - এডমিন কন্ট্রোল প্যানেল`;
  }, [brandName]);

  const openAlert = useCallback((title, message, type = 'info') => {
    setModal({ open: true, title, message, type, isConfirm: false, onConfirm: null });
  }, []);

  const openConfirm = useCallback((title, message, onConfirm) => {
    setModal({ open: true, title, message, type: 'confirm', isConfirm: true, onConfirm });
  }, []);

  const closeModal = useCallback(() => {
    setModal((prev) => ({ ...prev, open: false, onConfirm: null }));
  }, []);

  const logDeviceLogin = useCallback(
    (status) => {
      const time = new Date().toLocaleString('bn-BD');
      const ua = navigator.userAgent;
      let device = 'Unknown Device';
      if (ua.includes('Windows')) device = 'Windows PC';
      else if (ua.includes('Android')) device = 'Android Mobile';
      else if (ua.includes('iPhone')) device = 'iPhone (iOS)';
      else if (ua.includes('Mac')) device = 'Mac OS';
      else device = ua.substring(0, 30) + '...';

      setDeviceLogs((prev) => {
        const next = [{ time, ip: clientIp, device, status }, ...prev].slice(0, 8);
        try {
          localStorage.setItem('device_login_logs', JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [clientIp]
  );

  const loginAdmin = async (emailInput, password) => {
    const loginEmail = emailInput.includes('@') ? emailInput : `${emailInput}@allbnk7.com`;
    const cred = await signInWithEmailAndPassword(auth, loginEmail, password);
    if (cred.user.uid !== ADMIN_UID) {
      await signOut(auth);
      throw new Error('UNAUTHORIZED_UID');
    }
    logDeviceLogin('Success');
    openAlert('লগইন সফল!', 'স্বাগতম, এডমিন কন্ট্রোল প্যানেলে আপনাকে স্বাগতম।', 'success');
  };

  const logoutAdmin = async () => {
    try {
      await signOut(auth);
    } catch {}
  };

  const changeAdminPassword = async (newPass) => {
    if (!auth.currentUser) {
      openAlert('সতর্কতা', 'পাসওয়ার্ড পরিবর্তন করতে প্রথমে লগইন করুন।', 'error');
      return false;
    }
    await updatePassword(auth.currentUser, newPass);
    return true;
  };

  const saveSetting = useCallback(async (key, value) => {
    await set(ref(db, `settings/${key}`), value);
  }, []);

  const pushUserNotification = useCallback(
    async (title, message, targetPhone = 'ALL') => {
      let notifs = [];
      try {
        const raw = settings.user_notifications;
        if (raw) {
          notifs = typeof raw === 'string' ? JSON.parse(raw) : raw;
          if (!Array.isArray(notifs)) notifs = [];
        }
      } catch {
        notifs = [];
      }

      const newNotif = {
        id: Date.now(),
        title,
        message,
        target: targetPhone || 'ALL',
        time: new Date().toLocaleString('bn-BD'),
      };

      const next = [newNotif, ...notifs].slice(0, 30);
      await saveSetting('user_notifications', JSON.stringify(next));
    },
    [settings.user_notifications, saveSetting]
  );

  const uploadToImgBB = useCallback(
    async (file) => {
      if (!file) return null;
      const formData = new FormData();
      formData.append('key', IMGBB_API_KEY);
      formData.append('image', file);

      openAlert('অপেক্ষা করুন...', 'ছবি ক্লাউডে আপলোড হচ্ছে। দয়া করে অপেক্ষা করুন।', 'info');

      try {
        const res = await fetch('https://api.imgbb.com/1/upload', {
          method: 'POST',
          body: formData,
        });
        const data = await res.json();
        if (data.success) {
          return data.data.url;
        }
        openAlert('আপলোড ব্যর্থ!', data.error?.message || 'ছবি আপলোড করা যায়নি।', 'error');
        return null;
      } catch {
        openAlert('সার্ভার এরর!', 'সার্ভারে কানেক্ট করতে সমস্যা হচ্ছে।', 'error');
        return null;
      }
    },
    [openAlert]
  );

  const switchTab = useCallback((tabId) => {
    setActiveTab(tabId);
    window.scrollTo(0, 0);
  }, []);

  const switchTabWithFilter = useCallback((tabId, filterVal = 'all') => {
    if (tabId === 'loan-apply') setLoanFilterInit(filterVal);
    if (tabId === 'cashouts') setCashoutFilterInit(filterVal);
    if (tabId === 'savings') setSavingsFilterInit(filterVal);
    if (tabId === 'users') setUserFilterInit(filterVal);
    setActiveTab(tabId);
    window.scrollTo(0, 0);
  }, []);

  const firebaseAdminOps = useMemo(
    () => ({
      updateLoan: (id, data) => update(ref(db, `loans/${id}`), data),
      deleteLoan: (id) => remove(ref(db, `loans/${id}`)),
      updateUser: (id, data) => update(ref(db, `users/${id}`), data),
      deleteUser: (id) => remove(ref(db, `users/${id}`)),
      unbanDevice: (devId) => remove(ref(db, `banned_ips/${devId}`)),
    }),
    []
  );

  const pendingLoansCount = useMemo(
    () => loans.filter((l) => l.status === 'পেন্ডিং' && (!l.type || l.type === 'LOAN')).length,
    [loans]
  );
  const pendingCashoutsCount = useMemo(
    () => loans.filter((l) => l.status === 'পেন্ডিং' && l.type === 'CASHOUT').length,
    [loans]
  );
  const pendingSavingsCount = useMemo(
    () => loans.filter((l) => l.status === 'পেন্ডিং' && l.type === 'SAVINGS').length,
    [loans]
  );

  const value = {
    adminUser,
    authReady,
    brandName,
    settings,
    loans,
    users,
    bannedIps,
    deviceLogs,
    activeTab,
    switchTab,
    switchTabWithFilter,
    loanFilterInit,
    cashoutFilterInit,
    savingsFilterInit,
    userFilterInit,
    pendingLoansCount,
    pendingCashoutsCount,
    pendingSavingsCount,
    modal,
    openAlert,
    openConfirm,
    closeModal,
    nidViewer,
    setNidViewer,
    editLoanModal,
    setEditLoanModal,
    loginAdmin,
    logoutAdmin,
    logDeviceLogin,
    changeAdminPassword,
    saveSetting,
    pushUserNotification,
    uploadToImgBB,
    firebaseAdminOps,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used inside AdminProvider');
  return ctx;
}
