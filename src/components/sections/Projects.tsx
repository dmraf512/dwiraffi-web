import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { projects } from '../../data/projects';
import { Project } from '../../types';
import { filterProjects } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';
import { ProjectCard } from '../ui/ProjectCard';
import { ProjectModal } from '../ui/ProjectModal';
import { ScrollReveal } from '../ui/ScrollReveal';

export const Projects: React.FC = () => {
  const { language, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filterTabs = [
    { id: 'all', label: t.projects.allFilter },
    { id: 'android', label: 'Android' },
    { id: 'web', label: 'Web Apps' },
    { id: 'networking', label: 'Networking Lab' }
  ];

  const filteredProjects = filterProjects(projects, activeFilter, language);

  return (
    <section
      id="projects"
      aria-label="Selected Projects"
      className="py-16 sm:py-24 border-t border-[#DCE3EC] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <SectionHeading
            index="05"
            title={t.projects.title}
            subtitle={t.projects.subtitle}
          />

          {/* Filter controls: Segmented control with Midnight Blue palette */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center p-1 bg-[#DCE3EC]/50 rounded-lg border border-[#DCE3EC] self-start sm:self-auto shrink-0 mb-4 sm:mb-14 overflow-x-auto max-w-full"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeFilter === tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-white text-[#142B4A] shadow-xs font-semibold'
                    : 'text-[#66758A] hover:text-[#142B4A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid with 3D Tilt Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              lang={language}
              onOpenDetails={(p) => setSelectedProject(p)}
            />
          ))}
        </div>

        {/* Project Detail Modal */}
        <ProjectModal
          project={selectedProject}
          isOpen={Boolean(selectedProject)}
          onClose={() => setSelectedProject(null)}
          lang={language}
        />
      </ScrollReveal>
    </section>
  );
};
