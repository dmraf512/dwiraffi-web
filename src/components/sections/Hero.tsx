import React, { useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { ArrowDown, Download, Github, Linkedin, MapPin, User, Sparkles } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/social';
import { resolveLocalized } from '../../lib/utils';

export const Hero: React.FC = () => {
  const { language, t } = useLanguage();
  const [imgError, setImgError] = useState(false);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(pointerX, {
    stiffness: 180,
    damping: 22,
    mass: 0.6,
  });

  const rotateY = useSpring(pointerY, {
    stiffness: 180,
    damping: 22,
    mass: 0.6,
  });

  const handlePortraitPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    pointerX.set((0.5 - y) * 7);
    pointerY.set((x - 0.5) * 9);
  };

  const resetPortraitPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };
  const title = resolveLocalized(profile.title, language);
  const headline = resolveLocalized(profile.headline, language);
  const supporting = resolveLocalized(profile.supportingDescription, language);
  const location = resolveLocalized(profile.location, language);
  const reveal = { hidden: { opacity: 0, y: reduceMotion ? 0 : 24 }, visible: { opacity: 1, y: 0 } };

  return (
    <section id="hero" className="hero-editorial relative overflow-hidden bg-dark text-paper">
      <div className="hero-grid-overlay" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
      <div className="hero-inner relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="hero-topline">
          <span className="mono-label"><span className="live-dot" /> Portfolio / 2026</span>
        </div>
        <div className="hero-layout">
          <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : .1, delayChildren: reduceMotion ? 0 : .15 } } }}>
            <motion.div variants={reveal} transition={{ duration: .65 }} className="hero-kicker"><span />{title}</motion.div>
            <motion.p variants={reveal} transition={{ duration: .65 }} className="hero-greeting">{t.hero.greeting}</motion.p>
            <motion.h1 variants={reveal} transition={{ duration: .75 }} className="hero-name">Dwi Muhammad <em>Raffi.</em></motion.h1>
            <motion.div variants={reveal} transition={{ duration: .65 }} className="hero-intro">
              <p className="hero-headline">{headline}</p>
              <p className="hero-description">{supporting}</p>
            </motion.div>
            <motion.div variants={reveal} transition={{ duration: .6 }} className="hero-meta">
              <span><MapPin size={14} />{location}</span>
              {profile.isOpenToWork && <span className="availability"><span className="live-dot" />{t.hero.statusOpen}</span>}
            </motion.div>
            <motion.div variants={reveal} transition={{ duration: .6 }} className="hero-actions">
              <a href="#projects" className="hero-primary">{t.hero.viewProjects}<ArrowDown size={16} /></a>
              <a href={`/cv/CV-Dwi-Muhammad-Raffi-${language === 'id' ? 'ID' : 'EN'}.pdf`} download={`CV-Dwi-Muhammad-Raffi-${language === 'id' ? 'ID' : 'EN'}.pdf`} className="hero-secondary">{t.hero.downloadCv}<Download size={15} /></a>
            </motion.div>
            <motion.div variants={reveal} transition={{ duration: .6 }} className="hero-social-row">
              <span className="mono-label">{t.hero.connect}</span>
              {socialLinks.github && <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17}/></a>}
              {socialLinks.linkedin && <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a>}
              <span className="hero-social-rule" />
            </motion.div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, y: reduceMotion ? 0 : 24, scale: reduceMotion ? 1 : .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .9, delay: reduceMotion ? 0 : .25, ease: [.22, 1, .36, 1] }}>
            <div className="portrait-index mono-label"><span>PROFILE</span></div>
            <motion.div
              className="portrait-frame"
              animate={reduceMotion ? {} : { y: [0, -8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              onPointerMove={handlePortraitPointerMove}
              onPointerLeave={resetPortraitPointer}
              style={{
                rotateX,
                rotateY,
                transformPerspective: 1100,
                transformStyle: 'preserve-3d',
              }}
            >
              <div className="portrait-image-wrap">
                {!imgError ? <img src={profile.photo} alt={profile.name} loading="eager" fetchPriority="high" onError={() => setImgError(true)} /> : <div className="portrait-fallback"><User size={62}/><span>{profile.name}</span></div>}
              </div>
              <div className="portrait-caption"><span>DMR</span><span>NETWORKING / AI / DATA SCIENCE </span></div>
            </motion.div>
            <div className="portrait-side-note mono-label">BUILDING WITH INTENTION · 2026</div>
          </motion.div>
        </div>
        <div className="hero-bottomline"><span className="mono-label">SCROLL TO EXPLORE</span><span className="hero-bottom-line"/><a href="#about" aria-label="Scroll to about"><ArrowDown size={16}/></a></div>
      </div>
    </section>
  );
};
