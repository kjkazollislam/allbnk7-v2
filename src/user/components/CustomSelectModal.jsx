import React, { useState, useEffect } from 'react';

export default function CustomSelectModal({
  label,
  icon,
  placeholder = 'নির্বাচন করুন',
  value,
  options = [],
  onChange,
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const selectedOption = options.find((opt) => String(opt.value) === String(value));

  return (
    <div className="w-full text-left">
      {label && <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-1.5">{label}</label>}

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full flex items-center justify-between border border-gray-200 rounded-2xl px-4 py-3.5 bg-gray-50 hover:border-primary-500 focus:ring-2 focus:ring-primary-600 focus:outline-none transition-all text-left shadow-sm"
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {icon && <i className={`bx ${icon} text-xl text-primary-600 shrink-0`} />}
          <span
            className={`text-sm sm:text-base leading-normal truncate ${
              selectedOption ? 'text-gray-900 font-bold' : 'text-gray-400 font-medium'
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>
        <i className="bx bx-chevron-down text-2xl text-gray-500 shrink-0 ml-2" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
            style={{
              maxHeight: '78dvh',
              paddingBottom: 'env(safe-area-inset-bottom, 0px)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-primary-50/70 shrink-0">
              <h3 className="text-sm sm:text-base font-extrabold text-primary-800 flex items-center gap-2">
                {icon && <i className={`bx ${icon} text-xl text-primary-600`} />}
                {label || placeholder}
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-full bg-white text-gray-600 hover:bg-red-50 hover:text-red-600 flex items-center justify-center shadow-sm border border-gray-200"
              >
                <i className="bx bx-x text-2xl" />
              </button>
            </div>

            {/* Smooth Scrollable Options List */}
            <div className="flex-1 overflow-y-auto custom-scroll ios-scroll p-3 space-y-2">
              {options.map((opt) => {
                const isSelected = String(opt.value) === String(value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`w-full px-4 py-3.5 rounded-2xl text-left flex items-center justify-between gap-3 transition-all border ${
                      isSelected
                        ? 'bg-primary-600 text-white border-primary-600 shadow-md'
                        : 'bg-gray-50 hover:bg-primary-50 text-gray-800 border-gray-200'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-bold leading-relaxed">
                      {opt.label}
                    </span>
                    {isSelected && <i className="bx bxs-check-circle text-xl shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Scroll Hint */}
            <div className="px-4 py-2 text-center text-[11px] text-gray-400 border-t border-gray-100 shrink-0 bg-gray-50/50">
              সব অপশন দেখতে ওপরে-নিচে স্ক্রল করুন
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
