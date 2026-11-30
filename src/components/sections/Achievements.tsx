import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { achievements } from '../../data/achievements';
import { resolveLocalized } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';
import { ScrollReveal } from '../ui/ScrollReveal';
import { Trophy, Calendar } from 'lucide-react';

export const Achievements: React.FC = () => {
  const { language, t } = useLanguage();

  if (achievements.length === 0) {
    return null;
  }

  return (
    <section
      id="achievements"
      aria-label="Achievements & Honors"
      className="py-16 sm:py-24 border-t border-[#DCE3EC] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <ScrollReveal>
        <SectionHeading
          index="07"
          title={t.achievements.title}
          subtitle={t.achievements.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item, idx) => {
            const title = resolveLocalized(item.title, language);
            const description = resolveLocalized(item.description, language);

            return (
              <ScrollReveal key={item.id} delay={idx * 0.1}>
                <div className="bg-white rounded-xl border border-[#DCE3EC] p-6 hover:border-[#496783] transition-all duration-200 shadow-xs hover:shadow-sm flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#496783] mb-3">
                      <div className="flex items-center gap-1.5 font-semibold text-[#142B4A]">
                        <Trophy className="w-4 h-4 text-[#142B4A]" />
                        <span>{item.organizer}</span>
                      </div>
                      <div className="flex items-center gap-1 font-mono">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.date}</span>
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#172334] mb-2 leading-snug">
                      {title}
                    </h3>

                    <p className="text-sm text-[#66758A] leading-relaxed">
                      {description}
                    </p>
                  </div>

                  {item.proofUrl && (
                    <div className="pt-4 mt-4 border-t border-[#DCE3EC]/80 text-xs">
                      <a
                        href={item.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#142B4A] hover:text-[#5B91C5] hover:underline"
                      >
                        {t.achievements.viewVerification}
                      </a>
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
