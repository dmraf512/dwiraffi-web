import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';

export const LanguageSwitcher: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.common.switchLanguage}
      className={`inline-flex items-center p-1 bg-[#DCE3EC]/50 rounded-lg border border-[#DCE3EC] text-xs font-medium ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`px-2.5 py-1 rounded-md transition-all duration-150 whitespace-nowrap cursor-pointer ${
          language === 'en'
            ? 'bg-white text-[#142B4A] font-semibold shadow-xs'
            : 'text-[#66758A] hover:text-[#142B4A]'
        }`}
      >
        EN
      </button>
      <span className="text-[#66758A]/40 px-0.5 select-none" aria-hidden="true">/</span>
      <button
        type="button"
        onClick={() => setLanguage('id')}
        aria-pressed={language === 'id'}
        className={`px-2.5 py-1 rounded-md transition-all duration-150 whitespace-nowrap cursor-pointer ${
          language === 'id'
            ? 'bg-white text-[#142B4A] font-semibold shadow-xs'
            : 'text-[#66758A] hover:text-[#142B4A]'
        }`}
      >
        ID
      </button>
    </div>
  );
};
