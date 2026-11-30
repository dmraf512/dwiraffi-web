import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { profile } from '../../data/profile';
import { resolveLocalized } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';
import { ScrollReveal } from '../ui/ScrollReveal';

export const About: React.FC = () => {
  const { language, t } = useLanguage();

  const intro = resolveLocalized(profile.bio.intro, language);
  const passion = resolveLocalized(profile.bio.passion, language);
  const learning = resolveLocalized(profile.bio.learning, language);

  const primaryParagraph = `${intro} ${passion}`;
  const secondaryParagraph = learning;

  return (
    <section
      id="about"
      aria-label="About Me"
      className="w-full bg-gradient-to-b from-[#F5F7FA] via-[#EDF3FA] to-[#DCE6F1]/50 py-20 sm:py-28 border-t border-[#2456A6]/20 relative overflow-hidden"
    >
      {/* Background Decorative Grid Accent */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(#2456A6 1px, transparent 1px), linear-gradient(to right, #2456A6 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <SectionHeading
            index="01"
            title={t.about.title}
            subtitle={t.about.subtitle}
            dark={false}
          />

          {/* Premium Card Surface with Subtle Gradient Accent */}
          <div className="relative bg-white/90 backdrop-blur-xs rounded-2xl border border-[#DCE6F1] p-8 sm:p-12 shadow-sm max-w-4xl overflow-hidden before:absolute before:top-0 before:left-0 before:right-0 before:h-1 before:bg-gradient-to-r before:from-[#2456A6] before:via-[#3B82F6] before:to-[#22D3EE]">
            <div className="space-y-6">
              <p className="text-xl sm:text-2xl font-normal text-[#0B1628] leading-relaxed tracking-tight text-balance">
                {primaryParagraph}
              </p>
              <p className="text-base sm:text-lg text-[#496783] leading-relaxed font-normal">
                {secondaryParagraph}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
