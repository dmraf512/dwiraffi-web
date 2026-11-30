import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/social';
import { ArrowUp, Github, Linkedin, Instagram, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#DCE3EC] bg-[#F5F7FA] py-12 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#DCE3EC]/80">
          {/* Brand & Wordmark */}
          <div className="text-center md:text-left">
            <a
              href="#"
              className="text-xl font-bold tracking-tight text-[#142B4A] inline-block mb-1 hover:text-[#5B91C5] transition-colors"
            >
              {(profile.nickname || profile.name).toLowerCase()}.
            </a>
            <p className="text-xs text-[#66758A]">
              {t.footer.tagline}
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4 text-[#496783]">
            {socialLinks.github && (
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 hover:text-[#142B4A] hover:bg-[#DCE3EC]/40 rounded-lg transition-all duration-150 active:scale-95"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {socialLinks.linkedin && (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 hover:text-[#142B4A] hover:bg-[#DCE3EC]/40 rounded-lg transition-all duration-150 active:scale-95"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {socialLinks.instagram && (
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 hover:text-[#142B4A] hover:bg-[#DCE3EC]/40 rounded-lg transition-all duration-150 active:scale-95"
              >
                <Instagram className="w-4 h-4" />
              </a>
            )}
            {socialLinks.email && (
              <a
                href={`mailto:${socialLinks.email}`}
                aria-label="Email"
                className="p-2 hover:text-[#142B4A] hover:bg-[#DCE3EC]/40 rounded-lg transition-all duration-150 active:scale-95"
              >
                <Mail className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Back to top button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t.footer.backToTop}
            className="group inline-flex items-center gap-2 text-xs font-medium text-[#496783] hover:text-[#142B4A] transition-colors cursor-pointer p-2 rounded-lg hover:bg-[#DCE3EC]/40 active:scale-95"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5 text-[#5B91C5]" />
          </button>
        </div>

        {/* Copyright notice */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#66758A]/80 gap-2 font-mono">
          <p>© {currentYear} {profile.name}.</p>
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};
