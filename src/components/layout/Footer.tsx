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
    <footer className="border-t border-[#142B4A] bg-[#0B1628] py-12 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#142B4A]/80">
          {/* Brand "DR" Monogram Only & Tagline */}
          <div className="text-center md:text-left flex flex-col sm:flex-row sm:items-center gap-3">
            <a
              href="#"
              className="flex items-center group tracking-tight self-center sm:self-auto cursor-pointer focus-visible:outline-hidden"
              aria-label={`${profile.name} home`}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#142B4A] via-[#2456A6]/40 to-[#0B1628] border border-[#2456A6]/60 flex items-center justify-center text-white font-extrabold text-xs group-hover:border-[#22D3EE] group-hover:shadow-[0_0_12px_rgba(34,211,238,0.35)] transition-all">
                DR
              </div>
            </a>
            <span className="hidden sm:inline text-[#2456A6]" aria-hidden="true">·</span>
            <p className="text-xs text-[#DCE6F1]/75">
              {t.footer.tagline}
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3 text-[#DCE6F1]">
            {socialLinks.github && (
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 text-[#DCE6F1] hover:text-[#22D3EE] hover:bg-[#142B4A] rounded-lg transition-all duration-150 active:scale-95"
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
                className="p-2 text-[#DCE6F1] hover:text-[#22D3EE] hover:bg-[#142B4A] rounded-lg transition-all duration-150 active:scale-95"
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
                className="p-2 text-[#DCE6F1] hover:text-[#22D3EE] hover:bg-[#142B4A] rounded-lg transition-all duration-150 active:scale-95"
              >
                <Instagram className="w-4 h-4" />
              </a>
            )}
            {socialLinks.email && (
              <a
                href={`mailto:${socialLinks.email}`}
                aria-label="Email"
                className="p-2 text-[#DCE6F1] hover:text-[#22D3EE] hover:bg-[#142B4A] rounded-lg transition-all duration-150 active:scale-95"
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
            className="group inline-flex items-center gap-2 text-xs font-medium text-[#DCE6F1] hover:text-[#22D3EE] transition-colors cursor-pointer p-2 rounded-lg hover:bg-[#142B4A] active:scale-95"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5 text-[#22D3EE]" />
          </button>
        </div>

        {/* Copyright notice */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#DCE6F1]/60 gap-2 font-mono">
          <p>© {currentYear} {profile.name}. {t.footer.rights}</p>
          <p className="text-[#DCE6F1]/40 hidden sm:block">Surakarta, Indonesia</p>
        </div>
      </div>
    </footer>
  );
};
