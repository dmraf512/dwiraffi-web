import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../hooks/useLanguage';
import { experiences } from '../../data/experience';
import { resolveLocalized, resolveLocalizedList, formatTimelineSpan } from '../../lib/utils';
import { ScrollReveal } from '../ui/ScrollReveal';

export const Experience: React.FC = () => {
  const { language, t } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-label="Experience History"
      className="w-full bg-dark text-white py-14 sm:py-20 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 sm:mb-16">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-white/45">
                Professional Journey
              </span>

              <h2 className="mt-4 font-serif text-4xl sm:text-5xl leading-tight">
                {t.experience.title}
              </h2>
            </div>

            <div className="lg:col-span-7 lg:pt-8">
              <p className="text-base sm:text-lg text-white/55 leading-relaxed max-w-xl">
                {t.experience.subtitle}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {experiences.length === 0 ? (
          <ScrollReveal>
            <div className="border-t border-white/15 py-10">
              <h3 className="text-xl font-medium text-white">
                {t.experience.emptyTitle}
              </h3>
              <p className="mt-3 text-sm text-white/55 leading-relaxed max-w-lg">
                {t.experience.emptyDescription}
              </p>
            </div>
          </ScrollReveal>
        ) : (
          <div className="border-t border-white/15">
            {experiences.map((exp, index) => {
              const position = resolveLocalized(exp.position, language);
              const employmentType = resolveLocalized(exp.employmentType, language);
              const location = resolveLocalized(exp.location, language);
              const description = resolveLocalized(exp.description, language);
              const responsibilities = resolveLocalizedList(exp.responsibilities, language);
              const dateSpan = formatTimelineSpan(
                exp.startDate,
                exp.endDate,
                t.experience.present
              );

              return (
                <ScrollReveal key={exp.id} delay={index * 0.08}>
                  <motion.article
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 py-8 sm:py-9 border-b border-white/15"
                  >
                    <div className="lg:col-span-3 lg:pt-1">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] tracking-wider text-[#9CAFE8]">
                          0{index + 1}
                        </span>
                        <span className="font-mono text-xs text-white/50">
                          {dateSpan}
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-9 relative border-l border-white/15 pl-6 sm:pl-8">
                      <span className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full bg-accent ring-4 ring-dark" />

                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                        {position}
                      </h3>

                      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-white/50">
                        <span className="text-[#9CAFE8] font-medium">
                          {exp.organization}
                        </span>
                        <span aria-hidden="true">/</span>
                        <span>{employmentType}</span>
                        {location && (
                          <>
                            <span aria-hidden="true">/</span>
                            <span>{location}</span>
                          </>
                        )}
                      </div>

                      {description && (
                        <p className="mt-4 text-sm sm:text-base text-white/65 leading-relaxed max-w-2xl">
                          {description}
                        </p>
                      )}

                      {responsibilities.length > 0 && (
                        <ul className="mt-5 space-y-3 max-w-2xl">
                          {responsibilities.map((resp, i) => (
                            <li
                              key={i}
                              className="flex gap-3 text-sm text-white/65 leading-relaxed"
                            >
                              <span className="text-[#9CAFE8] shrink-0">—</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {exp.technologies.length > 0 && (
                        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono text-[10px] sm:text-xs text-white/55 border border-white/15 px-3 py-1.5 hover:border-[#9CAFE8]/50 hover:text-white transition-colors duration-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.article>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
