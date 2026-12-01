import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Project, Language } from '../../types';
import { resolveLocalized } from '../../lib/utils';
import { useLanguage } from '../../hooks/useLanguage';
import { ArrowUpRight, Github, Layers } from 'lucide-react';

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
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.5, ease: 'easeOut' }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      className="group min-w-0"
    >
      <button
        type="button"
        onClick={() => onOpenDetails(project)}
        className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
        aria-label={`${t.projects.viewDetails}: ${project.title}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[#ECEBE5]">
          {project.thumbnail && !imgError ? (
            <motion.img
              src={project.thumbnail}
              alt={project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              loading="lazy"
              whileHover={reduceMotion ? undefined : { scale: 1.06 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-muted">
              <Layers size={38} strokeWidth={1} />
              <span className="mt-3 text-xs font-mono">{project.platform}</span>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none" />

          <span className="absolute top-4 left-4 bg-paper/95 backdrop-blur-sm px-3 py-1.5 text-[10px] uppercase tracking-wider text-ink">
            {project.featured ? 'Featured Project' : project.platform}
          </span>

          <motion.span
            initial={false}
            animate={reduceMotion ? {} : undefined}
            className="absolute bottom-4 right-4 w-12 h-12 flex items-center justify-center bg-paper text-ink translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
          >
            <ArrowUpRight size={21} />
          </motion.span>
        </div>
      </button>

      <div className="pt-5">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-muted">
            {resolveLocalized(project.category, lang)}
          </span>

          <span className="font-mono text-xs text-muted/70">
            {String(project.id === 'velora' ? 1 : project.id === 'keripik-bawang-management' ? 2 : 0).padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-start justify-between gap-4">
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="text-left cursor-pointer focus-visible:outline-none focus-visible:text-accent"
          >
            <h3 className="font-serif text-2xl sm:text-3xl text-ink leading-tight group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>
          </button>

          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            aria-label={`${t.projects.viewDetails}: ${project.title}`}
            className="mt-1 shrink-0 text-muted hover:text-accent hover:-translate-y-1 hover:translate-x-1 transition-all duration-300"
          >
            <ArrowUpRight size={20} strokeWidth={1.5} />
          </button>
        </div>

        <p className="mt-3 text-sm leading-6 text-muted max-w-xl">
          {resolveLocalized(project.shortDescription, lang)}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 border border-line text-[10px] tracking-wide text-ink/70 hover:border-accent/50 hover:text-accent transition-colors duration-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-line flex items-center justify-between gap-3">
          <span className="text-[10px] font-mono uppercase tracking-wider text-muted">
            {project.platform}
          </span>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${t.projects.viewCode} - ${project.title}`}
              className="inline-flex items-center gap-2 text-xs text-muted hover:text-accent transition-colors group/link"
            >
              <Github size={14} />
              GitHub
              <ArrowUpRight size={12} className="opacity-0 -translate-y-1 group-hover/link:opacity-100 group-hover/link:translate-y-0 transition-all" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};
