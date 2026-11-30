import React, { useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { useLanguage } from '../../hooks/useLanguage';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/social';
import { resolveLocalized } from '../../lib/utils';
import { Github, Linkedin, MapPin, User, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  const { language, t } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const bgParallaxSlow = useTransform(scrollY, [0, 500], [0, 40]);
  const bgParallaxReverse = useTransform(scrollY, [0, 500], [0, -30]);

  const title = resolveLocalized(profile.title, language);
  const headline = resolveLocalized(profile.headline, language);
  const supporting = resolveLocalized(profile.supportingDescription, language);
  const location = resolveLocalized(profile.location, language);

  return (
    <section
      id="hero"
      aria-label="Hero Introduction"
      className="relative w-full bg-gradient-to-b from-[#0B1628] via-[#0E1F3D] to-[#142B4A] pt-28 sm:pt-36 pb-20 sm:pb-28 overflow-hidden"
    >
      {/* Background Layer 1: Subtle Technical Grid Pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage: `radial-gradient(rgba(34, 211, 238, 0.4) 1px, transparent 1px), radial-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
          backgroundPosition: '0 0, 16px 16px'
        }}
      />

      {/* Background Layer 2: Subtle Radial Lighting in Electric Blue & Cyan */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 right-1/6 w-96 h-96 rounded-full bg-[#22D3EE]/10 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 left-1/10 w-96 h-96 rounded-full bg-[#3B82F6]/12 blur-3xl pointer-events-none"
      />

      {/* Background Layer 3: Abstract Geometric Shapes with Subtle Parallax */}
      {!shouldReduceMotion && (
        <motion.div
          style={{ y: bgParallaxSlow }}
          aria-hidden="true"
          className="absolute right-8 top-28 pointer-events-none select-none opacity-20 hidden md:block"
        >
          <div className="w-80 h-80 rounded-full border border-[#2456A6] flex items-center justify-center">
            <div className="w-56 h-56 rounded-full border border-dashed border-[#22D3EE]/60 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full border border-[#3B82F6]/40" />
            </div>
          </div>
        </motion.div>
      )}

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typographic Presentation */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Status & Location Kicker in Cyan / Soft Blue Gray */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#DCE6F1] mb-5 font-mono">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#142B4A]/80 border border-[#2456A6]/60 text-[#22D3EE]">
                <Sparkles className="w-3 h-3 text-[#22D3EE]" />
                <span>{t.hero.greeting}</span>
              </span>
              <span aria-hidden="true" className="text-[#2456A6]">·</span>
              <span className="text-white font-semibold">{title}</span>
              <span aria-hidden="true" className="text-[#2456A6]">·</span>
              <span className="inline-flex items-center gap-1 text-[#DCE6F1]">
                <MapPin className="w-3.5 h-3.5 text-[#22D3EE]" />
                <span>{location}</span>
              </span>
            </div>

            {/* Name in Crisp White */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 text-balance">
              {profile.name}
            </h1>

            {/* Headline with Cyan Accent Quote Bar */}
            <div className="border-l-2 border-[#22D3EE] pl-4 my-2">
              <p className="text-lg sm:text-xl font-medium text-[#DCE6F1] leading-snug text-balance">
                "{headline}"
              </p>
            </div>

            {/* Supporting Description in Soft Blue Gray */}
            <p className="text-base text-[#DCE6F1]/80 leading-relaxed max-w-xl mt-4 mb-6">
              {supporting}
            </p>

            {/* Social Links (Buttons Removed) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="text-xs font-mono text-[#DCE6F1]/60 mr-1">{t.hero.connect}:</span>
              {socialLinks.github && (
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#142B4A]/80 border border-[#2456A6]/50 text-xs font-medium text-[#DCE6F1] hover:text-white hover:border-[#22D3EE] hover:bg-[#2456A6]/40 transition-all duration-200 shadow-xs active:scale-98"
                  aria-label="GitHub profile"
                >
                  <Github className="w-4 h-4 text-[#22D3EE]" />
                  <span>GitHub</span>
                </a>
              )}
              {socialLinks.linkedin && (
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#142B4A]/80 border border-[#2456A6]/50 text-xs font-medium text-[#DCE6F1] hover:text-white hover:border-[#22D3EE] hover:bg-[#2456A6]/40 transition-all duration-200 shadow-xs active:scale-98"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin className="w-4 h-4 text-[#22D3EE]" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Refined 4:5 Portrait with Premium Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              style={!shouldReduceMotion ? { y: bgParallaxReverse } : undefined}
              className="relative"
            >
              {/* Outer double-layer frame with soft ambient lighting and 4:5 aspect ratio */}
              <div className="relative w-60 sm:w-68 md:w-[280px] lg:w-[310px] aspect-[4/5] rounded-2xl bg-[#0B1628] p-2 border border-[#142B4A] shadow-[0_16px_40px_rgba(11,22,40,0.7),0_0_28px_rgba(36,86,166,0.14)] before:absolute before:-inset-2 before:rounded-[22px] before:border before:border-[#2456A6]/25 before:-z-10 before:pointer-events-none">
                {/* Subtle, soft ambient blue glow */}
                <div
                  aria-hidden="true"
                  className="absolute -top-3 -right-3 w-32 h-32 rounded-full bg-[#22D3EE]/8 blur-2xl pointer-events-none -z-10"
                />

                {/* Inner refined frame with subtle cyan & royal blue gradient highlight */}
                <div className="w-full h-full rounded-[14px] p-[1px] bg-gradient-to-br from-[#22D3EE]/35 via-[#2456A6]/30 to-[#142B4A]/80">
                  <div className="w-full h-full rounded-[13px] overflow-hidden bg-[#0E1B2B] flex items-center justify-center relative">
                    {!imgError ? (
                      <img
                        src={profile.photo}
                        alt={profile.name}
                        loading="eager"
                        fetchPriority="high"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-[center_20%] transition-transform duration-500 ease-out hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-[#DCE6F1] p-6 text-center">
                        <User className="w-16 h-16 stroke-1 text-[#22D3EE] mb-2" />
                        <p className="font-semibold text-sm text-white">{profile.name}</p>
                        <p className="text-xs text-[#DCE6F1]/80">{title}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
