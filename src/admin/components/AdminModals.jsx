import React, { useState, useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';

export default function AdminModals() {
  const {
    modal,
    closeModal,
    openAlert,
    nidViewer,
    setNidViewer,
    editLoanModal,
    setEditLoanModal,
    firebaseAdminOps,
  } = useAdmin();

  const [editAmount, setEditAmount] = useState('');
  const [editFee, setEditFee] = useState('');
  const [editDuration, setEditDuration] = useState('');
  const [savingEdit, setSavingEdit] = useState(false);

  useEffect(() => {
    if (editLoanModal.open && editLoanModal.loan) {
      setEditAmount(editLoanModal.loan.amount || '0');
      setEditFee(editLoanModal.loan.depositFee || '0');
      setEditDuration(editLoanModal.loan.duration || '');
    }
  }, [editLoanModal]);

  const handleSaveEditLoan = async (e) => {
    e.preventDefault();
    const loan = editLoanModal.loan;
    if (!loan || !editAmount.trim()) return;

    setSavingEdit(true);
    try {
      await firebaseAdminOps.updateLoan(loan.id, {
        amount: editAmount.trim(),
        depositFee: editFee.trim(),
        duration: editDuration.trim(),
      });
      setEditLoanModal({ open: false, loan: null });
      openAlert('আপডেট সফল!', 'আবেদনের এমাউন্ট ও তথ্য সফলভাবে আপডেট করা হয়েছে।', 'success');
    } catch {
      openAlert('ত্রুটি!', 'তথ্য আপডেট করা যায়নি।', 'error');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleConfirmAction = () => {
    const fn = modal.onConfirm;
    closeModal();
    if (fn) {
      setTimeout(() => fn(), 150);
    }
  };

  return (
    <>
      {/* Full-Screen NID & Document Viewer Modal */}
      {nidViewer.open && (
        <div className="fixed inset-0 bg-slate-950/90 z-[1001] flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-admin-card border border-slate-700 rounded-3xl max-w-lg w-full p-5 shadow-2xl relative">
            <div className="flex justify-between items-center border-b border-slate-700 pb-3 mb-4">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <i className="bx bx-id-card text-primary-500 text-xl" /> {nidViewer.title || 'ডকুমেন্ট প্রিভিউ'}
              </h3>
              <button
                type="button"
                onClick={() => setNidViewer({ open: false, url: '', title: '' })}
                className="w-8 h-8 rounded-full bg-slate-800 text-slate-300 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors"
              >
                <i className="bx bx-x text-xl" />
              </button>
            </div>
            <div className="bg-slate-950 rounded-2xl p-2 border border-slate-800 flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={nidViewer.url}
                alt="Document Preview"
                className="max-w-full max-h-[65vh] object-contain rounded-xl"
              />
            </div>
            <div className="mt-4 flex justify-end gap-3">
              <a
                href={nidViewer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <i className="bx bx-link-external" /> নতুন ট্যাবে খুলুন
              </a>
              <button
                type="button"
                onClick={() => setNidViewer({ open: false, url: '', title: '' })}
                className="px-5 py-2.5 bg-primary-700 hover:bg-primary-600 text-white rounded-xl text-xs font-bold transition-colors"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Loan / Amount Modal */}
      {editLoanModal.open && editLoanModal.loan && (
        <div className="fixed inset-0 bg-slate-950/85 z-[1001] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-admin-card border border-slate-700 rounded-3xl max-w-sm w-full p-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-700 pb-3 mb-4">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <i className="bx bx-edit text-primary-500 text-xl" /> এমাউন্ট ও জামানত এডিট
              </h3>
              <button
                type="button"
                onClick={() => setEditLoanModal({ open: false, loan: null })}
                className="w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
              >
                <i className="bx bx-x text-xl" />
              </button>
            </div>
            <form onSubmit={handleSaveEditLoan} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">লোন / ক্যাশআউট এমাউন্ট (৳)</label>
                <input
                  type="text"
                  value={editAmount}
                  onChange={(e) => setEditAmount(e.target.value)}
                  required
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">জামানত ফি (Deposit Fee ৳)</label>
                <input
                  type="text"
                  value={editFee}
                  onChange={(e) => setEditFee(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">মেয়াদ / মেথড</label>
                <input
                  type="text"
                  value={editDuration}
                  onChange={(e) => setEditDuration(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-primary-500"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditLoanModal({ open: false, loan: null })}
                  className="w-1/2 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="w-1/2 py-2.5 bg-primary-700 hover:bg-primary-600 text-white rounded-xl text-xs font-bold shadow-md disabled:opacity-60"
                >
                  {savingEdit ? 'সেভ হচ্ছে...' : 'আপডেট করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Custom Centered Alert / Confirm Modal */}
      {modal.open && (
        <div className="fixed inset-0 bg-slate-950/80 z-[1005] flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="bg-admin-card border border-slate-700 p-6 rounded-3xl max-w-sm w-full shadow-2xl text-center">
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                modal.type === 'success'
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : modal.type === 'error'
                  ? 'bg-red-500/20 text-red-400'
                  : modal.type === 'confirm'
                  ? 'bg-orange-500/20 text-orange-400'
                  : 'bg-blue-500/20 text-blue-400'
              }`}
            >
              <i
                className={`bx text-4xl ${
                  modal.type === 'success'
                    ? 'bx-check-circle'
                    : modal.type === 'error'
                    ? 'bx-x-circle'
                    : modal.type === 'confirm'
                    ? 'bx-shield-quarter'
                    : 'bx-info-circle'
                }`}
              />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{modal.title}</h3>
            <p className="text-xs text-slate-300 mb-6 leading-relaxed">{modal.message}</p>
            <div className="flex items-center gap-3">
              {modal.isConfirm && (
                <button
                  type="button"
                  onClick={closeModal}
                  className="w-1/2 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold text-xs transition-colors"
                >
                  বাতিল
                </button>
              )}
              <button
                type="button"
                onClick={modal.isConfirm ? handleConfirmAction : closeModal}
                className={`${
                  modal.isConfirm ? 'w-1/2' : 'w-full'
                } py-3 bg-primary-700 hover:bg-primary-600 text-white rounded-xl font-bold text-xs shadow-md transition-transform active:scale-95`}
              >
                {modal.isConfirm ? 'কনফার্ম করুন' : 'ঠিক আছে'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
