import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../hooks/useLanguage';
import { projects } from '../../data/projects';
import { Project } from '../../types';
import { filterProjects } from '../../lib/utils';
import { ProjectCard } from '../ui/ProjectCard';
import { ProjectModal } from '../ui/ProjectModal';
import { ArrowUpRight } from 'lucide-react';

export const Projects: React.FC = () => {
  const { language, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const reduceMotion = useReducedMotion();
  const filterTabs = [{ id: 'all', label: t.projects.allFilter }, { id: 'android', label: 'Android' }, { id: 'web', label: 'Web Apps' }];
  const filteredProjects = filterProjects(projects, activeFilter, language);
  return <section id="projects" aria-label="Selected Projects" className="projects-section"><div className="section-shell wide-shell">
    <div className="section-eyebrow"><span>05 / SELECTED WORK</span><span>PROJECT INDEX · {String(projects.length).padStart(2, '0')} ITEMS</span></div>
    <div className="projects-heading"><div><p className="eyebrow-blue">IDEAS INTO INTERFACES</p><h2>{t.projects.title}<i>.</i></h2><p>{t.projects.subtitle}</p></div><div className="project-filter" role="tablist" aria-label="Filter projects by category">{filterTabs.map(tab => <button key={tab.id} type="button" role="tab" aria-selected={activeFilter === tab.id} onClick={() => setActiveFilter(tab.id)} className={activeFilter === tab.id ? 'active' : ''}>{tab.label}</button>)}</div></div>
    <AnimatePresence mode="wait">{filteredProjects.length ? <motion.div key={activeFilter} initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : .28 }} className="projects-grid">{filteredProjects.map((project, index) => <ProjectCard key={project.id} project={project} lang={language} onOpenDetails={setSelectedProject} index={index}/>)}</motion.div> : <p className="py-16 text-center text-sm text-muted">No projects found.</p>}</AnimatePresence>
    {/*<div className="projects-bottom-note"><span>MORE EXPERIMENTS ARE IN PROGRESS</span><ArrowUpRight size={16}/></div>*/}
    <ProjectModal project={selectedProject} isOpen={Boolean(selectedProject)} onClose={() => setSelectedProject(null)} lang={language}/>
  </div></section>;
};
