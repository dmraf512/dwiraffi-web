import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { profile } from '../../data/profile';
import { resolveLocalized } from '../../lib/utils';
import { ScrollReveal } from '../ui/ScrollReveal';
import { ArrowUpRight } from 'lucide-react';

const RichText: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*\*.*?\*\*)/g).map((part, index) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={index}>{part.slice(2, -2)}</strong>
      ) : (
        part
      )
    )}
  </>
);

export const About: React.FC = () => {
  const { language, t } = useLanguage();

  const intro = resolveLocalized(profile.bio.intro, language);
  const passion = resolveLocalized(profile.bio.passion, language);
  const learning = resolveLocalized(profile.bio.learning, language);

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
              <h2>{t.about.title}<i>.</i></h2>
              <p className="about-subtitle">{t.about.subtitle}</p>
              <a href="#contact" className="text-link">
                LET'S CONNECT <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="about-body">
              <p className="about-lead">
                <RichText text={intro} />
              </p>

              <p className="about-description">
                <RichText text={passion} />
              </p>

              <p className="about-career">
                <RichText text={learning} />
              </p>
            </div>
          </div>

          <div className="about-index-row">
            <span>01</span>
            <span>NETWORKING & CYBERSECURITY</span>
            <span>AI & DATA SCIENCE</span>
            <span>SOFTWARE DEVELOPMENT</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
