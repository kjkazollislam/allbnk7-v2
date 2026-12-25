import React, { useState, useEffect, useMemo } from 'react';
import { useAdmin } from '../context/AdminContext';
import LoanCard from '../components/LoanCard';

const ITEMS_PER_PAGE = 12;

export default function SavingsTab() {
  const { loans, savingsFilterInit, openConfirm, openAlert, firebaseAdminOps } = useAdmin();

  const [statusFilter, setStatusFilter] = useState(savingsFilterInit || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    setStatusFilter(savingsFilterInit || 'all');
    setCurrentPage(1);
  }, [savingsFilterInit]);

  const filteredSavings = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return loans.filter((l) => {
      if (l.type !== 'SAVINGS') return false;
      const nameMatch = l.name && l.name.toLowerCase().includes(q);
      const phoneMatch =
        (l.phone && String(l.phone).includes(q)) ||
        (l.userPhone && String(l.userPhone).includes(q));
      const trxMatch = l.trx && String(l.trx).toLowerCase().includes(q);
      const amountMatch = l.amount && String(l.amount).includes(q);
      const matchesQuery = !q || nameMatch || phoneMatch || trxMatch || amountMatch;
      const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [loans, searchQuery, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredSavings.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const pageData = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredSavings.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredSavings, safePage]);

  const toggleOne = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const allOnPageSelected = pageData.length > 0 && pageData.every((l) => selectedIds.includes(l.id));

  const toggleAll = (checked) => {
    if (checked) {
      setSelectedIds(pageData.map((l) => l.id));
    } else {
      setSelectedIds([]);
    }
  };

  const deleteSelected = () => {
    if (selectedIds.length === 0) {
      openAlert('সতর্কতা', 'কোনো সঞ্চয় জমা সিলেক্ট করা হয়নি!', 'info');
      return;
    }
    openConfirm(
      'ডিলিট কনফার্ম',
      `আপনি কি সিলেক্ট করা ${selectedIds.length} টি সঞ্চয় জমার আবেদন ডিলিট করতে চান?`,
      async () => {
        try {
          for (const id of selectedIds) {
            await firebaseAdminOps.deleteLoan(id);
          }
          setSelectedIds([]);
          openAlert('সফল', 'সিলেক্টেড সঞ্চয় জমা মুছে ফেলা হয়েছে।', 'success');
        } catch {
          openAlert('ত্রুটি!', 'ডিলিট করতে সমস্যা হয়েছে।', 'error');
        }
      }
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col lg:flex-row justify-between lg:items-center border-b border-slate-700 pb-4 gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">সঞ্চয় জমা আবেদন (SAVINGS)</h2>
          <p className="text-xs text-slate-400">
            মাসিক ৪.৫% মুনাফার সঞ্চয় আবেদনসমূহ যাচাই, ফিল্টার এবং অনুমোদন/বাতিল করুন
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
            <option value="all">সব সঞ্চয় জমা</option>
            <option value="পেন্ডিং">পেন্ডিং</option>
            <option value="এপ্রুভড">এপ্রুভড</option>
            <option value="বাতিল">বাতিল</option>
          </select>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="সার্চ (নাম/নম্বর/TRX/টাকা)..."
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
          সকল সঞ্চয় জমা সিলেক্ট করুন
        </label>
        <button
          type="button"
          onClick={deleteSelected}
          className="w-full sm:w-auto bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/20 px-4 py-2 rounded-xl text-xs font-bold transition-colors shadow-sm"
        >
          <i className="bx bx-trash" /> সিলেক্টেড ডিলিট করুন
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 w-full">
        {pageData.length === 0 ? (
          <div className="col-span-full p-8 text-center text-slate-500 text-sm bg-slate-900 rounded-xl border border-slate-800">
            কোনো সঞ্চয় জমার আবেদন নেই
          </div>
        ) : (
          pageData.map((loan) => (
            <LoanCard
              key={loan.id}
              loan={loan}
              checked={selectedIds.includes(loan.id)}
              onToggle={toggleOne}
            />
          ))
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
