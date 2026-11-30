import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { skillCategories } from '../../data/skills';
import { resolveLocalized } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';
import { ScrollReveal } from '../ui/ScrollReveal';
import { Network, ShieldCheck, Cpu, Code2, Terminal } from 'lucide-react';

export const Skills: React.FC = () => {
  const { language, t } = useLanguage();

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'networking-infra':
        return <Network className="w-5 h-5 text-[#22D3EE]" />;
      case 'cybersecurity':
        return <ShieldCheck className="w-5 h-5 text-[#22D3EE]" />;
      case 'programming-dev':
        return <Code2 className="w-5 h-5 text-[#22D3EE]" />;
      case 'ai-datascience':
        return <Cpu className="w-5 h-5 text-[#22D3EE]" />;
      case 'tools-tech':
      default:
        return <Terminal className="w-5 h-5 text-[#22D3EE]" />;
    }
  };

  return (
    <section
      id="skills"
      aria-label="Skills and Technical Competencies"
      className="w-full bg-gradient-to-b from-[#0B1628] via-[#0E1E3A] to-[#142B4A] py-20 sm:py-28 border-t border-[#142B4A] relative overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-1/4 w-80 h-80 rounded-full bg-[#22D3EE]/8 blur-3xl pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <SectionHeading
            index="04"
            title={t.skills.title}
            subtitle={t.skills.subtitle}
            dark={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, idx) => {
              const categoryName = resolveLocalized(category.name, language);

              return (
                <ScrollReveal key={category.id} delay={idx * 0.07}>
                  <div className="bg-[#142B4A]/60 backdrop-blur-xs rounded-xl border border-[#2456A6]/40 p-6 hover:border-[#3B82F6] hover:shadow-[0_4px_24px_rgba(59,130,246,0.22)] transition-all duration-200 h-full flex flex-col justify-between group">
                    <div>
                      <div className="flex items-center gap-3 mb-5">
                        <div className="p-2.5 rounded-lg bg-[#0B1628] border border-[#2456A6]/60 text-[#22D3EE] shadow-xs group-hover:scale-105 transition-transform duration-200">
                          {getCategoryIcon(category.id)}
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-white tracking-tight">
                            {categoryName}
                          </h3>
                          <span className="text-xs text-[#22D3EE] font-mono">
                            {category.skills.length} {t.skills.competenciesLabel}
                          </span>
                        </div>
                      </div>

                      {/* Clean Badges without Exaggerated Progress Bars */}
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0B1628]/90 text-[#DCE6F1] border border-[#2456A6]/50 hover:border-[#22D3EE] hover:text-white hover:bg-[#2456A6]/40 transition-all duration-150 font-mono shadow-2xs"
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
      </div>
    </section>
  );
};
