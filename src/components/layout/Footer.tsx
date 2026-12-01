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

  const socials = [
    { name: 'GitHub', url: socialLinks.github, icon: Github },
    { name: 'LinkedIn', url: socialLinks.linkedin, icon: Linkedin },
    { name: 'Instagram', url: socialLinks.instagram, icon: Instagram },
    { name: 'Email', url: socialLinks.email ? `mailto:${socialLinks.email}` : undefined, icon: Mail },
  ].filter((item) => item.url);

  return (
    <footer className="bg-dark text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-10 sm:py-12">

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">

          <div className="flex items-center gap-4">
            <a
              href="#hero"
              aria-label={`${profile.name} home`}
              className="w-12 h-12 shrink-0 rounded-full border border-white/25 flex items-center justify-center font-serif text-lg tracking-tight text-white hover:border-[#9CAFE8] hover:text-[#9CAFE8] hover:scale-105 transition-all duration-300"
            >
              DR
            </a>

            <div>
              <p className="text-sm font-semibold tracking-wide text-white">
                {profile.name}
              </p>
              <p className="mt-1 text-xs text-white/45">
                {t.footer.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            {socials.map(({ name, url, icon: Icon }) => (
              <a
                key={name}
                href={url}
                target={name === 'Email' ? undefined : '_blank'}
                rel={name === 'Email' ? undefined : 'noopener noreferrer'}
                aria-label={name}
                className="text-white/50 hover:text-[#9CAFE8] transition-colors duration-200"
              >
                <Icon className="w-[18px] h-[18px]" />
              </a>
            ))}

            <span className="hidden sm:block w-px h-5 bg-white/20" />

            <button
              type="button"
              onClick={scrollToTop}
              aria-label={t.footer.backToTop}
              className="inline-flex items-center gap-2 text-xs text-white/60 hover:text-white transition-colors cursor-pointer group"
            >
              {t.footer.backToTop}
              <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-1" />
            </button>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/40">
          <p>
            © {currentYear} {profile.name}. {t.footer.rights}
          </p>
          <p className="font-mono tracking-wide">
            Surakarta, Indonesia
          </p>
        </div>

      </div>
    </footer>
  );
};
