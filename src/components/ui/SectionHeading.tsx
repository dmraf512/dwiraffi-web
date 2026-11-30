import React from 'react';

interface SectionHeadingProps {
  index?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  title,
  subtitle,
  align = 'left'
}) => {
  return (
    <div className={`mb-10 sm:mb-14 ${align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}`}>
      {index && (
        <span className="text-xs font-semibold tracking-widest uppercase text-[#496783] block mb-2 font-mono">
          {index}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#172334] text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-[#66758A] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
