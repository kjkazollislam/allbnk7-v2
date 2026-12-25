import React, { useState, useMemo } from 'react';
import { useAdmin } from '../context/AdminContext';
import LoanCard from '../components/LoanCard';
import { parseAmountToNumber } from '../../shared/helpers';

export default function DashboardTab() {
  const { brandName, loans, users, deviceLogs, switchTabWithFilter } = useAdmin();
  const [searchQuery, setSearchQuery] = useState('');

  const stats = useMemo(() => {
    const pendingLoans = loans.filter((l) => l.status === 'পেন্ডিং' && (!l.type || l.type === 'LOAN'));
    const pendingCashouts = loans.filter((l) => l.status === 'পেন্ডিং' && l.type === 'CASHOUT');
    const pendingSavings = loans.filter((l) => l.status === 'পেন্ডিং' && l.type === 'SAVINGS');
    const approvedLoans = loans.filter((l) => l.status === 'এপ্রুভড' && (!l.type || l.type === 'LOAN'));
    const totalCashouts = loans.filter((l) => l.type === 'CASHOUT');
    const totalSavings = loans.filter((l) => l.type === 'SAVINGS');

    let totalLoanFee = 0;
    let totalCashoutAmount = 0;
    let totalSavingsAmount = 0;

    loans.forEach((l) => {
      if (l.type === 'CASHOUT') {
        if (l.amount) totalCashoutAmount += parseAmountToNumber(l.amount);
      } else if (l.type === 'SAVINGS') {
        if (l.amount) totalSavingsAmount += parseAmountToNumber(l.amount);
      } else {
        if (l.depositFee) totalLoanFee += parseAmountToNumber(l.depositFee);
      }
    });

    return {
      totalUsers: users.length,
      pendingLoans: pendingLoans.length,
      pendingCashouts: pendingCashouts.length,
      pendingSavings: pendingSavings.length,
      approvedLoans: approvedLoans.length,
      totalLoanFee,
      totalCashoutCount: totalCashouts.length,
      totalCashoutAmount,
      totalSavingsCount: totalSavings.length,
      totalSavingsAmount,
    };
  }, [loans, users]);

  const searchResults = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return [];
    return loans.filter((l) => {
      const nameMatch = l.name && l.name.toLowerCase().includes(q);
      const phoneMatch =
        (l.phone && String(l.phone).includes(q)) ||
        (l.userPhone && String(l.userPhone).includes(q));
      const trxMatch = l.trx && String(l.trx).toLowerCase().includes(q);
      const reasonMatch = l.reason && l.reason.toLowerCase().includes(q);
      return nameMatch || phoneMatch || trxMatch || reasonMatch;
    });
  }, [loans, searchQuery]);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center border-b border-slate-700 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">ড্যাশবোর্ড সামারি</h2>
          <p className="text-xs text-slate-400">{brandName} এর সার্বিক রিয়েলটাইম অবস্থা</p>
        </div>
        <span className="hidden sm:flex bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold items-center gap-1.5">
          <i className="bx bx-radio-circle-marked text-lg animate-pulse" /> ফায়ারবেস লাইভ সিঙ্ক
        </span>
      </div>

      {/* Global Search */}
      <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-primary-700/50 w-full relative z-10 shadow-[0_0_15px_rgba(5,150,105,0.22)]">
        <h3 className="font-bold text-base text-white mb-3 flex items-center gap-2">
          <i className="bx bx-search-alt text-primary-500 text-xl" /> গ্লোবাল সার্চ (ইউজারের ফুল হিস্টোরি, লোন, সঞ্চয় ও TrxID)
        </h3>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ইউজারের নাম, মোবাইল নাম্বার, লোন রিজন বা TrxID লিখে সার্চ করুন..."
          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-primary-500 transition-colors"
        />

        {searchQuery.trim().length > 0 && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto pr-2 admin-scroll">
            {searchResults.length > 0 ? (
              searchResults.map((l) => <LoanCard key={l.id} loan={l} />)
            ) : (
              <div className="col-span-full p-4 text-center text-slate-500 text-sm bg-slate-900 rounded-xl border border-slate-800">
                কোনো রেকর্ড পাওয়া যায়নি
              </div>
            )}
          </div>
        )}
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 gap-3 sm:gap-4 w-full">
        <div
          onClick={() => switchTabWithFilter('users', 'all')}
          className="bg-admin-card p-4 sm:p-5 rounded-2xl border border-slate-700 cursor-pointer hover:border-blue-500/50 hover:bg-slate-800/80 transition-all shadow-sm active:scale-95 flex flex-col justify-between h-full"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-[10px] sm:text-xs font-bold text-slate-400">মোট ইউজার</span>
            <div className="p-1.5 sm:p-2 bg-blue-500/10 text-blue-400 rounded-lg">
              <i className="bx bx-user text-lg sm:text-xl" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white">{stats.totalUsers}</h3>
        </div>

        <div
          onClick={() => switchTabWithFilter('loan-apply', 'পেন্ডিং')}
          className="bg-admin-card p-4 sm:p-5 rounded-2xl border border-slate-700 cursor-pointer hover:border-amber-500/50 hover:bg-slate-800/80 transition-all shadow-sm active:scale-95 flex flex-col justify-between h-full"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-[10px] sm:text-xs font-bold text-slate-400">পেন্ডিং লোন</span>
            <div className="p-1.5 sm:p-2 bg-amber-500/10 text-amber-400 rounded-lg">
              <i className="bx bx-time text-lg sm:text-xl" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-amber-400">{stats.pendingLoans}</h3>
        </div>

        <div
          onClick={() => switchTabWithFilter('cashouts', 'পেন্ডিং')}
          className="bg-admin-card p-4 sm:p-5 rounded-2xl border border-slate-700 cursor-pointer hover:border-purple-500/50 hover:bg-slate-800/80 transition-all shadow-sm active:scale-95 flex flex-col justify-between h-full"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-[10px] sm:text-xs font-bold text-slate-400">পেন্ডিং উইথড্র</span>
            <div className="p-1.5 sm:p-2 bg-purple-500/10 text-purple-400 rounded-lg">
              <i className="bx bx-up-arrow-circle text-lg sm:text-xl" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-purple-400">{stats.pendingCashouts}</h3>
        </div>

        <div
          onClick={() => switchTabWithFilter('savings', 'পেন্ডিং')}
          className="bg-admin-card p-4 sm:p-5 rounded-2xl border border-slate-700 cursor-pointer hover:border-emerald-500/50 hover:bg-slate-800/80 transition-all shadow-sm active:scale-95 flex flex-col justify-between h-full"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-[10px] sm:text-xs font-bold text-slate-400">পেন্ডিং সঞ্চয় জমা</span>
            <div className="p-1.5 sm:p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <i className="bx bx-trending-up text-lg sm:text-xl" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-emerald-400">{stats.pendingSavings}</h3>
        </div>

        <div
          onClick={() => switchTabWithFilter('loan-apply', 'এপ্রুভড')}
          className="bg-admin-card p-4 sm:p-5 rounded-2xl border border-slate-700 cursor-pointer hover:border-emerald-500/50 hover:bg-slate-800/80 transition-all shadow-sm active:scale-95 flex flex-col justify-between h-full"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-[10px] sm:text-xs font-bold text-slate-400">এপ্রুভকৃত আবেদন</span>
            <div className="p-1.5 sm:p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <i className="bx bx-check-double text-lg sm:text-xl" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-emerald-400">{stats.approvedLoans}</h3>
        </div>

        <div
          onClick={() => switchTabWithFilter('loan-apply', 'all')}
          className="bg-admin-card p-4 sm:p-5 rounded-2xl border border-slate-700 cursor-pointer hover:border-blue-500/50 hover:bg-slate-800/80 transition-all shadow-sm active:scale-95 flex flex-col justify-between h-full"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-[10px] sm:text-xs font-bold text-slate-400">মোট লোন ফি</span>
            <div className="p-1.5 sm:p-2 bg-blue-500/10 text-blue-400 rounded-lg">
              <i className="bx bx-money text-lg sm:text-xl" />
            </div>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-blue-400">
            ৳ {stats.totalLoanFee.toLocaleString('bn-BD')}
          </h3>
        </div>

        <div
          onClick={() => switchTabWithFilter('cashouts', 'all')}
          className="bg-admin-card p-4 sm:p-5 rounded-2xl border border-slate-700 cursor-pointer hover:border-purple-500/50 hover:bg-slate-800/80 transition-all shadow-sm active:scale-95 flex flex-col justify-between h-full"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] sm:text-xs font-bold text-slate-400">মোট ক্যাশআউট রিকোয়েস্ট</span>
            <div className="p-1.5 sm:p-2 bg-purple-500/10 text-purple-400 rounded-lg">
              <i className="bx bx-wallet text-lg sm:text-xl" />
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold text-purple-300 mb-1">
              <span className="text-white text-xs">{stats.totalCashoutCount.toLocaleString('bn-BD')}</span> জনের রিকোয়েস্ট
            </p>
            <h3 className="text-xl sm:text-2xl font-black text-purple-400">
              ৳ {stats.totalCashoutAmount.toLocaleString('bn-BD')}
            </h3>
          </div>
        </div>

        <div
          onClick={() => switchTabWithFilter('savings', 'all')}
          className="bg-admin-card p-4 sm:p-5 rounded-2xl border border-slate-700 cursor-pointer hover:border-emerald-500/50 hover:bg-slate-800/80 transition-all shadow-sm active:scale-95 flex flex-col justify-between h-full"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] sm:text-xs font-bold text-slate-400">মোট সঞ্চয় জমা</span>
            <div className="p-1.5 sm:p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <i className="bx bx-trending-up text-lg sm:text-xl" />
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold text-emerald-300 mb-1">
              <span className="text-white text-xs">{stats.totalSavingsCount.toLocaleString('bn-BD')}</span> জনের সঞ্চয়
            </p>
            <h3 className="text-xl sm:text-2xl font-black text-emerald-400">
              ৳ {stats.totalSavingsAmount.toLocaleString('bn-BD')}
            </h3>
          </div>
        </div>
      </div>

      {/* Security & Device Login Logs */}
      <div className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 w-full mt-6">
        <h3 className="font-bold text-base text-white mb-1 flex items-center gap-2">
          <i className="bx bx-shield-quarter text-orange-500 text-xl" /> সিকিউরিটি আপডেট ও ডিভাইস লগ
        </h3>
        <p className="text-[10px] text-slate-400 mb-4">আপনার প্যানেলে সর্বশেষ লগইন করা ডিভাইসগুলোর তথ্য</p>
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-sm text-slate-300 min-w-[500px]">
            <thead className="bg-slate-800 text-slate-400 text-xs uppercase border-b border-slate-700">
              <tr>
                <th className="p-3">তারিখ ও সময়</th>
                <th className="p-3">আইপি এড্রেস (IP)</th>
                <th className="p-3">ডিভাইস / ব্রাউজার</th>
                <th className="p-3">স্ট্যাটাস</th>
              </tr>
            </thead>
            <tbody>
              {deviceLogs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-4 text-center text-slate-500">
                    কোনো লগইন রেকর্ড নেই
                  </td>
                </tr>
              ) : (
                deviceLogs.map((l, idx) => (
                  <tr key={idx} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                    <td className="p-3 text-[11px]">{l.time}</td>
                    <td className="p-3 font-mono text-blue-400 text-[11px]">{l.ip}</td>
                    <td className="p-3 text-[11px]">{l.device}</td>
                    <td className="p-3 text-[11px]">
                      {l.status === 'Success' ? (
                        <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-bold">সফল</span>
                      ) : (
                        <span className="text-red-400 bg-red-500/10 px-2 py-0.5 rounded font-bold">ব্যর্থ</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
