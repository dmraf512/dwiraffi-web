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
      className="w-full bg-gradient-to-b from-[#142B4A] via-[#0E1E3A] to-[#0B1628] py-20 sm:py-28 border-t border-[#142B4A] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <SectionHeading
            index="07"
            title={t.achievements.title}
            subtitle={t.achievements.subtitle}
            dark={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((item, idx) => {
              const title = resolveLocalized(item.title, language);
              const description = resolveLocalized(item.description, language);

              return (
                <ScrollReveal key={item.id} delay={idx * 0.1}>
                  <div className="bg-[#142B4A]/60 backdrop-blur-xs rounded-xl border border-[#2456A6]/40 p-6 hover:border-[#22D3EE] transition-all duration-200 shadow-md hover:shadow-[0_4px_24px_rgba(34,211,238,0.2)] flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#DCE6F1] mb-3">
                        <div className="flex items-center gap-1.5 font-semibold text-[#22D3EE]">
                          <Trophy className="w-4 h-4 text-[#22D3EE]" />
                          <span>{item.organizer}</span>
                        </div>
                        <div className="flex items-center gap-1 font-mono text-[#DCE6F1]/80">
                          <Calendar className="w-3.5 h-3.5 text-[#2456A6]" />
                          <span>{item.date}</span>
                        </div>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">
                        {title}
                      </h3>

                      <p className="text-sm text-[#DCE6F1]/90 leading-relaxed">
                        {description}
                      </p>
                    </div>

                    {item.proofUrl && (
                      <div className="pt-4 mt-4 border-t border-[#2456A6]/40 text-xs">
                        <a
                          href={item.proofUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#22D3EE] hover:text-white hover:underline transition-colors"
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
      </div>
    </section>
  );
};
