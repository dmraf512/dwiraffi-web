import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../hooks/useLanguage';
import { profile } from '../../data/profile';
import { resolveLocalized } from '../../lib/utils';
import { ScrollReveal } from '../ui/ScrollReveal';
import { ArrowUpRight } from 'lucide-react';

const RichText: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*\*.*?\*\*)/g).map((part, index) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong className="about-highlight" key={index}>
          {part.slice(2, -2)}
        </strong>
      ) : (
        part
      )
    )}
  </>
);

export const About: React.FC = () => {
  const { language, t } = useLanguage();
  const reduceMotion = useReducedMotion();

  const intro = resolveLocalized(profile.bio.intro, language);
  const passion = resolveLocalized(profile.bio.passion, language);
  const learning = resolveLocalized(profile.bio.learning, language);

  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 28 },
    visible: { opacity: 1, y: 0 }
  };

  const transition = {
    duration: reduceMotion ? 0 : 0.7,
    ease: [0.22, 1, 0.36, 1] as const
  };

  return (
    <section id="about" aria-label="About Me" className="section-editorial about-section">
      <div className="section-shell">
        <ScrollReveal>
          <div className="section-eyebrow">
            <span>01 / THE PERSON</span>
            <span>ABOUT ME</span>
          </div>

          <div className="about-layout">
            <div className="about-heading">
              <p className="eyebrow-blue">A LITTLE INTRODUCTION</p>

              <div className="about-title-mask">
  <motion.h2
    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
  >
    {t.about.title}<i>.</i>
  </motion.h2>
</div>

              <motion.p
                className="about-subtitle"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                transition={{ ...transition, delay: 0.15 }}
              >
                {t.about.subtitle}
              </motion.p>

              <motion.a
                href="#contact"
                className="text-link about-connect-link"
                whileHover={reduceMotion ? undefined : { x: 6 }}
                transition={{ duration: 0.25 }}
              >
                LET'S CONNECT <ArrowUpRight size={14} />
              </motion.a>
            </div>

            <motion.div
              className="about-body"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: reduceMotion ? 0 : 0.17
                  }
                }
              }}
            >
              <motion.p
                className="about-lead"
                variants={reveal}
                transition={transition}
              >
                <RichText text={intro} />
              </motion.p>

              <motion.p
                className="about-description"
                variants={reveal}
                transition={transition}
              >
                <RichText text={passion} />
              </motion.p>

              <motion.p
                className="about-career"
                variants={reveal}
                transition={transition}
              >
                <RichText text={learning} />
              </motion.p>
            </motion.div>
          </div>

          <motion.div
            className="about-index-row"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: reduceMotion ? 0 : 0.1
                }
              }
            }}
          >
            {[
              '01',
              'NETWORKING & CYBERSECURITY',
              'AI & DATA SCIENCE',
              'SOFTWARE DEVELOPMENT'
            ].map((item, index) => (
              <motion.span
                key={item}
                variants={reveal}
                transition={transition}
                className={index === 0 ? 'about-index-number' : ''}
              >
                {item}
              </motion.span>
            ))}
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
};