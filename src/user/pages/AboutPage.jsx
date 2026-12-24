import React from 'react';
import { useApp } from '../context/AppContext';
import { DEFAULT_SUPPORT_EMAIL, svgPlaceholder } from '../../shared/helpers';

export default function AboutPage() {
  const { settings, brandName, navigate, lang, t } = useApp();

  const tinCert = settings.app_tin_cert || svgPlaceholder('TIN Certificate', '#047857');
  const govCert = settings.app_gov_cert || svgPlaceholder('Government License', '#065f46');
  const cert3 = settings.app_cert_3 || svgPlaceholder('Shariah Approval', '#059669');

  return (
    <div className="flex flex-col bg-body min-h-screen pb-20 animate-fadeIn">
      <div
        className="w-full bg-primary-700 text-white px-4 pb-4 flex items-center justify-between sticky top-0 shadow-md z-50"
        style={{ paddingTop: 'calc(1rem + env(safe-area-inset-top, 0px))' }}
      >
        <button type="button" onClick={() => navigate('home-page')} className="hover:-translate-y-1 transition-transform">
          <i className="bx bx-arrow-back text-2xl" />
        </button>
        <span className="font-bold text-base tracking-wide">{t.abHeader}</span>
        <button type="button" onClick={() => navigate('profile-page')} className="hover:-translate-y-1 transition-transform">
          <i className="bx bx-user text-2xl" />
        </button>
      </div>

      <div className="max-w-md mx-auto pt-6 pb-10 px-4 space-y-5 w-full text-left">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-sm text-gray-700 leading-relaxed">
          <div className="flex items-center gap-3 mb-4 border-b pb-3">
            <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center">
              <i className="bx bx-buildings text-primary-700 text-2xl" />
            </div>
            <h2 className="text-xl font-bold text-primary-800">{brandName}</h2>
          </div>

          {lang === 'bn' && settings.app_about ? (
            <div className="space-y-3 whitespace-pre-line">{settings.app_about}</div>
          ) : (
            <div className="space-y-3">
              <p>{t.abDefault1(brandName)}</p>
              <p>{t.abDefault2}</p>
              <p>
                <strong>{t.abAddrTitle}</strong>
                <br />
                {t.abEmailLabel} {DEFAULT_SUPPORT_EMAIL}
                <br />
                {t.abOffice}
              </p>
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 text-sm mb-4 border-b pb-2 flex items-center gap-2">
            <i className="bx bx-certification text-primary-700 text-xl" /> {t.abCertsTitle}
          </h3>
          <div className="space-y-4">
            <div className="border border-gray-100 rounded-xl p-3 bg-gray-50/80">
              <p className="text-xs font-bold text-gray-700 mb-2 flex items-center gap-1.5">
                <i className="bx bx-badge-check text-primary-700 text-base" /> {t.abTin}
              </p>
              <img src={tinCert} className="w-full rounded-xl object-cover border border-gray-200 shadow-sm max-h-52" alt={t.abTin} />
            </div>

            <div className="border border-gray-100 rounded-xl p-3 bg-gray-50/80">
              <p className="text-xs font-bold text-gray-700 mb-2 flex items-center gap-1.5">
                <i className="bx bx-shield-quarter text-blue-600 text-base" /> {t.abGov}
              </p>
              <img src={govCert} className="w-full rounded-xl object-cover border border-gray-200 shadow-sm max-h-52" alt={t.abGov} />
            </div>

            <div className="border border-gray-100 rounded-xl p-3 bg-gray-50/80">
              <p className="text-xs font-bold text-gray-700 mb-2 flex items-center gap-1.5">
                <i className="bx bx-check-shield text-amber-600 text-base" /> {t.abShariah}
              </p>
              <img src={cert3} className="w-full rounded-xl object-cover border border-gray-200 shadow-sm max-h-52" alt={t.abShariah} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
