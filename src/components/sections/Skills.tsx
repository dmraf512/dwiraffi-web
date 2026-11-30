import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { skillCategories } from '../../data/skills';
import { resolveLocalized } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';
import { ScrollReveal } from '../ui/ScrollReveal';
import { Network, ShieldCheck, Cpu, Code2 } from 'lucide-react';

export const Skills: React.FC = () => {
  const { language, t } = useLanguage();

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'networking':
        return <Network className="w-5 h-5 text-[#142B4A]" />;
      case 'cybersecurity':
        return <ShieldCheck className="w-5 h-5 text-[#142B4A]" />;
      case 'ai-datascience':
        return <Cpu className="w-5 h-5 text-[#142B4A]" />;
      case 'development':
      default:
        return <Code2 className="w-5 h-5 text-[#142B4A]" />;
    }
  };

  return (
    <section
      id="skills"
      aria-label="Skills and Technical Competencies"
      className="py-16 sm:py-24 border-t border-[#DCE3EC] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <ScrollReveal>
        <SectionHeading
          index="04"
          title={t.skills.title}
          subtitle={t.skills.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => {
            const categoryName = resolveLocalized(category.name, language);

            return (
              <ScrollReveal key={category.id} delay={idx * 0.08}>
                <div className="bg-white rounded-xl border border-[#DCE3EC] p-6 sm:p-7 hover:border-[#496783] transition-all duration-200 shadow-xs hover:shadow-sm h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <div className="p-2.5 rounded-lg bg-[#F5F7FA] border border-[#DCE3EC] text-[#142B4A]">
                        {getCategoryIcon(category.id)}
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-[#172334]">
                          {categoryName}
                        </h3>
                        <span className="text-xs text-[#496783] font-mono">
                          {category.skills.length} {t.skills.competenciesLabel}
                        </span>
                      </div>
                    </div>

                    {/* Skills unboxed tags with Midnight Blue styling */}
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F5F7FA] text-[#142B4A] border border-[#DCE3EC] hover:border-[#496783] hover:bg-[#DCE3EC]/30 transition-all duration-150 font-mono"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
};
