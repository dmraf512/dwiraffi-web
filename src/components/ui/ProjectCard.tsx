import React, { useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { Project, Language } from '../../types';
import { resolveLocalized } from '../../lib/utils';
import { useLanguage } from '../../hooks/useLanguage';
import { ArrowUpRight, Github, Layers } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  lang: Language;
  onOpenDetails: (project: Project) => void;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  lang,
  onOpenDetails,
  index = 0,
}) => {
  const { t } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(pointerX, {
    stiffness: 180,
    damping: 22,
    mass: 0.6,
  });

  const rotateY = useSpring(pointerY, {
    stiffness: 180,
    damping: 22,
    mass: 0.6,
  });

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    pointerX.set((0.5 - y) * 7);
    pointerY.set((x - 0.5) * 9);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduceMotion ? 0 : 0.65,
        delay: reduceMotion ? 0 : index * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: 'preserve-3d',
      }}
      className={`project-card ${index % 2 ? 'project-card-offset' : ''}`}
    >
      <button
        type="button"
        onClick={() => onOpenDetails(project)}
        className="project-artwork"
        aria-label={`${t.projects.viewDetails}: ${project.title}`}
      >
        <div className="project-artwork-top">
          <span>PROJECT / {String(index + 1).padStart(2, '0')}</span>
          <span>{project.platform}</span>
        </div>

        <div className="project-image-wrap">
          {project.thumbnail && !imgError ? (
            <motion.img
              src={project.thumbnail}
              alt={project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              loading="lazy"
              whileHover={reduceMotion ? undefined : { scale: 1.075 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
          ) : (
            <div className="project-image-fallback">
              <Layers size={42} />
              <span>{project.platform}</span>
            </div>
          )}
        </div>

        <span className="project-open">
          <ArrowUpRight size={21} />
        </span>

        <span className="project-artwork-caption">
          {project.featured ? 'FEATURED CASE STUDY' : 'SELECTED EXPERIMENT'}
        </span>
      </button>

      <div className="project-info">
        <div className="project-info-kicker">
          <span>{resolveLocalized(project.category, lang)}</span>
          <span>{String(index + 1).padStart(2, '0')}</span>
        </div>

        <div className="project-title-row">
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
          >
            <h3>{project.title}</h3>
          </button>

          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            aria-label={`${t.projects.viewDetails}: ${project.title}`}
            className="project-arrow"
          >
            <ArrowUpRight size={22} />
          </button>
        </div>

        <p className="project-description">
          {resolveLocalized(project.shortDescription, lang)}
        </p>

        <div className="project-tech">
          {project.technologies.slice(0, 5).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-info-bottom">
          <span>{resolveLocalized(project.status, lang)}</span>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
            >
              <Github size={14} />
              SOURCE CODE
              <ArrowUpRight size={12} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};
