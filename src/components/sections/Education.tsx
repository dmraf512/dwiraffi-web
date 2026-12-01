import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { educationList } from '../../data/education';
import { resolveLocalized, resolveLocalizedList } from '../../lib/utils';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GraduationCap, ArrowUpRight } from 'lucide-react';

export const Education: React.FC = () => {
  const { language, t } = useLanguage();
  return <section id="education" aria-label="Education History" className="section-editorial education-section"><div className="section-shell">
    <ScrollReveal><div className="section-eyebrow"><span>03 / THE FOUNDATION</span><span>EDUCATION</span></div><div className="education-heading"><div><p className="eyebrow-blue">LEARNING NEVER STOPS</p><h2>{t.education.title}<i>.</i></h2></div><p>{t.education.subtitle}</p></div></ScrollReveal>
    <div className="education-grid">{educationList.map((edu, idx) => {
      const degree = resolveLocalized(edu.degree, language); const major = resolveLocalized(edu.major, language); const location = resolveLocalized(edu.location, language); const description = resolveLocalized(edu.description, language); const achievements = resolveLocalizedList(edu.achievements, language); const timeSpan = `${edu.startYear} — ${edu.endYear ?? t.experience.present}`;
      return <ScrollReveal key={edu.id} delay={idx * .08}><article className="education-card"><div className="education-card-top"><span>0{idx + 1} / ACADEMIC RECORD</span><GraduationCap size={21}/></div><p className="education-date">{timeSpan}</p><h3>{edu.institution}</h3><p className="education-degree">{degree} <span>·</span> {major}</p>{location && <p className="education-location">{location}</p>}{description && <p className="education-description">{description}</p>}{achievements.length > 0 && <ul>{achievements.map((item, i) => <li key={i}>{item}</li>)}</ul>}<div className="education-card-bottom"><span>EDUCATION</span><ArrowUpRight size={16}/></div></article></ScrollReveal>;
    })}</div>
  </div></section>;
};
