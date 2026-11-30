import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { experiences } from '../../data/experience';
import { resolveLocalized, resolveLocalizedList, formatTimelineSpan } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';
import { ScrollReveal } from '../ui/ScrollReveal';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

export const Experience: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section
      id="experience"
      aria-label="Experience History"
      className="w-full bg-gradient-to-b from-[#0B1628] via-[#0E1E3A] to-[#142B4A] py-20 sm:py-28 border-t border-[#142B4A] relative overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full bg-[#3B82F6]/10 blur-3xl pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <SectionHeading
            index="02"
            title={t.experience.title}
            subtitle={t.experience.subtitle}
            dark={true}
          />

          {experiences.length === 0 ? (
            <div className="bg-[#142B4A]/60 backdrop-blur-xs rounded-xl border border-[#2456A6]/40 p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-md">
              <div className="w-12 h-12 rounded-full bg-[#0B1628] border border-[#2456A6]/60 flex items-center justify-center mx-auto mb-4 text-[#22D3EE]">
                <Briefcase className="w-5 h-5 stroke-1" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {t.experience.emptyTitle}
              </h3>
              <p className="text-sm text-[#DCE6F1]/80 leading-relaxed max-w-md mx-auto">
                {t.experience.emptyDescription}
              </p>
            </div>
          ) : (
            <div className="space-y-8 relative before:absolute before:inset-0 before:left-3 sm:before:left-4 before:w-px before:bg-[#2456A6]/50">
              {experiences.map((exp, index) => {
                const position = resolveLocalized(exp.position, language);
                const employmentType = resolveLocalized(exp.employmentType, language);
                const location = resolveLocalized(exp.location, language);
                const description = resolveLocalized(exp.description, language);
                const responsibilities = resolveLocalizedList(exp.responsibilities, language);
                const dateSpan = formatTimelineSpan(exp.startDate, exp.endDate, t.experience.present);

                return (
                  <ScrollReveal key={exp.id} delay={index * 0.1}>
                    <div className="relative pl-8 sm:pl-10 group">
                      {/* Timeline Node with Electric Cyan accent */}
                      <div className="absolute left-1.5 sm:left-2.5 top-2.5 w-3.5 h-3.5 rounded-full bg-[#0B1628] border-2 border-[#22D3EE] -translate-x-1/2 group-hover:scale-125 transition-transform duration-200 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />

                      <div className="bg-[#142B4A]/60 backdrop-blur-xs rounded-xl border border-[#2456A6]/40 p-6 sm:p-7 hover:border-[#3B82F6] transition-all duration-200 shadow-md hover:shadow-[0_4px_24px_rgba(36,86,166,0.3)]">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <h3 className="text-lg font-bold text-white">
                            {position}
                          </h3>
                          <div className="flex items-center gap-1.5 text-xs text-[#22D3EE] font-mono">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{dateSpan}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#DCE6F1] mb-4">
                          <span className="font-semibold text-[#22D3EE]">{exp.organization}</span>
                          <span aria-hidden="true" className="text-[#2456A6]">·</span>
                          <span>{employmentType}</span>
                          <span aria-hidden="true" className="text-[#2456A6]">·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-[#22D3EE]" />
                            <span>{location}</span>
                          </span>
                        </div>

                        <p className="text-sm text-[#DCE6F1]/90 leading-relaxed mb-4">
                          {description}
                        </p>

                        {responsibilities.length > 0 && (
                          <ul className="space-y-1.5 mb-4 text-xs text-[#DCE6F1]">
                            {responsibilities.map((resp, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="text-[#22D3EE] mt-0.5">•</span>
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {exp.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#2456A6]/40">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="text-[11px] text-[#DCE6F1] bg-[#0B1628]/80 border border-[#2456A6]/60 px-2.5 py-1 rounded font-mono"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
};
