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
      {/* Backdrop in Deep Midnight with blur */}
      <div
        className="fixed inset-0 bg-[#0B1628]/85 backdrop-blur-md transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container in Deep Navy */}
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#0B1628] rounded-2xl border border-[#2456A6]/60 shadow-2xl shadow-[#0B1628] overflow-hidden flex flex-col z-10 animate-in fade-in-0 zoom-in-95 duration-150">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#2456A6]/50 bg-[#142B4A]/95 sticky top-0 z-10 backdrop-blur-xs">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#DCE6F1] mb-1 font-mono">
              <span className="text-[#22D3EE] font-semibold">{resolveLocalized(project.category, lang)}</span>
              <span aria-hidden="true" className="text-[#2456A6]">·</span>
              <span>{project.platform}</span>
              <span aria-hidden="true" className="text-[#2456A6]">·</span>
              <span className="text-white font-semibold">{resolveLocalized(project.status, lang)}</span>
            </div>
            <h3 id="modal-project-title" className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label={t.projects.close}
            className="p-2 text-[#DCE6F1] hover:text-[#22D3EE] hover:bg-[#2456A6]/40 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto px-6 py-6 space-y-8 flex-1">
          {/* Main Visual Thumbnail */}
          {project.thumbnail && !imgError ? (
            <div className="rounded-xl overflow-hidden border border-[#2456A6]/50 bg-[#0E1B2B] max-h-60 sm:max-h-72 w-full">
              <img
                src={project.thumbnail}
                alt={project.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full max-h-60 sm:max-h-72 object-cover"
              />
            </div>
          ) : (
            <div className="rounded-xl p-8 bg-[#142B4A]/60 border border-[#2456A6]/50 text-center text-[#22D3EE] h-48 flex flex-col items-center justify-center">
              <Layers className="w-10 h-10 mb-2 stroke-1 text-[#22D3EE]" />
              <p className="font-semibold text-sm text-white">{project.title}</p>
              <p className="text-xs font-mono text-[#DCE6F1]">{project.platform}</p>
            </div>
          )}

          {/* Overview */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider text-[#22D3EE] uppercase mb-2 font-mono">
              {t.projects.overview}
            </h4>
            <p className="text-base text-[#DCE6F1] leading-relaxed">
              {overview}
            </p>
          </div>

          {/* Background & Objectives Grid */}
          {(background || objectives) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {background && (
                <div className="bg-[#142B4A]/60 p-5 rounded-xl border border-[#2456A6]/40">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#22D3EE] mb-2 font-mono">
                    <Target className="w-3.5 h-3.5 text-[#22D3EE]" />
                    <span>{t.projects.background}</span>
                  </div>
                  <p className="text-sm text-[#DCE6F1] leading-relaxed">
                    {background}
                  </p>
                </div>
              )}

              {objectives && (
                <div className="bg-[#142B4A]/60 p-5 rounded-xl border border-[#2456A6]/40">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#22D3EE] mb-2 font-mono">
                    <Target className="w-3.5 h-3.5 text-[#22D3EE]" />
                    <span>{t.projects.objectives}</span>
                  </div>
                  <p className="text-sm text-[#DCE6F1] leading-relaxed">
                    {objectives}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Features */}
          {features.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold tracking-wider text-[#22D3EE] uppercase mb-3 font-mono">
                {t.projects.keyFeatures}
              </h4>
              <ul className="space-y-2.5">
                {features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#DCE6F1] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technical Highlights & Challenges */}
          {challenges && (
            <div className="border border-[#2456A6]/40 bg-[#142B4A]/60 p-5 rounded-xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#22D3EE] mb-2 font-mono">
                <AlertCircle className="w-3.5 h-3.5 text-[#22D3EE]" />
                <span>{t.projects.challenges}</span>
              </div>
              <p className="text-sm text-[#DCE6F1] leading-relaxed">
                {challenges}
              </p>
            </div>
          )}

          {/* Technologies Used */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider text-[#22D3EE] uppercase mb-3 font-mono">
              {t.projects.techStack}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 bg-[#0B1628] text-[#22D3EE] rounded-md text-xs font-medium border border-[#2456A6]/60 font-mono shadow-2xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-[#2456A6]/50 bg-[#142B4A]/95 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#DCE6F1] hover:text-[#22D3EE] transition-colors"
              >
                <Github className="w-4 h-4 text-[#22D3EE]" />
                <span>{t.projects.viewCode}</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#DCE6F1] hover:text-[#22D3EE] transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-[#22D3EE]" />
                <span>{t.projects.liveDemo}</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium bg-[#2456A6] text-white rounded-lg hover:bg-[#3B82F6] transition-colors cursor-pointer shadow-xs"
          >
            {t.projects.close}
          </button>
        </div>
      </div>
    </div>
  );
};
