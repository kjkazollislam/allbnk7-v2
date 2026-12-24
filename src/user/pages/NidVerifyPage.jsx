import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

export default function NidVerifyPage() {
  const { currentUser, currentLoan, updateCurrentLoan, navigate, showPopup, firebaseActions, t } = useApp();

  const [frontPreview, setFrontPreview] = useState(currentLoan.nidFront || '');
  const [backPreview, setBackPreview] = useState(currentLoan.nidBack || '');
  const [frontState, setFrontState] = useState({ loading: false, done: !!currentLoan.nidFront, size: '' });
  const [backState, setBackState] = useState({ loading: false, done: !!currentLoan.nidBack, size: '' });

  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((tm) => clearTimeout(tm));
    };
  }, []);

  const handleFileSelect = (e, side) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeKB = (file.size / 1024).toFixed(2);
    const sizeStr = Number(sizeKB) > 1024 ? `${(Number(sizeKB) / 1024).toFixed(2)} MB` : `${sizeKB} KB`;

    const setSideState = side === 'front' ? setFrontState : setBackState;
    const setPreview = side === 'front' ? setFrontPreview : setBackPreview;

    setSideState({ loading: true, done: false, size: sizeStr });

    const reader = new FileReader();
    reader.onload = (ev) => {
      setPreview(ev.target?.result || '');
    };
    reader.readAsDataURL(file);

    const timer = setTimeout(() => {
      const localUrl = URL.createObjectURL(file);
      setSideState({ loading: false, done: true, size: sizeStr });
      updateCurrentLoan((prev) => ({
        ...prev,
        [side === 'front' ? 'nidFront' : 'nidBack']: localUrl,
      }));
      if (currentUser?.phone) {
        try {
          localStorage.setItem(`local_nid_${side}_${currentUser.phone}`, localUrl);
        } catch {}
      }
    }, 1200);

    timersRef.current.push(timer);
  };

  const canSubmit = frontState.done && backState.done && !frontState.loading && !backState.loading;

  const handleValidateNID = async () => {
    if (!canSubmit) {
      showPopup(t.warning, t.nidMissing, 'error');
      return;
    }

    if (currentUser?.id) {
      try {
        await firebaseActions.updateUser(currentUser.id, { verified: true });
      } catch {}
    }

    navigate('summary-page');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 animate-fadeIn">
      <div
        className="w-full bg-primary-800 text-white px-4 pb-4 flex items-center justify-between shadow-md z-50 shrink-0 sticky top-0"
        style={{ paddingTop: 'calc(1rem + env(safe-area-inset-top, 0px))' }}
      >
        <button type="button" onClick={() => navigate('apply-page')}>
          <i className="bx bx-arrow-back text-2xl" />
        </button>
        <span className="font-bold text-base tracking-wide">{t.nidHeader}</span>
        <button type="button" onClick={() => navigate('profile-page')}>
          <i className="bx bx-user text-2xl" />
        </button>
      </div>

      <div className="flex-1 px-4 py-6 flex justify-center items-start">
        <div className="w-full max-w-md mx-auto bg-white shadow-xl rounded-3xl overflow-hidden border-t-4 border-primary-700 p-5 space-y-5">
          <div className="text-center border-b border-gray-100 pb-4">
            <div className="w-14 h-14 rounded-2xl bg-primary-50 text-primary-700 flex items-center justify-center mx-auto mb-2.5 shadow-inner border border-primary-100">
              <i className="bx bx-id-card text-3xl" />
            </div>
            <h3 className="font-extrabold text-gray-900 text-lg">
              {t.nidTitle} <span className="text-red-500">*</span>
            </h3>
            <p className="text-xs text-gray-500 mt-1">{t.nidSub}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-4">
            <p className="text-[11px] text-primary-700 font-bold bg-primary-50 p-2.5 rounded-xl border border-primary-100 flex items-center gap-1.5 text-left">
              <i className="bx bx-info-circle text-base shrink-0" /> {t.nidNote}
            </p>

            <div className="grid grid-cols-2 gap-3.5">
              <label className="border-2 border-dashed border-primary-300 rounded-2xl p-4 text-center cursor-pointer bg-white hover:bg-primary-50/40 transition-all overflow-hidden relative flex flex-col items-center justify-center min-h-[140px] shadow-sm">
                {!frontPreview && !frontState.loading && (
                  <span className="text-primary-800 text-xs font-extrabold block">
                    <i className="bx bx-camera text-3xl block mb-1.5 text-primary-600" /> {t.nidFront}
                    <br />
                    <span className="text-[10px] font-medium text-gray-400">{t.nidTapUpload}</span>
                  </span>
                )}
                {frontState.loading && (
                  <div className="text-[10px] font-bold mt-1 text-blue-600 flex flex-col items-center gap-1">
                    <i className="bx bx-loader-alt bx-spin text-xl" />
                    <span>{t.nidUploading}<br />({frontState.size})</span>
                  </div>
                )}
                {frontState.done && !frontState.loading && (
                  <div className="text-[10px] font-bold mt-1 text-green-600 flex flex-col items-center gap-1">
                    <i className="bx bx-check-circle text-xl" />
                    <span>{t.nidDone} {frontState.size ? `(${frontState.size})` : ''}</span>
                  </div>
                )}
                {frontPreview && (
                  <img
                    src={frontPreview}
                    alt={t.nidFront}
                    className="mx-auto h-24 w-full object-cover rounded-xl mt-1 border border-gray-200"
                  />
                )}
                <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileSelect(e, 'front')} />
              </label>

              <label className="border-2 border-dashed border-primary-300 rounded-2xl p-4 text-center cursor-pointer bg-white hover:bg-primary-50/40 transition-all overflow-hidden relative flex flex-col items-center justify-center min-h-[140px] shadow-sm">
                {!backPreview && !backState.loading && (
                  <span className="text-primary-800 text-xs font-extrabold block">
                    <i className="bx bx-camera text-3xl block mb-1.5 text-primary-600" /> {t.nidBack}
                    <br />
                    <span className="text-[10px] font-medium text-gray-400">{t.nidTapUpload}</span>
                  </span>
                )}
                {backState.loading && (
                  <div className="text-[10px] font-bold mt-1 text-blue-600 flex flex-col items-center gap-1">
                    <i className="bx bx-loader-alt bx-spin text-xl" />
                    <span>{t.nidUploading}<br />({backState.size})</span>
                  </div>
                )}
                {backState.done && !backState.loading && (
                  <div className="text-[10px] font-bold mt-1 text-green-600 flex flex-col items-center gap-1">
                    <i className="bx bx-check-circle text-xl" />
                    <span>{t.nidDone} {backState.size ? `(${backState.size})` : ''}</span>
                  </div>
                )}
                {backPreview && (
                  <img
                    src={backPreview}
                    alt={t.nidBack}
                    className="mx-auto h-24 w-full object-cover rounded-xl mt-1 border border-gray-200"
                  />
                )}
                <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileSelect(e, 'back')} />
              </label>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleValidateNID}
              disabled={!canSubmit}
              className={`w-full bg-gradient-to-r from-primary-800 to-primary-600 text-white py-4 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${
                !canSubmit ? 'opacity-50 cursor-not-allowed' : 'active:scale-95 hover:shadow-xl'
              }`}
            >
              <i className="bx bx-check-shield text-xl" /> {t.nidSubmit} <i className="bx bx-right-arrow-alt text-xl" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
