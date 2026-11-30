import React, { useEffect, useState } from 'react';
import { Project, Language } from '../../types';
import { resolveLocalized, resolveLocalizedList } from '../../lib/utils';
import { useLanguage } from '../../hooks/useLanguage';
import { X, ExternalLink, Github, Layers, Target, AlertCircle, CheckCircle2 } from 'lucide-react';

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

  useEffect(() => {
    setImgError(false);
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const features = resolveLocalizedList(project.details.features, lang);
  const overview = resolveLocalized(project.details.overview, lang);
  const background = resolveLocalized(project.details.background, lang);
  const objectives = resolveLocalized(project.details.objectives, lang);
  const challenges = resolveLocalized(project.details.challenges, lang);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
    >
      {/* Backdrop in Deep Midnight */}
      <div
        className="fixed inset-0 bg-[#0E1B2B]/75 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl border border-[#DCE3EC] shadow-2xl overflow-hidden flex flex-col z-10 animate-in fade-in-0 zoom-in-95 duration-150">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#DCE3EC] bg-[#F5F7FA]/90 sticky top-0 z-10 backdrop-blur-xs">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#496783] mb-1 font-mono">
              <span>{resolveLocalized(project.category, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{project.platform}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#142B4A] font-semibold">{resolveLocalized(project.status, lang)}</span>
            </div>
            <h3 id="modal-project-title" className="text-xl sm:text-2xl font-bold text-[#172334] tracking-tight">
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label={t.projects.close}
            className="p-2 text-[#496783] hover:text-[#142B4A] hover:bg-[#DCE3EC]/50 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto px-6 py-6 space-y-8 flex-1">
          {/* Main Visual Thumbnail */}
          {project.thumbnail && !imgError ? (
            <div className="rounded-xl overflow-hidden border border-[#DCE3EC] bg-[#F5F7FA] max-h-60 sm:max-h-72 w-full">
              <img
                src={project.thumbnail}
                alt={project.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full max-h-60 sm:max-h-72 object-cover"
              />
            </div>
          ) : (
            <div className="rounded-xl p-8 bg-[#F5F7FA] border border-[#DCE3EC] text-center text-[#496783] h-48 flex flex-col items-center justify-center">
              <Layers className="w-10 h-10 mb-2 stroke-1 text-[#496783]/60" />
              <p className="font-semibold text-sm text-[#172334]">{project.title}</p>
              <p className="text-xs font-mono">{project.platform}</p>
            </div>
          )}

          {/* Overview */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider text-[#496783] uppercase mb-2 font-mono">
              {t.projects.overview}
            </h4>
            <p className="text-base text-[#172334] leading-relaxed">
              {overview}
            </p>
          </div>

          {/* Background & Objectives Grid */}
          {(background || objectives) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {background && (
                <div className="bg-[#F5F7FA] p-5 rounded-xl border border-[#DCE3EC]">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#496783] mb-2 font-mono">
                    <Target className="w-3.5 h-3.5 text-[#142B4A]" />
                    <span>{t.projects.background}</span>
                  </div>
                  <p className="text-sm text-[#172334] leading-relaxed">
                    {background}
                  </p>
                </div>
              )}

              {objectives && (
                <div className="bg-[#F5F7FA] p-5 rounded-xl border border-[#DCE3EC]">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#496783] mb-2 font-mono">
                    <Target className="w-3.5 h-3.5 text-[#142B4A]" />
                    <span>{t.projects.objectives}</span>
                  </div>
                  <p className="text-sm text-[#172334] leading-relaxed">
                    {objectives}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Features */}
          {features.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold tracking-wider text-[#496783] uppercase mb-3 font-mono">
                {t.projects.keyFeatures}
              </h4>
              <ul className="space-y-2.5">
                {features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#172334] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#142B4A] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technical Highlights & Challenges */}
          {challenges && (
            <div className="border border-[#DCE3EC] bg-[#F5F7FA] p-5 rounded-xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#496783] mb-2 font-mono">
                <AlertCircle className="w-3.5 h-3.5 text-[#142B4A]" />
                <span>{t.projects.challenges}</span>
              </div>
              <p className="text-sm text-[#172334] leading-relaxed">
                {challenges}
              </p>
            </div>
          )}

          {/* Technologies Used */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider text-[#496783] uppercase mb-3 font-mono">
              {t.projects.techStack}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 bg-[#F5F7FA] text-[#142B4A] rounded-md text-xs font-medium border border-[#DCE3EC] font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-[#DCE3EC] bg-[#F5F7FA] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#142B4A] hover:text-[#5B91C5] hover:underline"
              >
                <Github className="w-4 h-4" />
                <span>{t.projects.viewCode}</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#142B4A] hover:text-[#5B91C5] hover:underline"
              >
                <ExternalLink className="w-4 h-4" />
                <span>{t.projects.liveDemo}</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium bg-[#142B4A] text-white rounded-lg hover:bg-[#496783] transition-colors cursor-pointer"
          >
            {t.projects.close}
          </button>
        </div>
      </div>
    </div>
  );
};
