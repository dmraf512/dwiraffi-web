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
  ];

  const filteredProjects = filterProjects(projects, activeFilter, language);

  return (
    <section
      id="projects"
      aria-label="Selected Projects"
      className="w-full bg-gradient-to-b from-[#F5F7FA] via-[#EDF3FA] to-[#DCE6F1]/50 py-20 sm:py-28 border-t border-[#2456A6]/20 relative overflow-hidden"
    >
      {/* Background Decorative Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: `linear-gradient(#2456A6 1px, transparent 1px), linear-gradient(to right, #2456A6 1px, transparent 1px)`,
          backgroundSize: '36px 36px'
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <SectionHeading
              index="05"
              title={t.projects.title}
              subtitle={t.projects.subtitle}
              dark={false}
            />

            {/* Filter controls: Segmented control with Deep Navy palette */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex items-center p-1 bg-[#DCE6F1] rounded-lg border border-[#DCE6F1] self-start sm:self-auto shrink-0 mb-4 sm:mb-14 overflow-x-auto max-w-full shadow-2xs"
            >
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeFilter === tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 whitespace-nowrap cursor-pointer ${
                    activeFilter === tab.id
                      ? 'bg-[#0B1628] text-white shadow-xs font-semibold'
                      : 'text-[#496783] hover:text-[#0B1628]'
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
      </div>
    </section>
  );
};
