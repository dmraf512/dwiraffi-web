import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Project, Language } from '../../types';
import { resolveLocalized, resolveLocalizedList } from '../../lib/utils';
import { useLanguage } from '../../hooks/useLanguage';
import { X, ExternalLink, Github, Layers, ArrowUpRight } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  isOpen,
  onClose,
  lang
}) => {
  const { t } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setImgError(false);
  }, [project]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const features = resolveLocalizedList(project.details.features, lang);
  const overview = resolveLocalized(project.details.overview, lang);
  const background = resolveLocalized(project.details.background, lang);
  const objectives = resolveLocalized(project.details.objectives, lang);
  const challenges = resolveLocalized(project.details.challenges, lang);

  const DetailBlock = ({
    title,
    children
  }: {
    title: string;
    children: React.ReactNode;
  }) => (
    <section className="border-t border-line pt-4 sm:pt-5">
      <h4 className="text-[10px] uppercase tracking-[0.16em] font-mono text-muted mb-3">
        {title}
      </h4>
      {children}
    </section>
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-5"
    >
      <motion.button
        type="button"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.2 }}
        className="absolute inset-0 bg-ink/75 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close dialog"
      />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-4xl max-h-[94vh] bg-paper text-ink overflow-hidden flex flex-col shadow-2xl"
      >
        <header className="relative flex items-start justify-between gap-5 px-5 sm:px-9 py-5 sm:py-6 border-b border-line">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.13em] font-mono text-muted mb-2">
              <span>{resolveLocalized(project.category, lang)}</span>
              <span>·</span>
              <span>{project.platform}</span>
              <span>·</span>
              <span>{resolveLocalized(project.status, lang)}</span>
            </div>

            <h3
              id="modal-project-title"
              className="font-serif text-2xl sm:text-4xl leading-tight"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.projects.close}
            className="shrink-0 p-2 border border-line text-muted hover:bg-ink hover:text-white hover:rotate-90 transition-all duration-300"
          >
            <X size={19} />
          </button>
        </header>

        <div className="overflow-y-auto px-5 sm:px-9 py-5 sm:py-7 space-y-7 sm:space-y-9">
          <div className="relative aspect-[16/9] bg-[#ECEBE5] overflow-hidden">
            {project.thumbnail && !imgError ? (
              <img
                src={project.thumbnail}
                alt={project.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-muted">
                <Layers size={40} strokeWidth={1} />
                <span className="mt-3 text-xs font-mono">{project.platform}</span>
              </div>
            )}

            <span className="absolute bottom-3 left-3 bg-paper/95 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider">
              Project Overview
            </span>
          </div>

          <DetailBlock title={t.projects.overview}>
            <p className="text-sm sm:text-base leading-7 text-ink/80 max-w-3xl">
              {overview}
            </p>
          </DetailBlock>

          {(background || objectives) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
              {background && (
                <DetailBlock title={t.projects.background}>
                  <p className="text-sm leading-7 text-muted">{background}</p>
                </DetailBlock>
              )}

              {objectives && (
                <DetailBlock title={t.projects.objectives}>
                  <p className="text-sm leading-7 text-muted">{objectives}</p>
                </DetailBlock>
              )}
            </div>
          )}

          {features.length > 0 && (
            <DetailBlock title={t.projects.keyFeatures}>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex gap-3 text-sm leading-6 text-ink/80">
                    <span className="font-mono text-xs text-accent mt-1">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </DetailBlock>
          )}

          {challenges && (
            <DetailBlock title={t.projects.challenges}>
              <p className="text-sm leading-7 text-muted max-w-3xl">{challenges}</p>
            </DetailBlock>
          )}

          <DetailBlock title={t.projects.techStack}>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 border border-line text-xs text-ink/80 hover:border-accent/50 hover:text-accent transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </DetailBlock>
        </div>

        <footer className="px-5 sm:px-9 py-4 border-t border-line flex flex-wrap items-center justify-between gap-4 bg-[#F0EFEA]">
          <div className="flex flex-wrap items-center gap-5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-muted hover:text-accent transition-colors"
              >
                <Github size={15} />
                {t.projects.viewCode}
                <ArrowUpRight size={12} />
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-muted hover:text-accent transition-colors"
              >
                <ExternalLink size={15} />
                {t.projects.liveDemo}
                <ArrowUpRight size={12} />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium text-accent hover:text-ink transition-colors"
          >
            {t.projects.close}
          </button>
        </footer>
      </motion.div>
    </div>
  );
};
