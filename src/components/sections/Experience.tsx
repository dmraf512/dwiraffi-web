import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../hooks/useLanguage';
import { experiences } from '../../data/experience';
import { resolveLocalized, resolveLocalizedList, formatTimelineSpan } from '../../lib/utils';
import { ScrollReveal } from '../ui/ScrollReveal';
import { ArrowUpRight } from 'lucide-react';

export const Experience: React.FC = () => {
  const { language, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  return (
    <section id="experience" aria-label="Experience History" className="experience-section">
      <div className="section-shell">
        <ScrollReveal><div className="section-eyebrow light"><span>02 / THE JOURNEY</span><span>EXPERIENCE</span></div><div className="experience-heading"><div><p className="eyebrow-blue">WHERE I HAVE CONTRIBUTED</p><h2>{t.experience.title}<i>.</i></h2></div><p>{t.experience.subtitle}</p></div></ScrollReveal>
        {experiences.length === 0 ? <ScrollReveal><div className="experience-empty"><span>ON THE WAY</span><h3>{t.experience.emptyTitle}</h3><p>{t.experience.emptyDescription}</p></div></ScrollReveal> : <div className="experience-list">
          {experiences.map((exp, index) => {
            const position = resolveLocalized(exp.position, language);
            const employmentType = resolveLocalized(exp.employmentType, language);
            const location = resolveLocalized(exp.location, language);
            const description = resolveLocalized(exp.description, language);
            const responsibilities = resolveLocalizedList(exp.responsibilities, language);
            const dateSpan = formatTimelineSpan(exp.startDate, exp.endDate, t.experience.present);
            return <ScrollReveal key={exp.id} delay={index * .07}><motion.article whileHover={reduceMotion ? undefined : { x: 5 }} className="experience-card">
              <div className="experience-card-index"><span>0{index + 1}</span><b>{dateSpan}</b></div>
              <div className="experience-card-main"><div className="experience-card-title"><div><h3>{position}</h3><p>{exp.organization}</p></div><ArrowUpRight size={19}/></div>
                <div className="experience-tags"><span>{employmentType}</span>{location && <span>{location}</span>}</div>
                {description && <p className="experience-description">{description}</p>}
                {responsibilities.length > 0 && <ul>{responsibilities.map((resp, i) => <li key={i}>{resp}</li>)}</ul>}
                {exp.technologies.length > 0 && <div className="experience-tech">{exp.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>}
              </div>
            </motion.article></ScrollReveal>;
          })}
        </div>}
      </div>
    </section>
  );
};
