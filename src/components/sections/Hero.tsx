import React, { useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../hooks/useLanguage';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/social';
import { resolveLocalized } from '../../lib/utils';
import { Button } from '../ui/Button';
import { Github, Linkedin, ArrowDown, Download, MapPin, User } from 'lucide-react';

export const Hero: React.FC = () => {
  const { language, t } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollY } = useScroll();
  // Subtle parallax shifts for background elements
  const bgParallaxSlow = useTransform(scrollY, [0, 500], [0, 45]);
  const bgParallaxReverse = useTransform(scrollY, [0, 500], [0, -30]);

  const title = resolveLocalized(profile.title, language);
  const headline = resolveLocalized(profile.headline, language);
  const supporting = resolveLocalized(profile.supportingDescription, language);
  const location = resolveLocalized(profile.location, language);

  return (
    <section
      id="hero"
      aria-label="Hero Introduction"
      className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Subtle Background Layer: Minimalist geometric coordinate mark with parallax in Midnight Navy tone */}
      {!shouldReduceMotion && (
        <motion.div
          style={{ y: bgParallaxSlow }}
          aria-hidden="true"
          className="absolute right-4 top-20 pointer-events-none select-none -z-10 opacity-[0.04] hidden md:block"
        >
          <div className="w-96 h-96 rounded-full border border-[#142B4A] flex items-center justify-center">
            <div className="w-64 h-64 rounded-full border border-dashed border-[#142B4A]" />
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Typographic Column */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Status & Location Kicker in Steel Blue / Navy */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#496783] mb-4 font-medium">
            <span>{t.hero.greeting}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#142B4A] font-semibold">{title}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-[#496783]">
              <MapPin className="w-3.5 h-3.5 text-[#5B91C5]" />
              <span>{location}</span>
            </span>
          </div>

          {/* Name in Heading Color */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#172334] mb-4 text-balance">
            {profile.name}
          </h1>

          {/* Headline in Midnight Navy */}
          <p className="text-lg sm:text-xl font-normal text-[#142B4A] leading-snug mb-4 text-balance">
            "{headline}"
          </p>

          {/* Supporting text in Slate */}
          <p className="text-base text-[#66758A] leading-relaxed max-w-xl mb-8">
            {supporting}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <Button
              href="#projects"
              variant="primary"
              size="md"
              icon={<ArrowDown className="w-4 h-4" />}
            >
              {t.hero.viewProjects}
            </Button>

            <Button
              href={profile.cvUrl}
              download={`CV_${profile.name.replace(/\s+/g, '_')}.pdf`}
              variant="secondary"
              size="md"
              icon={<Download className="w-4 h-4" />}
            >
              {t.hero.downloadCv}
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 text-xs font-medium text-[#496783] pt-2">
            <span className="text-[#66758A]/80">{t.hero.connect}</span>
            {socialLinks.github && (
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#142B4A] transition-colors p-1"
                aria-label="GitHub profile"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            )}
            {socialLinks.linkedin && (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#142B4A] transition-colors p-1"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </div>

        {/* Right Column: Layered Profile Image / Portrait */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            style={!shouldReduceMotion ? { y: bgParallaxReverse } : undefined}
            className="relative"
          >
            {/* Layered Architectural Outer Frame with Midnight Blue borders */}
            <div className="relative w-64 sm:w-72 md:w-80 aspect-square rounded-2xl border border-[#DCE3EC] bg-white p-2.5 shadow-xs before:absolute before:-inset-2 before:rounded-3xl before:border before:border-[#DCE3EC]/70 before:-z-10 before:pointer-events-none">
              <div className="w-full h-full rounded-xl overflow-hidden bg-[#F5F7FA] flex items-center justify-center relative">
                {!imgError ? (
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover transition-all duration-300"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-[#496783] p-6 text-center">
                    <User className="w-16 h-16 stroke-1 text-[#496783]/50 mb-2" />
                    <p className="font-semibold text-sm text-[#172334]">{profile.name}</p>
                    <p className="text-xs text-[#66758A]">{title}</p>
                  </div>
                )}
              </div>

              {/* Minimalist coordinate indicator badge */}
              <div className="absolute -bottom-3.5 right-4 bg-white px-2.5 py-1 rounded-md border border-[#DCE3EC] shadow-xs text-[10px] font-mono text-[#496783]">
                7°33'S 110°49'E
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
