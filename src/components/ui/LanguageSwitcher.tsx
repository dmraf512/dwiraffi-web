import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';

export const LanguageSwitcher: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.common.switchLanguage}
      className={`inline-flex items-center p-0.5 bg-[#0B1628]/80 rounded-lg border border-[#2456A6]/50 text-xs font-medium backdrop-blur-xs ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`px-2.5 py-1 rounded-md transition-all duration-150 whitespace-nowrap cursor-pointer ${
          language === 'en'
            ? 'bg-[#2456A6] text-white font-semibold shadow-xs'
            : 'text-[#DCE6F1] hover:text-[#22D3EE]'
        }`}
      >
        EN
      </button>
      <span className="text-[#2456A6]/60 px-0.5 select-none" aria-hidden="true">/</span>
      <button
        type="button"
        onClick={() => setLanguage('id')}
        aria-pressed={language === 'id'}
        className={`px-2.5 py-1 rounded-md transition-all duration-150 whitespace-nowrap cursor-pointer ${
          language === 'id'
            ? 'bg-[#2456A6] text-white font-semibold shadow-xs'
            : 'text-[#DCE6F1] hover:text-[#22D3EE]'
        }`}
      >
        ID
      </button>
    </div>
  );
};

