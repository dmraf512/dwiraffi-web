import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { achievements } from '../../data/achievements';
import { resolveLocalized } from '../../lib/utils';
import { ScrollReveal } from '../ui/ScrollReveal';

export const Achievements: React.FC = () => {
  const { language, t } = useLanguage();

  if (achievements.length === 0) {
    return null;
  }

  return (
    <section
      id="achievements"
      aria-label="Achievements & Honors"
      className="w-full bg-[#F0EFEA] py-10 sm:py-14 border-t border-line"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 mb-16">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
                Recognition
              </span>

              <h2 className="mt-5 font-serif text-4xl sm:text-5xl text-ink leading-tight">
                {t.achievements.title}
              </h2>
            </div>

            <div className="lg:col-span-7 lg:pt-9">
              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
                {t.achievements.subtitle}
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="border-t border-[#D5D5CE]">
          {achievements.map((item, index) => {
            const title = resolveLocalized(item.title, language);
            const description = resolveLocalized(item.description, language);

            return (
              <ScrollReveal key={item.id} delay={index * 0.06}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 py-8 sm:py-10 border-b border-[#D5D5CE]">
                  <div className="lg:col-span-3">
                    <span className="font-mono text-xs text-muted">
                      {item.date}
                    </span>

                    <p className="mt-2 text-xs text-[#3157C8] font-medium">
                      {item.organizer}
                    </p>
                  </div>

                  <div className="lg:col-span-9">
                    <h3 className="text-lg sm:text-xl font-semibold text-ink tracking-tight">
                      {title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
                      {description}
                    </p>

                    {item.proofUrl && (
                      <a
                        href={item.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-5 text-xs font-semibold text-[#3157C8] hover:text-ink transition-colors"
                      >
                        {t.achievements.viewVerification}
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};


