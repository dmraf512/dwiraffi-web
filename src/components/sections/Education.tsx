import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { educationList } from '../../data/education';
import { resolveLocalized, resolveLocalizedList, formatTimelineSpan } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GraduationCap, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

export const Education: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section
      id="education"
      aria-label="Education History"
      className="py-16 sm:py-24 border-t border-[#DCE3EC] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <ScrollReveal>
        <SectionHeading
          index="03"
          title={t.education.title}
          subtitle={t.education.subtitle}
        />

        <div className="space-y-6">
          {educationList.map((edu, idx) => {
            const degree = resolveLocalized(edu.degree, language);
            const major = resolveLocalized(edu.major, language);
            const location = resolveLocalized(edu.location, language);
            const description = resolveLocalized(edu.description, language);
            const achievements = resolveLocalizedList(edu.achievements, language);
            const timeSpan = formatTimelineSpan(edu.startYear, edu.endYear, t.education.present);

            return (
              <ScrollReveal key={edu.id} delay={idx * 0.1}>
                <div className="bg-white rounded-xl border border-[#DCE3EC] hover:border-[#496783] p-6 sm:p-8 transition-all duration-200 shadow-xs hover:shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#DCE3EC]/80">
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-lg bg-[#F5F7FA] border border-[#DCE3EC] text-[#142B4A] shrink-0 mt-0.5">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-[#172334]">
                          {edu.institution}
                        </h3>
                        <p className="text-sm font-medium text-[#142B4A] mt-0.5">
                          {degree} · <span className="text-[#496783]">{major}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 sm:gap-1 text-xs text-[#496783] pl-12 sm:pl-0">
                      {timeSpan && (
                        <div className="flex items-center gap-1.5 font-mono">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{timeSpan}</span>
                        </div>
                      )}
                      {location && (
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#5B91C5]" />
                          <span>{location}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {description && (
                    <p className="text-sm text-[#66758A] leading-relaxed mt-4">
                      {description}
                    </p>
                  )}

                  {achievements.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-[#DCE3EC]/60">
                      <ul className="space-y-2">
                        {achievements.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#172334]">
                            <CheckCircle2 className="w-4 h-4 text-[#142B4A] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
};
