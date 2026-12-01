import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { profile } from '../../data/profile';
import { resolveLocalized } from '../../lib/utils';
import { ScrollReveal } from '../ui/ScrollReveal';

export const About: React.FC = () => {
  const { language, t } = useLanguage();

  const intro = resolveLocalized(profile.bio.intro, language);
  const passion = resolveLocalized(profile.bio.passion, language);
  const learning = resolveLocalized(profile.bio.learning, language);

  return (
    <section
      id="about"
      aria-label="About Me"
      className="w-full bg-paper py-10 sm:py-14 border-t border-line"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
                About
              </span>

              <h2 className="mt-5 font-serif text-4xl sm:text-5xl text-ink leading-tight">
                {t.about.title}
              </h2>

              <p className="mt-5 text-sm sm:text-base text-muted leading-relaxed max-w-xs">
                {t.about.subtitle}
              </p>
            </div>

            <div className="lg:col-span-8 lg:pt-9">
              <p className="text-xl sm:text-2xl lg:text-[28px] text-ink leading-relaxed tracking-tight">
                {intro} {passion}
              </p>

              <div className="mt-9 pt-7 border-t border-line">
                <p className="text-base sm:text-lg text-muted leading-[1.9] max-w-2xl">
                  {learning}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};


