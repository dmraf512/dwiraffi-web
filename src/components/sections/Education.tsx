import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../hooks/useLanguage';
import { educationList } from '../../data/education';
import { resolveLocalized, resolveLocalizedList } from '../../lib/utils';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GraduationCap, ArrowUpRight } from 'lucide-react';

const educationReveal = {
  hidden: (index: number) => ({
    opacity: 0, y: 34,
    rotate: index % 2 === 0 ? -1.2 : 1.2,
    filter: 'blur(5px)',
  }),
  visible: (index: number) => ({
    opacity: 1, y: 0, rotate: 0, filter: 'blur(0px)',
    transition: {
      duration: 0.75, delay: index * 0.13,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export const Education: React.FC = () => {
  const { language, t } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <section id="education" aria-label="Education History" className="section-editorial education-section">
      <div className="section-shell">
        <ScrollReveal>
          <div className="section-eyebrow"><span>03 / THE FOUNDATION</span><span>EDUCATION</span></div>
          <div className="education-heading">
            <div><p className="eyebrow-blue">LEARNING NEVER STOPS</p><h2>{t.education.title}<i>.</i></h2></div>
            <p>{t.education.subtitle}</p>
          </div>
        </ScrollReveal>

        <div className="education-grid">
          {educationList.map((edu, idx) => {
            const degree = resolveLocalized(edu.degree, language);
            const major = resolveLocalized(edu.major, language);
            const location = resolveLocalized(edu.location, language);
            const description = resolveLocalized(edu.description, language);
            const achievements = resolveLocalizedList(edu.achievements, language);
            const timeSpan = `${edu.startYear} — ${edu.endYear ?? t.experience.present}`;

            return (
              <motion.article
                key={edu.id}
                custom={idx}
                variants={educationReveal}
                initial={reduceMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.18 }}
                whileHover={reduceMotion ? undefined : { y: -6 }}
                className={`education-card education-card-${idx % 2 === 0 ? 'primary' : 'secondary'}`}
              >
                <motion.span
                  className="education-card-progress"
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, delay: idx * 0.13 + 0.2, ease: [0.22, 1, 0.36, 1] as const }}
                />
                <div className="education-card-top">
                  <motion.span
                    initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.13 + 0.25, duration: 0.45 }}
                  >
                    0{idx + 1} / ACADEMIC RECORD
                  </motion.span>
                  <GraduationCap size={21} />
                </div>
                <p className="education-date">{timeSpan}</p>
                <h3>{edu.institution}</h3>
                <p className="education-degree">{degree} <span>·</span> {major}</p>
                {location && <p className="education-location">{location}</p>}
                {description && <p className="education-description">{description}</p>}
                {achievements.length > 0 && <ul>{achievements.map((item, i) => <li key={i}>{item}</li>)}</ul>}
                <div className="education-card-bottom"><span>EDUCATION</span><ArrowUpRight size={16} /></div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
