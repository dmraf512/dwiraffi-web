import React, { useState, useRef, useEffect } from 'react';
import { Project, Language } from '../../types';
import { resolveLocalized } from '../../lib/utils';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight, Github, ExternalLink, Layers } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  lang: Language;
  onOpenDetails: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  lang,
  onOpenDetails
}) => {
  const { t } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // Only enable 3D tilt on devices with a fine pointer (mouse/trackpad) and hover capability
    const mql = window.matchMedia('(hover: hover) and (pointer: fine)');
    setCanHover(mql.matches);

    const handler = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  const handleMouseEnter = () => {
    if (!cardRef.current || !canHover || shouldReduceMotion) return;
    cardRef.current.style.transition = 'transform 0.12s ease-out';
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !canHover || shouldReduceMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Restrained subtle tilt (maximum 5 degrees)
    const rotateX = -((y - centerY) / centerY) * 5;
    const rotateY = ((x - centerX) / centerX) * 5;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;

    if (glareRef.current) {
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(circle at ${(x / rect.width * 100).toFixed(1)}% ${(y / rect.height * 100).toFixed(1)}%, rgba(91, 145, 197, 0.18) 0%, transparent 60%)`;
    }
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    // Smooth spring-like return when mouse leaves
    cardRef.current.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onClick={() => onOpenDetails(project)}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        willChange: 'transform'
      }}
      className="group relative bg-white rounded-xl border border-[#DCE3EC] hover:border-[#496783] overflow-hidden flex flex-col cursor-pointer shadow-xs hover:shadow-md active:scale-[0.99] transition-all duration-200"
    >
      {/* Subtle sheen highlight in Midnight Blue accent for physical tactile depth on desktop */}
      {canHover && !shouldReduceMotion && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="absolute inset-0 z-20 pointer-events-none opacity-0 transition-opacity duration-200"
        />
      )}

      {/* Thumbnail */}
      <div className="relative aspect-16/10 bg-[#F5F7FA] overflow-hidden border-b border-[#DCE3EC]">
        {project.thumbnail && !imgError ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-[#496783]">
            <Layers className="w-8 h-8 mb-2 stroke-1" />
            <span className="text-xs font-mono">{project.platform}</span>
          </div>
        )}

        {/* Featured Tag */}
        {project.featured && (
          <div className="absolute top-3 right-3 z-10 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wide text-[#142B4A] border border-[#DCE3EC] shadow-xs">
            {t.projects.featured}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-white">
        <div>
          {/* Metadata */}
          <div className="flex items-center gap-2 text-xs text-[#496783] mb-2 font-mono">
            <span>{resolveLocalized(project.category, lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{project.platform}</span>
          </div>

          {/* Title */}
          <div className="flex items-start justify-between gap-2 mb-2.5">
            <h3 className="text-lg font-semibold text-[#172334] group-hover:text-[#142B4A] tracking-tight flex items-center gap-1.5">
              <span>{project.title}</span>
              <ArrowUpRight className="w-4 h-4 text-[#496783] group-hover:text-[#5B91C5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
            </h3>
          </div>

          {/* Short Description */}
          <p className="text-sm text-[#66758A] leading-relaxed line-clamp-3 mb-4">
            {resolveLocalized(project.shortDescription, lang)}
          </p>
        </div>

        <div>
          {/* Technology stack */}
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#DCE3EC]/80">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[11px] text-[#496783] bg-[#F5F7FA] border border-[#DCE3EC] px-2 py-0.5 rounded font-mono"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="text-[11px] text-[#66758A] px-1 py-0.5 font-mono">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          {/* Card Action Row */}
          <div className="mt-4 pt-3 flex items-center justify-between text-xs text-[#66758A]">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenDetails(project);
              }}
              className="font-medium text-[#142B4A] hover:text-[#5B91C5] hover:underline"
            >
              {t.projects.viewDetails} →
            </button>

            <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#496783] hover:text-[#142B4A] p-1.5 rounded-md hover:bg-[#F5F7FA] transition-colors"
                  aria-label={`${t.projects.viewCode} - ${project.title}`}
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#496783] hover:text-[#142B4A] p-1.5 rounded-md hover:bg-[#F5F7FA] transition-colors"
                  aria-label={`${t.projects.liveDemo} - ${project.title}`}
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
