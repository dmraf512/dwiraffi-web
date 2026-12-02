import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../hooks/useLanguage';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/social';
import { ArrowUp, Github, Linkedin, Instagram, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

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
    <footer className="portfolio-footer bg-dark text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-10 sm:py-12">

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-8"
        >
          <div className="flex items-center gap-4">
            <motion.a
              href="#hero"
              aria-label={`${profile.name} home`}
              whileHover={reduceMotion ? undefined : { rotate: -8, scale: 1.08 }}
              whileTap={reduceMotion ? undefined : { scale: 0.94 }}
              className="w-12 h-12 shrink-0 rounded-full border border-white/25 flex items-center justify-center font-serif text-lg tracking-tight text-white hover:border-[#9CAFE8] hover:text-[#9CAFE8] transition-colors duration-300"
            >
              DR
            </motion.a>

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
            {socials.map(({ name, url, icon: Icon }, index) => (
              <motion.a
                key={name}
                href={url}
                target={name === 'Email' ? undefined : '_blank'}
                rel={name === 'Email' ? undefined : 'noopener noreferrer'}
                aria-label={name}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07, duration: 0.35 }}
                whileHover={reduceMotion ? undefined : { y: -4, scale: 1.15 }}
                whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                className="text-white/50 hover:text-[#9CAFE8] transition-colors duration-200"
              >
                <Icon className="w-[18px] h-[18px]" />
              </motion.a>
            ))}

            <span className="hidden sm:block w-px h-5 bg-white/20" />

            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.95 }}
              aria-label={t.footer.backToTop}
              className="inline-flex items-center gap-2 text-xs text-white/60 hover:text-white transition-colors cursor-pointer group"
            >
              {t.footer.backToTop}
              <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-1" />
            </motion.button>
          </div>
        </motion.div>

        <div className="footer-bottom mt-10 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/40">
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