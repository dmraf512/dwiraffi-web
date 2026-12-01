import React from 'react';

interface SectionHeadingProps {
  index?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  title,
  subtitle,
  align = 'left',
  dark = false,
}) => {
  return (
    <div className={`mb-10 sm:mb-14 ${align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}`}>
      {index && (
        <span
          className={`text-xs font-semibold tracking-widest uppercase block mb-2 font-mono ${
            dark ? 'text-[#22D3EE]' : 'text-[#2456A6]'
          }`}
        >
          {index}
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-balance ${
          dark ? 'text-white' : 'text-[#0B1628]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-[#DCE6F1]/80' : 'text-[#496783]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

