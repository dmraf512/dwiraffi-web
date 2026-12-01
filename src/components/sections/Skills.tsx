import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Network, ShieldCheck, Cpu, Code2, Terminal, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { skillCategories } from '../../data/skills';
import { resolveLocalized } from '../../lib/utils';
import { ScrollReveal } from '../ui/ScrollReveal';

export const Skills: React.FC = () => {
  const { language, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState(skillCategories[0]?.id);

  const getCategoryIcon = (id: string) => {
    const iconClass = 'w-5 h-5 stroke-[1.5]';

    switch (id) {
      case 'networking-infra':
        return <Network className={iconClass} />;
      case 'cybersecurity':
        return <ShieldCheck className={iconClass} />;
      case 'programming-dev':
        return <Code2 className={iconClass} />;
      case 'ai-datascience':
        return <Cpu className={iconClass} />;
      default:
        return <Terminal className={iconClass} />;
    }
  };

  const selectedCategory = skillCategories.find(
    (category) => category.id === activeCategory
  ) ?? skillCategories[0];

  if (!selectedCategory) return null;

  const categoryIndex = skillCategories.findIndex(
    (category) => category.id === selectedCategory.id
  );

  return (
    <section
      id="skills"
      aria-label="Skills and Technical Competencies"
      className="w-full bg-[#F0EFEA] py-14 sm:py-20 border-t border-line"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10 sm:mb-14">
            <div>
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
                Expertise
              </span>

              <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-ink leading-tight">
                {t.skills.title}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-muted leading-relaxed max-w-sm">
              {t.skills.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-[#D5D5CE]">
          <div className="lg:col-span-5 lg:border-r border-[#D5D5CE]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1">
              {skillCategories.map((category, index) => {
                const isActive = category.id === activeCategory;

                return (
                  <motion.button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    whileHover={reduceMotion ? undefined : { x: 4 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                    aria-pressed={isActive}
                    className={`group relative flex items-center gap-4 text-left px-4 sm:px-5 py-5 border-b border-[#D5D5CE] transition-colors duration-300 ${
                      isActive
                        ? 'bg-[#E6E5DF]'
                        : 'hover:bg-[#EAE9E3]'
                    }`}
                  >
                    <span className={`font-mono text-[10px] tracking-wider ${
                      isActive ? 'text-accent' : 'text-[#A5A59D]'
                    }`}>
                      0{index + 1}
                    </span>

                    <span className={`shrink-0 transition-colors duration-300 ${
                      isActive ? 'text-accent' : 'text-[#777873] group-hover:text-ink'
                    }`}>
                      {getCategoryIcon(category.id)}
                    </span>

                    <span className={`flex-1 text-sm sm:text-base font-medium tracking-tight transition-colors duration-300 ${
                      isActive ? 'text-ink' : 'text-[#777873] group-hover:text-ink'
                    }`}>
                      {resolveLocalized(category.name, language)}
                    </span>

                    <ArrowUpRight
                      size={16}
                      className={`transition-all duration-300 ${
                        isActive
                          ? 'text-accent opacity-100 translate-x-0'
                          : 'text-[#A5A59D] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0'
                      }`}
                    />

                    {isActive && (
                      <motion.span
                        layoutId="active-skill-indicator"
                        className="absolute left-0 top-0 bottom-0 w-[3px] bg-accent"
                        transition={{ duration: reduceMotion ? 0 : 0.25 }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 px-1 sm:px-7 lg:px-10 py-8 sm:py-10 min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory.id}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.25 }}
              >
                <div className="flex items-center justify-between gap-4 mb-8">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Selected Expertise
                    </span>

                    <h3 className="mt-3 text-xl sm:text-2xl font-semibold text-ink tracking-tight">
                      {resolveLocalized(selectedCategory.name, language)}
                    </h3>
                  </div>

                  <span className="font-mono text-xs text-muted border border-[#D5D5CE] px-3 py-2 shrink-0">
                    {String(categoryIndex + 1).padStart(2, '0')} / {String(skillCategories.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="h-px bg-[#D5D5CE] mb-7" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedCategory.skills.map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.3,
                        delay: reduceMotion ? 0 : index * 0.045
                      }}
                      whileHover={reduceMotion ? undefined : { y: -3 }}
                      className="group flex items-center justify-between gap-3 border border-[#D5D5CE] bg-[#F7F6F2] px-4 py-4 hover:border-accent/50 hover:bg-white transition-colors duration-300"
                    >
                      <span className="text-sm text-[#494A45] group-hover:text-ink transition-colors">
                        {skill}
                      </span>

                      <span className="w-1.5 h-1.5 rounded-full bg-[#C4C4BC] group-hover:bg-accent transition-colors shrink-0" />
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 pt-5 border-t border-[#D5D5CE] flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                    Technical competencies
                  </span>

                  <span className="font-mono text-xs text-accent">
                    {selectedCategory.skills.length} Skills
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
