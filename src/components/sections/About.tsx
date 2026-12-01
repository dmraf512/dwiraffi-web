import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { profile } from '../../data/profile';
import { resolveLocalized } from '../../lib/utils';
import { ScrollReveal } from '../ui/ScrollReveal';
import { ArrowUpRight } from 'lucide-react';

export const About: React.FC = () => {
  const { language, t } = useLanguage();
  const intro = resolveLocalized(profile.bio.intro, language);
  const passion = resolveLocalized(profile.bio.passion, language);
  const learning = resolveLocalized(profile.bio.learning, language);
  return (
    <section id="about" aria-label="About Me" className="section-editorial about-section">
      <div className="section-shell">
        <ScrollReveal>
          <div className="section-eyebrow"><span>01 / THE PERSON</span><span>ABOUT ME</span></div>
          <div className="about-layout">
            <div className="about-heading"><p className="eyebrow-blue">A LITTLE INTRODUCTION</p><h2>{t.about.title}<i>.</i></h2><p className="about-subtitle">{t.about.subtitle}</p><a href="#contact" className="text-link">LET'S CONNECT <ArrowUpRight size={14}/></a></div>
            <div className="about-body"><p className="about-lead">{intro} <span>{passion}</span></p><div className="about-footnote"><span className="about-asterisk">✳</span><p>{learning}</p></div></div>
          </div>
          <div className="about-index-row"><span>01</span><span>NETWORKING & CYBERSECURITY</span><span>AI & DATA SCIENCE</span><span>SOFTWARE DEVELOPMENT</span></div>
        </ScrollReveal>
      </div>
    </section>
  );
};
