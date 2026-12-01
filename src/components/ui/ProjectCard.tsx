import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Project, Language } from '../../types';
import { resolveLocalized } from '../../lib/utils';
import { useLanguage } from '../../hooks/useLanguage';
import { ArrowUpRight, Github, Layers } from 'lucide-react';

interface ProjectCardProps { project: Project; lang: Language; onOpenDetails: (project: Project) => void; index?: number; }
export const ProjectCard: React.FC<ProjectCardProps> = ({ project, lang, onOpenDetails, index = 0 }) => {
  const { t } = useLanguage(); const [imgError, setImgError] = useState(false); const reduceMotion = useReducedMotion();
  return <motion.article initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: reduceMotion ? 0 : .55, delay: index * .07 }} whileHover={reduceMotion ? undefined : { y: -7 }} className={`project-card ${index % 2 ? 'project-card-offset' : ''}`}>
    <button type="button" onClick={() => onOpenDetails(project)} className="project-artwork" aria-label={`${t.projects.viewDetails}: ${project.title}`}>
      <div className="project-artwork-top"><span>PROJECT / {String(index + 1).padStart(2, '0')}</span><span>{project.platform}</span></div>
      <div className="project-image-wrap">{project.thumbnail && !imgError ? <motion.img src={project.thumbnail} alt={project.title} referrerPolicy="no-referrer" onError={() => setImgError(true)} loading="lazy" whileHover={reduceMotion ? undefined : { scale: 1.055 }} transition={{ duration: .7 }} /> : <div className="project-image-fallback"><Layers size={42}/><span>{project.platform}</span></div>}</div>
      <span className="project-open"><ArrowUpRight size={21}/></span>
      <span className="project-artwork-caption">{project.featured ? 'FEATURED CASE STUDY' : 'SELECTED EXPERIMENT'}</span>
    </button>
    <div className="project-info"><div className="project-info-kicker"><span>{resolveLocalized(project.category, lang)}</span><span>{String(index + 1).padStart(2, '0')}</span></div>
      <div className="project-title-row"><button type="button" onClick={() => onOpenDetails(project)}><h3>{project.title}</h3></button><button type="button" onClick={() => onOpenDetails(project)} aria-label={`${t.projects.viewDetails}: ${project.title}`} className="project-arrow"><ArrowUpRight size={22}/></button></div>
      <p className="project-description">{resolveLocalized(project.shortDescription, lang)}</p>
      <div className="project-tech">{project.technologies.slice(0, 5).map(tech => <span key={tech}>{tech}</span>)}</div>
      <div className="project-info-bottom"><span>{resolveLocalized(project.status, lang)}</span>{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}><Github size={14}/> SOURCE CODE <ArrowUpRight size={12}/></a>}</div>
    </div>
  </motion.article>;
};
