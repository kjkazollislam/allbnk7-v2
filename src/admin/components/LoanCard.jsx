import React from 'react';
import { useAdmin } from '../context/AdminContext';

export default function LoanCard({ loan, checked, onToggle }) {
  const {
    openConfirm,
    openAlert,
    setNidViewer,
    setEditLoanModal,
    firebaseAdminOps,
    pushUserNotification,
  } = useAdmin();

  const isCashout = loan.type === 'CASHOUT';
  const isSavings = loan.type === 'SAVINGS';

  const typeIcon = isSavings
    ? 'bx-trending-up text-amber-400'
    : isCashout
    ? 'bx-up-arrow-circle text-purple-400'
    : 'bx-money text-emerald-400';

  const typeLabel = isSavings
    ? 'সঞ্চয় জমা (SAVINGS)'
    : isCashout
    ? 'ক্যাশ আউট রিকোয়েস্ট'
    : 'লোন আবেদন';

  const userMobile = loan.phone || loan.userPhone || 'N/A';
  const safeName = loan.name || 'অজানা ইউজার';
  const pMethodLabel = loan.paymentMethod || (isCashout ? 'উইথড্র' : isSavings ? 'সঞ্চয়' : 'অজানা');
  const depositLabel = isSavings ? 'সঞ্চয় পরিমাণ:' : isCashout ? 'জামানত (ক্যাশআউট):' : 'জামানত (লোন):';

  const handleStatusChange = (newStatus) => {
    const actionLabel = isSavings ? 'সঞ্চয় জমা' : isCashout ? 'ক্যাশ আউট' : 'লোন আবেদন';
    openConfirm(
      `${actionLabel} ${newStatus} কনফার্ম করুন`,
      `আপনি কি নিশ্চিত যে "${safeName}" এর ${actionLabel}টি ${newStatus} করতে চান?`,
      async () => {
        try {
          await firebaseAdminOps.updateLoan(loan.id, { status: newStatus });
          const targetPhone = loan.phone || loan.userPhone || 'ALL';
          const notifMsg =
            newStatus === 'এপ্রুভড'
              ? isSavings
                ? `অভিনন্দন ${safeName}! আপনার ৳${loan.amount} সঞ্চয় জমাটি সফলভাবে অনুমোদিত হয়েছে এবং মূল একাউন্টে যুক্ত হয়েছে (মাসিক ৪.৫% মুনাফাসহ)।`
                : `অভিনন্দন ${safeName}! আপনার আবেদনটি সফলভাবে অনুমোদিত (Approved) হয়েছে এবং ব্যালেন্সে যুক্ত হয়েছে।`
              : `দুঃখিত ${safeName}, আপনার ${actionLabel}টি যাচাই শেষে বাতিল করা হয়েছে। বিস্তারিত জানতে সাপোর্টে যোগাযোগ করুন।`;
          await pushUserNotification(`${actionLabel} ${newStatus} হয়েছে`, notifMsg, targetPhone);
          openAlert(
            'সফল!',
            `${actionLabel}টি সফলভাবে ${newStatus} করা হয়েছে এবং ইউজারের ইনবক্সে নোটিফিকেশন পাঠানো হয়েছে!`,
            'success'
          );
        } catch {
          openAlert('ত্রুটি!', 'স্ট্যাটাস আপডেট করা যায়নি।', 'error');
        }
      }
    );
  };

  const handleDelete = () => {
    const label = isSavings ? 'সঞ্চয় জমা' : isCashout ? 'ক্যাশ আউট রিকোয়েস্ট' : 'লোন আবেদন';
    openConfirm(
      `${label} ডিলেট কনফার্ম করুন`,
      `আপনি কি নিশ্চিত যে "${safeName}" এর ${label} এর লেনদেন রেকর্ডটি স্থায়ীভাবে মুছে ফেলতে চান?`,
      async () => {
        try {
          await firebaseAdminOps.deleteLoan(loan.id);
          openAlert('ডিলেট সফল!', `${label} সফলভাবে মুছে ফেলা হয়েছে!`, 'success');
        } catch {
          openAlert('ত্রুটি!', 'ডিলেট করা যায়নি।', 'error');
        }
      }
    );
  };

  return (
    <div className="bg-admin-card border border-slate-700 rounded-2xl p-5 flex flex-col relative shadow-md hover:border-slate-500 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          {typeof onToggle === 'function' && (
            <input
              type="checkbox"
              checked={!!checked}
              onChange={() => onToggle(loan.id)}
              className="w-5 h-5 cursor-pointer accent-primary-500 rounded mt-1"
            />
          )}
          <div>
            <h4 className="text-white font-bold text-sm leading-tight">{safeName}</h4>
            <p className="text-slate-400 font-mono text-[11px]">{userMobile}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setEditLoanModal({ open: true, loan })}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs border border-slate-700"
            title="এমাউন্ট এডিট করুন"
          >
            <i className="bx bx-edit-alt" />
          </button>
          {loan.status === 'পেন্ডিং' ? (
            <span className="bg-orange-500/10 text-orange-400 px-3 py-1 rounded-lg text-[10px] font-bold border border-orange-500/20">
              পেন্ডিং
            </span>
          ) : loan.status === 'এপ্রুভড' ? (
            <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-lg text-[10px] font-bold border border-emerald-500/20">
              এপ্রুভড
            </span>
          ) : (
            <span className="bg-red-500/10 text-red-400 px-3 py-1 rounded-lg text-[10px] font-bold border border-red-500/20">
              বাতিল
            </span>
          )}
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl p-4 mb-3 flex justify-between items-center border border-slate-800">
        <div>
          <span className="block text-slate-400 text-[10px] font-bold flex items-center gap-1 mb-1 uppercase tracking-wide">
            <i className={`bx ${typeIcon} text-sm`} />
            {typeLabel}
          </span>
          <span className="text-emerald-400 font-black text-xl">৳ {loan.amount || 0}</span>
          {loan.depositFee && (
            <div className="mt-1">
              <span className="text-amber-400 font-bold text-[10px] bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                {depositLabel} ৳ {loan.depositFee}
              </span>
            </div>
          )}
          {isSavings && (
            <div className="mt-1">
              <span className="text-emerald-300 font-bold text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                মাসিক ৪.৫% মুনাফা
              </span>
            </div>
          )}
        </div>

        <div className="text-right">
          <span className="block text-slate-400 text-[10px] font-bold mb-1 uppercase tracking-wide">
            মেয়াদ / মেথড
          </span>
          <span className="text-slate-200 font-semibold text-[11px] bg-slate-800 px-2 py-1 rounded-md border border-slate-700 block max-w-[130px] truncate">
            {loan.duration || 'N/A'}
          </span>
          {!isCashout && (
            <span className="text-emerald-400 font-bold text-[10px] bg-primary-800/30 px-2 py-0.5 rounded-md border border-primary-500/20 mt-1 inline-block">
              {pMethodLabel}
            </span>
          )}
        </div>
      </div>

      {loan.reason && (
        <div className="mb-3 bg-slate-900/90 border border-slate-800 px-3 py-2 rounded-xl flex items-center justify-between text-xs">
          <span className="text-slate-400 font-semibold">
            <i className="bx bx-list-ul text-primary-500" /> লোন কারণ:
          </span>
          <span className="text-emerald-300 font-bold">{loan.reason}</span>
        </div>
      )}

      {(loan.nidFront || loan.nidBack) && (
        <div className="mb-4 bg-slate-900/80 border border-slate-800 p-2.5 rounded-xl">
          <span className="block text-slate-400 text-[10px] font-bold mb-2 flex items-center gap-1">
            <i className="bx bx-id-card text-primary-400 text-sm" /> আপলোডকৃত NID কার্ড:
          </span>
          <div className="grid grid-cols-2 gap-2">
            {loan.nidFront ? (
              <div
                onClick={() => setNidViewer({ open: true, url: loan.nidFront, title: `${safeName} - NID সামনের ছবি` })}
                className="cursor-pointer group relative rounded-lg overflow-hidden border border-slate-700 bg-slate-950 h-16 flex items-center justify-center"
              >
                <img src={loan.nidFront} className="w-full h-full object-cover group-hover:scale-105 transition-transform" alt="NID Front" />
                <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[9px] text-white text-center py-0.5 font-bold">
                  সামনের দিক
                </span>
              </div>
            ) : (
              <div className="text-[10px] text-slate-500 flex items-center justify-center border border-slate-800 rounded-lg h-16">
                সামনের ছবি নেই
              </div>
            )}

            {loan.nidBack ? (
              <div
                onClick={() => setNidViewer({ open: true, url: loan.nidBack, title: `${safeName} - NID পেছনের ছবি` })}
                className="cursor-pointer group relative rounded-lg overflow-hidden border border-slate-700 bg-slate-950 h-16 flex items-center justify-center"
              >
                <img src={loan.nidBack} className="w-full h-full object-cover group-hover:scale-105 transition-transform" alt="NID Back" />
                <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[9px] text-white text-center py-0.5 font-bold">
                  পেছনের দিক
                </span>
              </div>
            ) : (
              <div className="text-[10px] text-slate-500 flex items-center justify-center border border-slate-800 rounded-lg h-16">
                পেছনের ছবি নেই
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mb-4">
        <span className="block text-slate-400 text-[10px] font-bold mb-1 uppercase tracking-wide">
          ট্রানজেকশন ID (TrxID):
        </span>
        <div className="bg-slate-950 border border-slate-800 p-2 rounded-lg text-amber-300 font-mono text-xs text-center select-all tracking-wider">
          {loan.trx || 'N/A'}
        </div>
      </div>

      <div className="flex items-center gap-2 w-full mt-auto">
        {loan.status === 'পেন্ডিং' && (
          <>
            <button
              type="button"
              onClick={() => handleStatusChange('এপ্রুভড')}
              className="flex-1 bg-emerald-500/10 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/20 py-2.5 rounded-xl text-xs font-bold transition-colors"
            >
              এপ্রুভ
            </button>
            <button
              type="button"
              onClick={() => handleStatusChange('বাতিল')}
              className="flex-1 bg-orange-500/10 hover:bg-orange-600 text-orange-400 hover:text-white border border-orange-500/20 py-2.5 rounded-xl text-xs font-bold transition-colors"
            >
              বাতিল
            </button>
          </>
        )}
        <button
          type="button"
          onClick={handleDelete}
          className={`${
            loan.status === 'পেন্ডিং' ? 'flex-none px-4' : 'flex-1'
          } bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/20 py-2.5 rounded-xl text-sm font-bold transition-colors flex justify-center items-center gap-1`}
        >
          <i className="bx bx-trash" /> {loan.status !== 'পেন্ডিং' ? 'ডিলিট' : ''}
        </button>
      </div>
    </div>
  );
}
