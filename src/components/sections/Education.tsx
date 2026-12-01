import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../hooks/useLanguage';
import { educationList } from '../../data/education';
import { resolveLocalized, resolveLocalizedList, formatTimelineSpan } from '../../lib/utils';
import { ScrollReveal } from '../ui/ScrollReveal';

export const Education: React.FC = () => {
  const { language, t } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-label="Education History"
      className="w-full bg-paper py-14 sm:py-20 border-t border-line"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 sm:mb-16">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
                Background
              </span>

              <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-ink leading-tight">
                {t.education.title}
              </h2>
            </div>

            <div className="lg:col-span-7 lg:pt-8">
              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
                {t.education.subtitle}
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="border-t border-line">
          {educationList.map((edu, idx) => {
            const degree = resolveLocalized(edu.degree, language);
            const major = resolveLocalized(edu.major, language);
            const location = resolveLocalized(edu.location, language);
            const description = resolveLocalized(edu.description, language);
            const achievements = resolveLocalizedList(edu.achievements, language);
            const timeSpan = formatTimelineSpan(
              edu.startYear,
              edu.endYear,
              t.education.present
            );

            return (
              <ScrollReveal key={edu.id} delay={idx * 0.08}>
                <motion.article
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 py-8 sm:py-9 border-b border-line"
                >
                  <div className="lg:col-span-3 lg:pt-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] tracking-wider text-accent">
                        0{idx + 1}
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {timeSpan}
                      </span>
                    </div>

                    {location && (
                      <p className="mt-3 text-xs text-muted">
                        {location}
                      </p>
                    )}
                  </div>

                  <div className="lg:col-span-9 relative border-l border-line pl-6 sm:pl-8">
                    <span className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full bg-accent ring-4 ring-paper" />

                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">
                      {edu.institution}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-[#555650]">
                      {degree}
                      <span className="mx-2 text-[#A5A59D]">/</span>
                      <span className="text-accent">{major}</span>
                    </p>

                    {description && (
                      <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
                        {description}
                      </p>
                    )}

                    {achievements.length > 0 && (
                      <ul className="mt-5 space-y-3 max-w-2xl">
                        {achievements.map((item, i) => (
                          <li
                            key={i}
                            className="flex gap-3 text-sm text-[#555650] leading-relaxed"
                          >
                            <span className="text-accent shrink-0">—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
