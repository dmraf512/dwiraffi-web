import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/** Lightweight global polish: first-visit intro, reading progress and back-to-top. */
export const PremiumEnhancements: React.FC = () => {
  const [loading, setLoading] = useState(() => !sessionStorage.getItem('dr-intro-seen'));
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem('dr-intro-seen', '1');
    }, 720);
    return () => window.clearTimeout(timer);
  }, [loading]);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
      setShowTop(window.scrollY > 650);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  return <>
    <div className="reading-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
    {loading && <div className="dr-intro" role="status" aria-label="Loading portfolio"><div className="dr-intro-mark">DR<span>.</span></div><div className="dr-intro-caption">DW I MUHAMMAD RAFFI <i>·</i> PORTFOLIO</div><div className="dr-intro-track"><span /></div></div>}
    <button className={`back-to-top ${showTop ? 'is-visible' : ''}`} type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={17} /></button>
  </>;
};
