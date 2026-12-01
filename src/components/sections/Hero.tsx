import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, MapPin, User } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/social';
import { resolveLocalized } from '../../lib/utils';

export const Hero: React.FC = () => {
  const { language, t } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const reduceMotion = useReducedMotion();

  const title = resolveLocalized(profile.title, language);
  const headline = resolveLocalized(profile.headline, language);
  const supporting = resolveLocalized(profile.supportingDescription, language);
  const location = resolveLocalized(profile.location, language);

  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section
      id="hero"
      className="relative bg-dark text-paper pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 lg:pb-24 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[520px] h-[520px] rounded-full border border-white/[0.04] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[360px] h-[360px] rounded-full border border-white/[0.035] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 w-px h-32 bg-gradient-to-b from-transparent via-white/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          <motion.div
            className="lg:col-span-7 order-1"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: reduceMotion ? 0 : 0.1,
                  delayChildren: reduceMotion ? 0 : 0.12
                }
              }
            }}
          >
            <motion.div variants={reveal} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-3 mb-7">
                <span className="w-9 h-px bg-accent" />
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/55">
                  {title}
                </span>
              </div>
            </motion.div>

            <motion.p
              variants={reveal}
              transition={{ duration: 0.6 }}
              className="text-sm text-white/55 mb-4"
            >
              {t.hero.greeting}
            </motion.p>

            <motion.h1
              variants={reveal}
              transition={{ duration: 0.7 }}
              className="text-[clamp(3.2rem,7.2vw,6.8rem)] leading-[0.94] tracking-[-0.065em] font-semibold text-balance"
            >
              Dwi Muhammad
              <br />
              <span className="font-serif italic font-normal text-white/55">
                Raffi.
              </span>
            </motion.h1>

            <motion.div
              variants={reveal}
              transition={{ duration: 0.6 }}
              className="mt-7 max-w-xl"
            >
              <p className="text-lg sm:text-xl leading-relaxed text-white/90 font-medium">
                {headline}
              </p>
              <p className="mt-3 text-sm sm:text-base leading-7 text-white/50 max-w-lg">
                {supporting}
              </p>
            </motion.div>

            <motion.div
              variants={reveal}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-7 text-xs text-white/50"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} />
                {location}
              </span>

              {profile.isOpenToWork && (
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex w-2 h-2">
                    <span className="absolute inline-flex w-full h-full rounded-full bg-green-400/50 animate-ping" />
                    <span className="relative inline-flex w-2 h-2 rounded-full bg-green-400" />
                  </span>
                  {t.hero.statusOpen}
                </span>
              )}
            </motion.div>

            <motion.div
              variants={reveal}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap items-center gap-6 mt-9"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 bg-accent text-white px-6 py-4 text-xs font-semibold hover:bg-white hover:text-ink transition-all duration-300"
              >
                {t.hero.viewProjects}
                <ArrowDownRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                />
              </a>

              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-xs font-medium text-white/70 hover:text-white transition-colors"
              >
                {t.hero.downloadCv}
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </motion.div>

            <motion.div
              variants={reveal}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-5 mt-10 pt-6 border-t border-white/15"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                {t.hero.connect}
              </span>

              {socialLinks.github && (
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-white/55 hover:text-white hover:-translate-y-1 transition-all duration-300"
                >
                  <Github size={17} />
                </a>
              )}

              {socialLinks.linkedin && (
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-white/55 hover:text-white hover:-translate-y-1 transition-all duration-300"
                >
                  <Linkedin size={17} />
                </a>
              )}
            </motion.div>
          </motion.div>

          <motion.div
            className="lg:col-span-5 order-2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96, y: reduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: reduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="relative w-full max-w-[320px] sm:max-w-[350px] lg:max-w-[370px]"
              animate={reduceMotion ? {} : { y: [0, -6, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="absolute -inset-4 border border-white/10 translate-x-3 translate-y-3 pointer-events-none" />
              <div className="absolute -top-5 -right-5 w-16 h-16 border-t border-r border-accent/60 pointer-events-none" />

              <div className="relative aspect-[4/5] bg-dark-soft overflow-hidden border border-white/25 p-1.5">
                {!imgError ? (
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    loading="eager"
                    fetchPriority="high"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-white/50">
                    <User size={64} strokeWidth={1} />
                    <span className="mt-4 text-sm">{profile.name}</span>
                  </div>
                )}
              </div>


            </motion.div>
          </motion.div>

        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10" />
    </section>
  );
};


