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
      className="py-16 sm:py-24 border-t border-[#DCE3EC] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <ScrollReveal>
        <SectionHeading
          index="02"
          title={t.experience.title}
          subtitle={t.experience.subtitle}
        />

        {experiences.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#DCE3EC] p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-xs">
            <div className="w-12 h-12 rounded-full bg-[#F5F7FA] border border-[#DCE3EC] flex items-center justify-center mx-auto mb-4 text-[#496783]">
              <Briefcase className="w-5 h-5 stroke-1" />
            </div>
            <h3 className="text-lg font-semibold text-[#172334] mb-2">
              {t.experience.emptyTitle}
            </h3>
            <p className="text-sm text-[#66758A] leading-relaxed max-w-md mx-auto">
              {t.experience.emptyDescription}
            </p>
          </div>
        ) : (
          <div className="space-y-8 relative before:absolute before:inset-0 before:left-3 sm:before:left-4 before:w-px before:bg-[#DCE3EC]">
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
                    {/* Timeline Node in Midnight Navy */}
                    <div className="absolute left-1.5 sm:left-2.5 top-2 w-3 h-3 rounded-full bg-white border-2 border-[#142B4A] -translate-x-1/2 group-hover:scale-125 transition-transform duration-200" />

                    <div className="bg-white rounded-xl border border-[#DCE3EC] p-6 sm:p-7 hover:border-[#496783] transition-all duration-200 shadow-xs hover:shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h3 className="text-lg font-bold text-[#172334]">
                          {position}
                        </h3>
                        <div className="flex items-center gap-1.5 text-xs text-[#496783] font-mono">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{dateSpan}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#66758A] mb-4">
                        <span className="font-semibold text-[#142B4A]">{exp.organization}</span>
                        <span aria-hidden="true">·</span>
                        <span>{employmentType}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#5B91C5]" />
                          <span>{location}</span>
                        </span>
                      </div>

                      <p className="text-sm text-[#66758A] leading-relaxed mb-4">
                        {description}
                      </p>

                      {responsibilities.length > 0 && (
                        <ul className="space-y-1.5 mb-4 text-xs text-[#172334]">
                          {responsibilities.map((resp, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-[#5B91C5] mt-0.5">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {exp.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#DCE3EC]/80">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="text-[11px] text-[#496783] bg-[#F5F7FA] border border-[#DCE3EC] px-2 py-0.5 rounded font-mono"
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
    </section>
  );
};
