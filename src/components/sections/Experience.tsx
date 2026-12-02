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

  const cardReveal = {
    hidden: (index: number) => ({
      opacity: 0,
      x: reduceMotion ? 0 : index % 2 === 0 ? -35 : 35,
      y: reduceMotion ? 0 : 15
    }),
    visible: {
      opacity: 1,
      x: 0,
      y: 0
    }
  };

  return (
    <section id="experience" aria-label="Experience History" className="experience-section">
      <div className="section-shell">
        <ScrollReveal>
          <div className="section-eyebrow light">
            <span>02 / THE JOURNEY</span>
            <span>EXPERIENCE</span>
          </div>

          <div className="experience-heading">
            <div>
              <p className="eyebrow-blue">WHERE I HAVE CONTRIBUTED</p>
              <h2>{t.experience.title}<i>.</i></h2>
            </div>
            <p>{t.experience.subtitle}</p>
          </div>
        </ScrollReveal>

        {experiences.length === 0 ? (
          <ScrollReveal>
            <div className="experience-empty">
              <span>ON THE WAY</span>
              <h3>{t.experience.emptyTitle}</h3>
              <p>{t.experience.emptyDescription}</p>
            </div>
          </ScrollReveal>
        ) : (
          <div className="experience-timeline">
            <motion.div
              className="experience-timeline-line"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: reduceMotion ? 0 : 1.5, ease: [0.22, 1, 0.36, 1] }}
            />

            <div className="experience-list">
              {experiences.map((exp, index) => {
                const position = resolveLocalized(exp.position, language);
                const employmentType = resolveLocalized(exp.employmentType, language);
                const location = resolveLocalized(exp.location, language);
                const description = resolveLocalized(exp.description, language);
                const responsibilities = resolveLocalizedList(exp.responsibilities, language);
                const dateSpan = formatTimelineSpan(exp.startDate, exp.endDate, t.experience.present);

                return (
                  <motion.article
                    key={exp.id}
                    custom={index}
                    variants={cardReveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.7,
                      delay: reduceMotion ? 0 : (index % 2) * 0.12,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    whileHover={reduceMotion ? undefined : { y: -5 }}
                    className={`experience-card experience-card-animated experience-card-${index % 2 === 0 ? 'left' : 'right'}`}
                  >
                    <div className="experience-card-index">
                      <motion.span
                        initial={reduceMotion ? false : { opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + index * 0.08, duration: 0.45 }}
                      >
                        0{index + 1}
                      </motion.span>
                      <b>{dateSpan}</b>
                    </div>

                    <div className="experience-card-main">
                      <div className="experience-card-title">
                        <div>
                          <h3>{position}</h3>
                          <p>{exp.organization}</p>
                        </div>
                        <ArrowUpRight size={19} />
                      </div>

                      <div className="experience-tags">
                        <span>{employmentType}</span>
                        {location && <span>{location}</span>}
                      </div>

                      {description && <p className="experience-description">{description}</p>}

                      {responsibilities.length > 0 && (
                        <ul>
                          {responsibilities.map((resp, i) => <li key={i}>{resp}</li>)}
                        </ul>
                      )}

                      {exp.technologies.length > 0 && (
                        <div className="experience-tech">
                          {exp.technologies.map((tech) => <span key={tech}>{tech}</span>)}
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};