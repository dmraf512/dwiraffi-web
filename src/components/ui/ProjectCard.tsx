import React, { useState, useRef, useEffect } from 'react';
import { Project, Language } from '../../types';
import { resolveLocalized } from '../../lib/utils';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight, Github, ExternalLink, Layers, Sparkles } from 'lucide-react';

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

    const rotateX = -((y - centerY) / centerY) * 4;
    const rotateY = ((x - centerX) / centerX) * 4;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;

    if (glareRef.current) {
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(circle at ${(x / rect.width * 100).toFixed(1)}% ${(y / rect.height * 100).toFixed(1)}%, rgba(34, 211, 238, 0.22) 0%, transparent 60%)`;
    }
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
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
      className="group relative bg-white rounded-xl border border-[#DCE6F1] hover:border-[#2456A6] overflow-hidden flex flex-col cursor-pointer shadow-xs hover:shadow-xl active:scale-[0.99] transition-all duration-200"
    >
      {/* Cyan sheen highlight on mouse movement */}
      {canHover && !shouldReduceMotion && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="absolute inset-0 z-20 pointer-events-none opacity-0 transition-opacity duration-200"
        />
      )}

      {/* Thumbnail Container with 16:10 aspect ratio */}
      <div className="relative aspect-16/10 bg-[#EDF3FA] overflow-hidden border-b border-[#DCE6F1]">
        {project.thumbnail && !imgError ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-[#2456A6] bg-gradient-to-br from-[#F5F7FA] to-[#EDF3FA]">
            <Layers className="w-10 h-10 mb-2 stroke-1 text-[#2456A6]/70" />
            <span className="text-xs font-mono font-medium text-[#496783]">{project.platform}</span>
          </div>
        )}

        {/* Featured Tag */}
        {project.featured && (
          <div className="absolute top-3 right-3 z-10 bg-[#0B1628]/95 backdrop-blur-xs px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wide text-[#22D3EE] border border-[#2456A6]/60 shadow-xs flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#22D3EE]" />
            <span>{t.projects.featured}</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-white">
        <div>
          {/* Metadata: Category & Platform */}
          <div className="flex items-center gap-2 text-xs text-[#2456A6] mb-2 font-mono font-medium">
            <span>{resolveLocalized(project.category, lang)}</span>
            <span aria-hidden="true" className="text-[#DCE6F1]">·</span>
            <span className="text-[#496783]">{project.platform}</span>
          </div>

          {/* Title with Arrow Up-Right indicator */}
          <div className="flex items-start justify-between gap-2 mb-2.5">
            <h3 className="text-lg font-bold text-[#0B1628] group-hover:text-[#2456A6] tracking-tight flex items-center gap-1.5 transition-colors">
              <span>{project.title}</span>
              <ArrowUpRight className="w-4 h-4 text-[#2456A6] group-hover:text-[#3B82F6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
            </h3>
          </div>

          {/* Short Description */}
          <p className="text-sm text-[#496783] leading-relaxed line-clamp-3 mb-4">
            {resolveLocalized(project.shortDescription, lang)}
          </p>
        </div>

        <div>
          {/* Technology stack badges */}
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#DCE6F1]">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[11px] text-[#0B1628] bg-[#F5F7FA] border border-[#DCE6F1] px-2.5 py-0.5 rounded font-mono font-medium"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="text-[11px] text-[#496783] px-1 py-0.5 font-mono">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          {/* Card Action Row with Clear Links */}
          <div className="mt-4 pt-3 flex items-center justify-between text-xs text-[#496783]">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenDetails(project);
              }}
              className="font-semibold text-[#2456A6] hover:text-[#3B82F6] hover:underline cursor-pointer flex items-center gap-1"
            >
              <span>{t.projects.viewDetails}</span>
              <span aria-hidden="true">→</span>
            </button>

            {/* GitHub & Live Demo Quick Action Links */}
            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#F5F7FA] border border-[#DCE6F1] text-[#496783] hover:text-[#0B1628] hover:border-[#2456A6] hover:bg-[#EDF3FA] transition-colors font-mono text-[11px]"
                  aria-label={`${t.projects.viewCode} - ${project.title}`}
                  title={t.projects.viewCode}
                >
                  <Github className="w-3.5 h-3.5 text-[#2456A6]" />
                  <span className="hidden xs:inline">Code</span>
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#F5F7FA] border border-[#DCE6F1] text-[#496783] hover:text-[#0B1628] hover:border-[#2456A6] hover:bg-[#EDF3FA] transition-colors font-mono text-[11px]"
                  aria-label={`${t.projects.liveDemo} - ${project.title}`}
                  title={t.projects.liveDemo}
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#2456A6]" />
                  <span className="hidden xs:inline">Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
