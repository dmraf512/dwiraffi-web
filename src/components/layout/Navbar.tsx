import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useLanguage } from '../../hooks/useLanguage';
import { profile } from '../../data/profile';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  const navLinks = [
    { id: 'about', href: '#about', label: t.nav.about },
    { id: 'experience', href: '#experience', label: t.nav.experience },
    { id: 'education', href: '#education', label: t.nav.education },
    { id: 'skills', href: '#skills', label: t.nav.skills },
    { id: 'projects', href: '#projects', label: t.nav.projects },
    { id: 'certifications', href: '#certifications', label: t.nav.certifications },
    { id: 'contact', href: '#contact', label: t.nav.contact }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Scroll spy for active section indicator
      const scrollPos = window.scrollY + 200;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].id);
          return;
        }
      }
      if (window.scrollY < 200) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B1628]/95 backdrop-blur-md border-b border-[#142B4A] py-2.5 shadow-lg shadow-[#0B1628]/50'
          : 'bg-[#0B1628]/80 backdrop-blur-sm py-3.5 border-b border-[#142B4A]/30'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
        {/* Zone 1: Single Distinctive "DR" Monogram Brand Logo */}
        <a
          href="#"
          className="flex items-center group cursor-pointer focus-visible:outline-hidden shrink-0"
          aria-label={`${profile.name} home`}
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#142B4A] via-[#2456A6]/40 to-[#0B1628] border border-[#2456A6]/60 flex items-center justify-center shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:border-[#22D3EE] group-hover:shadow-[0_0_16px_rgba(34,211,238,0.4)]">
            <span className="font-extrabold text-sm tracking-wider text-white transition-colors duration-200 group-hover:text-[#22D3EE]">
              DR
            </span>
          </div>
        </a>

        {/* Zone 2: Navigation Links (Desktop) with Active Section Indicator */}
        <nav
          className="hidden md:flex items-center gap-1 lg:gap-2 text-sm font-medium"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3 py-1.5 rounded-lg text-xs lg:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-white bg-[#2456A6]/25 font-semibold'
                    : 'text-[#DCE6F1] hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
                {/* Active indicator bar */}
                <span
                  className={`absolute bottom-0.5 left-2.5 right-2.5 h-[2px] bg-[#22D3EE] rounded-full transition-all duration-200 ${
                    isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher and Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <LanguageSwitcher />

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden p-2 text-[#DCE6F1] hover:text-[#22D3EE] hover:bg-[#142B4A]/70 rounded-lg transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation with Smooth Transitions */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B1628]/98 backdrop-blur-md border-b border-[#142B4A] px-6 py-5 space-y-2 animate-in fade-in-0 slide-in-from-top-3 duration-200 shadow-2xl">
          <nav className="flex flex-col space-y-1.5" aria-label="Mobile Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-white bg-[#2456A6]/30 font-semibold border-l-2 border-[#22D3EE]'
                      : 'text-[#DCE6F1] hover:text-[#22D3EE] hover:bg-[#142B4A]/50'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />}
                </a>
              );
            })}
          </nav>
        </div>
      )}

      {/* Gradient scroll progress indicator bar */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#2456A6] via-[#3B82F6] to-[#22D3EE] origin-left z-50 pointer-events-none"
      />
    </header>
  );
};
