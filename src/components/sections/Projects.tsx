import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../hooks/useLanguage';
import { projects } from '../../data/projects';
import { Project } from '../../types';
import { filterProjects } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';
import { ProjectCard } from '../ui/ProjectCard';
import { ProjectModal } from '../ui/ProjectModal';

export const Projects: React.FC = () => {
  const { language, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const reduceMotion = useReducedMotion();

  const filterTabs = [
    { id: 'all', label: t.projects.allFilter },
    { id: 'android', label: 'Android' },
    { id: 'web', label: 'Web Apps' },
  ];

  const filteredProjects = filterProjects(projects, activeFilter, language);

  return (
    <section
      id="projects"
      aria-label="Selected Projects"
      className="w-full bg-paper py-14 sm:py-20 border-t-2 border-[#D5D5CE]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16">
          <SectionHeading
            title={t.projects.title}
            subtitle={t.projects.subtitle}
            dark={false}
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex items-center gap-5 border-b border-line w-fit"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative pb-3 text-sm transition-colors duration-300 ${
                  activeFilter === tab.id
                    ? 'text-ink font-semibold'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {tab.label}
                {activeFilter === tab.id && (
                  <motion.span
                    layoutId="project-filter-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                    transition={{ duration: reduceMotion ? 0 : 0.25 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {filteredProjects.length > 0 ? (
            <motion.div
              key={activeFilter}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-16 lg:gap-y-20"
            >
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  lang={language}
                  onOpenDetails={setSelectedProject}
                />
              ))}
            </motion.div>
          ) : (
            <motion.p
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16 text-center text-sm text-muted"
            >
              No projects found.
            </motion.p>
          )}
        </AnimatePresence>

        <ProjectModal
          project={selectedProject}
          isOpen={Boolean(selectedProject)}
          onClose={() => setSelectedProject(null)}
          lang={language}
        />
      </div>
    </section>
  );
};
