import React from 'react';
import { useApp } from '../context/AppContext';

export default function MyLoansPage() {
  const { userLoans, navigate, t, formatNum, formatStatus, formatDuration } = useApp();

  return (
    <div className="flex flex-col bg-body min-h-screen animate-fadeIn">
      <div
        className="w-full bg-primary-700 text-white px-4 pb-4 flex items-center justify-between shadow-md sticky top-0 z-50"
        style={{ paddingTop: 'calc(1rem + env(safe-area-inset-top, 0px))' }}
      >
        <button type="button" onClick={() => navigate('home-page')} className="hover:-translate-y-1 transition-transform">
          <i className="bx bx-arrow-back text-2xl" />
        </button>
        <span className="font-bold text-base tracking-wide">{t.mlHeader}</span>
        <button type="button" onClick={() => navigate('profile-page')} className="hover:-translate-y-1 transition-transform">
          <i className="bx bx-user text-2xl" />
        </button>
      </div>

      <div className="py-8 px-4 max-w-md mx-auto w-full">
        {userLoans.length === 0 ? (
          <div className="text-center text-gray-400 mt-16 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="bx bx-file-blank text-5xl text-gray-300" />
            </div>
            <p className="font-medium text-sm">{t.mlEmpty}</p>
          </div>
        ) : (
          userLoans.map((loan) => {
            let statusClass = 'bg-orange-50 text-orange-600 border-orange-200';
            let statusIcon = 'bx-loader-alt bx-spin';
            let barColor = 'bg-orange-400';

            if (loan.status === 'এপ্রুভড') {
              statusClass = 'bg-green-50 text-green-600 border-green-200';
              statusIcon = 'bx-check-circle';
              barColor = 'bg-green-500';
            } else if (loan.status === 'বাতিল') {
              statusClass = 'bg-red-50 text-red-600 border-red-200';
              statusIcon = 'bx-x-circle';
              barColor = 'bg-red-500';
            }

            const isCashout = loan.type === 'CASHOUT';

            return (
              <div
                key={loan.id}
                className="bg-white p-5 rounded-2xl shadow-md border border-gray-100 mb-5 relative overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left"
              >
                <div className={`absolute top-0 left-0 w-1.5 h-full ${barColor}`} />
                <div className="flex justify-between items-start mb-4 pl-2">
                  <div>
                    <p className="text-xs text-gray-500 font-bold mb-1">
                      <i className={`bx ${isCashout ? 'bx-up-arrow-circle' : 'bx-money'}`} />{' '}
                      {isCashout ? t.mlCashoutLabel : t.mlLoanLabel}
                    </p>
                    <h2 className="text-2xl font-black text-gray-800">৳ {formatNum(loan.amount)}</h2>
                    <p className="text-[10px] text-gray-500 mt-1 font-medium bg-gray-50 px-2 py-1 rounded inline-block">
                      <i className="bx bx-hash text-primary-700" /> {loan.trx}
                    </p>
                  </div>
                  <span className={`${statusClass} text-[10px] px-3 py-1.5 rounded-full font-bold shadow-sm border flex items-center gap-1`}>
                    <i className={`bx ${statusIcon}`} /> {formatStatus(loan.status)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4 pl-2">
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold mb-1">
                      {isCashout ? t.mlMethod : t.mlDuration}
                    </p>
                    <p className="text-sm font-bold text-gray-700">
                      <i className={`bx ${isCashout ? 'bx-wallet' : 'bx-time-five'} text-primary-700`} />{' '}
                      {formatDuration(loan.duration)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold mb-1">{t.mlApplicant}</p>
                    <p className="text-sm font-bold text-gray-700 truncate">
                      <i className="bx bx-user text-primary-700" /> {loan.name}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
