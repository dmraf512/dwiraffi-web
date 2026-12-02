import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { profile } from '../../data/profile';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { CommandPalette } from '../ui/CommandPalette';

const sectionIds = [
  'about',
  'experience',
  'education',
  'skills',
  'projects',
  'certifications',
  'achievements',
  'contact',
];

export const Navbar: React.FC = () => {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinks = [
    { id: 'about', label: t.nav.about },
    { id: 'experience', label: t.nav.experience },
    { id: 'education', label: t.nav.education },
    { id: 'skills', label: t.nav.skills },
    { id: 'projects', label: t.nav.projects },
    { id: 'certifications', label: t.nav.certifications },
    { id: 'achievements', label: t.nav.achievements },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);

        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;

        setScrollProgress(
          scrollable > 0
            ? Math.min(window.scrollY / scrollable, 1)
            : 0
        );

        const position = window.scrollY + 180;
        let current = '';

        sectionIds.forEach((id) => {
          const section = document.getElementById(id);
          if (section && section.offsetTop <= position) {
            current = id;
          }
        });

        setActiveSection(current);
        ticking = false;
      });

      ticking = true;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-paper/95 backdrop-blur-md border-b border-line shadow-sm'
          : 'bg-paper border-b border-transparent'
      }`}
    >
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent origin-left"
        style={{ scaleX: scrollProgress }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-[76px] flex items-center justify-between">
        <a
          href="#hero"
          onClick={closeMobileMenu}
          aria-label={`${profile.name} - Home`}
          className="flex items-center gap-3 group"
        >
          <motion.span
            whileHover={reduceMotion ? {} : { rotate: -8, scale: 1.06 }}
            whileTap={reduceMotion ? {} : { scale: 0.94 }}
            className="w-10 h-10 shrink-0 rounded-full border border-line flex items-center justify-center font-serif text-base tracking-tight text-ink group-hover:border-accent group-hover:text-accent transition-colors duration-300"
          >
            DR
          </motion.span>

          <span className="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-muted border-l border-line pl-3">
            Personal Portfolio
          </span>
        </a>

        <nav
          className="hidden xl:flex items-center gap-5 2xl:gap-6"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`relative py-2 text-[12px] transition-colors duration-200 ${
                activeSection === link.id
                  ? 'text-accent font-semibold'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {link.label}

              {activeSection === link.id && (
                <motion.span
                  layoutId="desktop-nav-indicator"
                  className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-accent"
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 32,
                  }}
                />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <CommandPalette />
          <LanguageSwitcher />

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 text-xs font-semibold text-ink hover:text-accent transition-colors group"
          >
            Let's talk
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <motion.button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            whileTap={reduceMotion ? {} : { scale: 0.88 }}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="xl:hidden p-2 text-ink cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'close' : 'open'}
                initial={reduceMotion ? false : { opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, rotate: 45 }}
                transition={{ duration: 0.16 }}
                className="block"
              >
                {mobileOpen ? <X size={21} /> : <Menu size={21} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMobileMenu}
              className="fixed inset-0 top-[76px] bg-ink/20 backdrop-blur-[2px] xl:hidden"
            />

            <motion.nav
              initial={reduceMotion ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="absolute top-full inset-x-0 xl:hidden bg-paper border-t border-line shadow-lg px-6 py-5"
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={closeMobileMenu}
                    initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: reduceMotion ? 0 : index * 0.035,
                    }}
                    className={`flex items-center justify-between py-3 border-b border-line/70 text-sm transition-colors ${
                      activeSection === link.id
                        ? 'text-accent font-semibold'
                        : 'text-ink hover:text-accent'
                    }`}
                  >
                    {link.label}
                    {activeSection === link.id && (
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    )}
                  </motion.a>
                ))}
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};


