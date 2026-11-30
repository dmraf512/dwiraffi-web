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

  // Combine into 2 clean, descriptive editorial paragraphs
  const primaryParagraph = `${intro} ${passion}`;
  const secondaryParagraph = learning;

  return (
    <section
      id="about"
      aria-label="About Me"
      className="py-16 sm:py-24 border-t border-[#DCE3EC] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <ScrollReveal>
        <SectionHeading
          index="01"
          title={t.about.title}
          subtitle={t.about.subtitle}
        />

        {/* Clean Editorial Typography Layout: Navy lead and Slate body text */}
        <div className="max-w-3xl space-y-6">
          <p className="text-xl sm:text-2xl font-light text-[#142B4A] leading-relaxed tracking-tight text-balance">
            {primaryParagraph}
          </p>
          <p className="text-base sm:text-lg text-[#66758A] leading-relaxed font-normal">
            {secondaryParagraph}
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
};
