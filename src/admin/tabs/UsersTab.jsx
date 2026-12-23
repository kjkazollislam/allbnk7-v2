import React, { useState, useEffect, useMemo } from 'react';
import { useAdmin } from '../context/AdminContext';
import { calculateUserBalance } from '../../shared/helpers';

const ITEMS_PER_PAGE = 12;

export default function UsersTab() {
  const {
    users,
    loans,
    settings,
    userFilterInit,
    openConfirm,
    openAlert,
    setNidViewer,
    firebaseAdminOps,
    pushUserNotification,
  } = useAdmin();

  const [statusFilter, setStatusFilter] = useState(userFilterInit || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);
  const [balanceInputs, setBalanceInputs] = useState({});

  useEffect(() => {
    setStatusFilter(userFilterInit || 'all');
    setCurrentPage(1);
  }, [userFilterInit]);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return users.filter((u) => {
      const nameMatch = u.name && u.name.toLowerCase().includes(q);
      const phoneMatch = u.phone && String(u.phone).includes(q);
      const matchesQuery = !q || nameMatch || phoneMatch;
      let matchesStatus = true;
      if (statusFilter === 'verified') matchesStatus = u.verified === true;
      if (statusFilter === 'unverified') matchesStatus = !u.verified;
      return matchesQuery && matchesStatus;
    });
  }, [users, searchQuery, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const pageData = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredUsers.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredUsers, safePage]);

  const toggleOne = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const allOnPageSelected = pageData.length > 0 && pageData.every((u) => selectedIds.includes(u.id));

  const toggleAll = (checked) => {
    if (checked) {
      setSelectedIds(pageData.map((u) => u.id));
    } else {
      setSelectedIds([]);
    }
  };

  const deleteSelectedUsers = () => {
    if (selectedIds.length === 0) {
      openAlert('সতর্কতা', 'কোনো ইউজার সিলেক্ট করা হয়নি!', 'info');
      return;
    }
    openConfirm(
      'ডিলিট কনফার্ম',
      `আপনি কি সিলেক্ট করা ${selectedIds.length} জন ইউজারকে ডিলিট করতে চান?`,
      async () => {
        try {
          for (const id of selectedIds) {
            await firebaseAdminOps.deleteUser(id);
          }
          setSelectedIds([]);
          openAlert('সফল', 'সিলেক্টেড ইউজারদের মুছে ফেলা হয়েছে।', 'success');
        } catch {
          openAlert('ত্রুটি!', 'ডিলিট করা যায়নি।', 'error');
        }
      }
    );
  };

  const adjustUserBalance = async (user, action) => {
    const amount = parseInt(balanceInputs[user.id] || '0', 10);
    if (!amount || amount <= 0) {
      openAlert('সতর্কতা', 'অনুগ্রহ করে সঠিক টাকার পরিমাণ লিখুন।', 'error');
      return;
    }
    const currentManual = user.manualBalance ? Number(user.manualBalance) : 0;
    const newManual = action === 'add' ? currentManual + amount : currentManual - amount;

    try {
      await firebaseAdminOps.updateUser(user.id, { manualBalance: newManual });
      setBalanceInputs((prev) => ({ ...prev, [user.id]: '' }));
      const actionText =
        action === 'add' ? `৳ ${amount} ব্যালেন্স যোগ (+) করা হয়েছে` : `৳ ${amount} ব্যালেন্স কেটে নেওয়া (-) হয়েছে`;
      openAlert('ব্যালেন্স আপডেট সফল!', `${user.name}-এর একাউন্টে ${actionText}।`, 'success');
    } catch {
      openAlert('ত্রুটি!', 'ব্যালেন্স আপডেট করা যায়নি।', 'error');
    }
  };

  const handleVerify = (user) => {
    const safeName = user.name || 'অজানা ইউজার';
    openConfirm(
      'প্রোফাইল ভেরিফাই কনফার্ম করুন',
      `আপনি কি নিশ্চিত যে ইউজার "${safeName}" এর একাউন্টটি ১০০% ভেরিফাইড (Verified) হিসাবে সেভ করতে চান?`,
      async () => {
        try {
          await firebaseAdminOps.updateUser(user.id, { verified: true });
          await pushUserNotification(
            'প্রোফাইল ভেরিফাইড ✅',
            `অভিনন্দন ${safeName}! আপনার এনআইডি ও প্রোফাইল সফলভাবে ভেরিফাইড হয়েছে।`,
            user.phone || 'ALL'
          );
          openAlert('ভেরিফাইড সফল!', 'ইউজার প্রোফাইল সফলভাবে ভেরিফাইড করা হয়েছে!', 'success');
        } catch {
          openAlert('ত্রুটি!', 'ভেরিফাই করা যায়নি।', 'error');
        }
      }
    );
  };

  const handleUnverify = (user) => {
    const safeName = user.name || 'অজানা ইউজার';
    openConfirm(
      'আন-ভেরিফাই কনফার্ম করুন',
      `আপনি কি নিশ্চিত যে ইউজার "${safeName}" এর ভেরিফাইড স্ট্যাটাস বাতিল করে আনভেরিফাইড করতে চান?`,
      async () => {
        try {
          await firebaseAdminOps.updateUser(user.id, { verified: false });
          openAlert('সম্পন্ন!', 'ইউজার প্রোফাইল আনভেরিফাইড করা হয়েছে।', 'info');
        } catch {
          openAlert('ত্রুটি!', 'পরিবর্তন করা যায়নি।', 'error');
        }
      }
    );
  };

  const handleDeleteUser = (user) => {
    const safeName = user.name || 'অজানা ইউজার';
    openConfirm(
      'ইউজার ডিলিট কনফার্ম করুন',
      `আপনি কি নিশ্চিত যে ইউজার "${safeName}" এর একাউন্টটি স্থায়ীভাবে মুছে ফেলতে চান?`,
      async () => {
        try {
          await firebaseAdminOps.deleteUser(user.id);
          openAlert('ডিলিট সফল!', `ইউজার "${safeName}" সফলভাবে মুছে ফেলা হয়েছে!`, 'success');
        } catch {
          openAlert('ত্রুটি!', 'ডিলিট করা যায়নি।', 'error');
        }
      }
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col lg:flex-row justify-between lg:items-center border-b border-slate-700 pb-4 gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">ইউজার ও এনআইডি ভেরিফিকেশন</h2>
          <p className="text-xs text-slate-400">
            ইউজারদের প্রোফাইল ছবি, এনআইডি ডকুমেন্ট, পাসওয়ার্ড দেখুন এবং ভেরিফাই/আন-ভেরিফাই করুন
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-2 w-full lg:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full sm:w-auto bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-primary-500"
          >
            <option value="all">সব ইউজার</option>
            <option value="verified">ভেরিফাইড</option>
            <option value="unverified">আনভেরিফাইড</option>
          </select>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="সার্চ করুন (নাম/নাম্বার)..."
            className="w-full sm:w-64 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-primary-500"
          />
        </div>
      </div>

      <div className="bg-admin-card p-4 rounded-xl border border-slate-700 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-sm">
        <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-300 font-bold hover:text-white transition-colors">
          <input
            type="checkbox"
            checked={allOnPageSelected}
            onChange={(e) => toggleAll(e.target.checked)}
            className="w-5 h-5 accent-primary-500 rounded"
          />
          সকল ইউজার সিলেক্ট করুন
        </label>
        <button
          type="button"
          onClick={deleteSelectedUsers}
          className="w-full sm:w-auto bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/20 px-4 py-2 rounded-xl text-xs font-bold transition-colors flex justify-center items-center gap-2 shadow-sm"
        >
          <i className="bx bx-trash" /> সিলেক্টেড ডিলিট করুন
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 w-full">
        {pageData.length === 0 ? (
          <div className="col-span-full p-8 text-center text-slate-500 text-sm bg-slate-900 rounded-xl border border-slate-800">
            কোন ইউজার নেই
          </div>
        ) : (
          pageData.map((user) => {
            const initial = user.name ? user.name.charAt(0).toUpperCase() : 'U';
            const safeName = user.name || 'অজানা ইউজার';
            const userBal = calculateUserBalance(loans, user, settings.app_loan_fee || '500');

            return (
              <div
                key={user.id}
                className="bg-admin-card border border-slate-700 rounded-2xl p-5 flex flex-col items-center relative shadow-md hover:border-slate-500 transition-colors text-center"
              >
                <div className="absolute top-4 left-4">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(user.id)}
                    onChange={() => toggleOne(user.id)}
                    className="w-5 h-5 cursor-pointer accent-primary-500 rounded"
                  />
                </div>

                {user.profilePic ? (
                  <img
                    onClick={() => setNidViewer({ open: true, url: user.profilePic, title: `${safeName} - প্রোফাইল ছবি` })}
                    src={user.profilePic}
                    className="w-16 h-16 rounded-full object-cover mb-3 shadow-lg ring-4 ring-primary-700/30 cursor-pointer"
                    alt="Avatar"
                  />
                ) : (
                  <div className="w-16 h-16 bg-gradient-to-tr from-primary-700 to-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-black mb-3 shadow-lg ring-4 ring-primary-700/20">
                    {initial}
                  </div>
                )}

                <h4 className="text-white font-bold text-sm mb-1 leading-tight">{safeName}</h4>
                <p className="text-slate-300 font-mono text-[11px] mb-2 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
                  {user.phone || 'N/A'}
                </p>

                <div className="w-full bg-slate-900 rounded-xl p-2.5 mb-3 flex justify-between items-center text-xs border border-slate-800">
                  <div className="text-center w-1/2 border-r border-slate-700">
                    <span className="block text-slate-500 text-[9px] uppercase font-bold mb-0.5">পাসওয়ার্ড</span>
                    <span className="text-amber-300 font-mono font-bold text-[11px] select-all">
                      {user.pass || 'N/A'}
                    </span>
                  </div>
                  <div className="text-center w-1/2 px-1">
                    <span className="block text-slate-500 text-[9px] uppercase font-bold mb-0.5">স্ট্যাটাস</span>
                    {user.verified ? (
                      <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-[10px] font-bold flex items-center justify-center gap-1">
                        <i className="bx bx-check-circle" /> ভেরিফাইড
                      </span>
                    ) : (
                      <span className="bg-amber-500/10 text-amber-400 px-3 py-1 rounded-full text-[10px] font-bold flex items-center justify-center gap-1">
                        <i className="bx bx-time" /> আনভেরিফাইড
                      </span>
                    )}
                  </div>
                </div>

                {(user.nidFront || user.nidBack) && (
                  <div className="w-full bg-slate-900/90 border border-slate-800 p-2 rounded-xl mb-3">
                    <span className="block text-[10px] text-slate-400 font-bold mb-1.5">
                      <i className="bx bx-id-card text-primary-400" /> প্রোফাইল NID ডকুমেন্ট:
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {user.nidFront ? (
                        <img
                          onClick={() => setNidViewer({ open: true, url: user.nidFront, title: `${safeName} - NID সামনের ছবি` })}
                          src={user.nidFront}
                          className="w-full h-12 object-cover rounded border border-slate-700 cursor-pointer hover:opacity-80"
                          alt="NID Front"
                        />
                      ) : (
                        <span className="text-[9px] text-slate-500 flex items-center justify-center border border-slate-800 rounded h-12">
                          N/A
                        </span>
                      )}
                      {user.nidBack ? (
                        <img
                          onClick={() => setNidViewer({ open: true, url: user.nidBack, title: `${safeName} - NID পেছনের ছবি` })}
                          src={user.nidBack}
                          className="w-full h-12 object-cover rounded border border-slate-700 cursor-pointer hover:opacity-80"
                          alt="NID Back"
                        />
                      ) : (
                        <span className="text-[9px] text-slate-500 flex items-center justify-center border border-slate-800 rounded h-12">
                          N/A
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div className="w-full bg-slate-900/90 border border-slate-800 p-3 rounded-xl mb-3 text-left">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] text-slate-400 font-bold">বর্তমান ব্যালেন্স:</span>
                    <span className="text-sm font-black text-emerald-400">৳ {userBal.toLocaleString('bn-BD')}</span>
                  </div>
                  <input
                    type="number"
                    value={balanceInputs[user.id] || ''}
                    onChange={(e) => setBalanceInputs((prev) => ({ ...prev, [user.id]: e.target.value }))}
                    placeholder="টাকার পরিমাণ লিখুন (৳)"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white outline-none focus:border-primary-500 mb-2"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => adjustUserBalance(user, 'add')}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white py-1.5 rounded-lg text-[11px] font-bold transition-colors flex items-center justify-center gap-1"
                    >
                      <i className="bx bx-plus-circle" /> + অ্যাড করুন
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustUserBalance(user, 'sub')}
                      className="bg-red-600 hover:bg-red-500 text-white py-1.5 rounded-lg text-[11px] font-bold transition-colors flex items-center justify-center gap-1"
                    >
                      <i className="bx bx-minus-circle" /> - মাইনাস করুন
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full mt-auto">
                  {!user.verified ? (
                    <button
                      type="button"
                      onClick={() => handleVerify(user)}
                      className="flex-1 bg-emerald-500/10 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/20 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1"
                    >
                      <i className="bx bx-check" /> ভেরিফাই
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleUnverify(user)}
                      className="flex-1 bg-amber-500/10 hover:bg-amber-600 text-amber-400 hover:text-white border border-amber-500/20 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1"
                    >
                      <i className="bx bx-x" /> আন-ভেরিফাই
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDeleteUser(user)}
                    className="flex-1 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/20 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1"
                  >
                    <i className="bx bx-trash text-sm" /> ডিলিট
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex flex-wrap justify-center items-center gap-2 p-4 text-sm w-full mt-4">
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => setCurrentPage(safePage - 1)}
            className={
              safePage === 1
                ? 'px-3 py-1.5 bg-slate-800 text-slate-500 rounded cursor-not-allowed text-xs'
                : 'px-3 py-1.5 bg-slate-700 hover:bg-primary-600 text-white rounded transition-colors text-xs'
            }
          >
            &laquo; Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((p) => Math.abs(p - safePage) <= 1)
            .map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setCurrentPage(p)}
                className={
                  p === safePage
                    ? 'px-3 py-1.5 bg-primary-700 text-white font-bold rounded shadow-md text-xs'
                    : 'px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded transition-colors text-xs'
                }
              >
                {p}
              </button>
            ))}
          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage(safePage + 1)}
            className={
              safePage === totalPages
                ? 'px-3 py-1.5 bg-slate-800 text-slate-500 rounded cursor-not-allowed text-xs'
                : 'px-3 py-1.5 bg-slate-700 hover:bg-primary-600 text-white rounded transition-colors text-xs'
            }
          >
            Next &raquo;
          </button>
        </div>
      )}
    </div>
  );
}
