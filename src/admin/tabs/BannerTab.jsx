import React from 'react';
import { useAdmin } from '../context/AdminContext';
import { svgPlaceholder } from '../../shared/helpers';

export default function BannerTab() {
  const { settings, saveSetting, uploadToImgBB, openConfirm, openAlert } = useAdmin();

  const handleUploadBanner = async (e, index) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadToImgBB(file);
    if (url) {
      await saveSetting(`app_banner_${index}`, url);
      if (index === 1) {
        await saveSetting('app_banner', url);
      }
      openAlert('সফল!', `ব্যানার ${index} ছবি সফলভাবে আপলোড করা হয়েছে!`, 'success');
    }
  };

  const handleRemoveBanner = (index) => {
    openConfirm(
      'ব্যানার ডিলিট কনফার্ম করুন',
      `আপনি কি নিশ্চিত যে ব্যানার ${index} মুছে ফেলতে চান?`,
      async () => {
        await saveSetting(`app_banner_${index}`, '');
        if (index === 1) {
          await saveSetting('app_banner', '');
        }
        openAlert('সফল!', `ব্যানার ${index} মুছে ফেলা হয়েছে।`, 'success');
      }
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="border-b border-slate-700 pb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white">টাচ-সোয়াইপ ব্যানার এড সেটআপ (৪টি ছবি)</h2>
        <p className="text-xs text-slate-400">
          ইউজার প্যানেলের টাচ স্লাইডারের জন্য ৪টি ব্যানার আপলোড করুন।
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {[1, 2, 3, 4].map((index) => {
          const val = settings[`app_banner_${index}`] || (index === 1 ? settings.app_banner : '');
          return (
            <div key={index} className="bg-admin-card p-4 sm:p-6 rounded-2xl border border-slate-700 w-full space-y-4">
              <div className="overflow-hidden">
                <label className="block text-xs font-bold text-slate-300 mb-2">
                  ব্যানার {index} আপলোড করুন{index === 1 ? ' (প্রথম ছবি)' : ''}:
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUploadBanner(e, index)}
                  className="w-full text-xs text-slate-300 bg-slate-900 border border-slate-700 rounded-xl p-2 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:font-semibold file:bg-primary-700 file:text-white cursor-pointer"
                />
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-2">বর্তমান ব্যানার {index} প্রিভিউ:</p>
                <img
                  src={val || svgPlaceholder(`Banner ${index}`, '#047857')}
                  alt={`Banner ${index}`}
                  className="w-full h-24 sm:h-32 object-cover rounded-xl border border-slate-700 bg-slate-900"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveBanner(index)}
                  className="mt-2 text-xs text-red-400 hover:text-red-300"
                >
                  <i className="bx bx-trash" /> মুছে ফেলুন
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
