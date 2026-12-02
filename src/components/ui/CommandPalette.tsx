import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Command, Search, X } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

type CommandItem = {
  id: string;
  label: string;
  description: string;
  keywords: string;
};

export function CommandPalette() {
  const { language } = useLanguage();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: CommandItem[] = useMemo(() => {
    const id = language === 'id';
    return [
      { id: 'hero', label: 'Home', description: id ? 'Halaman utama' : 'Introduction', keywords: 'home beranda intro' },
      { id: 'about', label: id ? 'Tentang' : 'About', description: id ? 'Profil dan pendekatan' : 'Profile and approach', keywords: 'about profil tentang' },
      { id: 'experience', label: id ? 'Pengalaman' : 'Experience', description: id ? 'Pengalaman dan organisasi' : 'Experience and activities', keywords: 'experience kerja organisasi' },
      { id: 'education', label: id ? 'Pendidikan' : 'Education', description: id ? 'Riwayat pendidikan' : 'Academic background', keywords: 'education sekolah kuliah' },
      { id: 'skills', label: id ? 'Keahlian' : 'Skills', description: id ? 'Kompetensi dan teknologi' : 'Skills and technologies', keywords: 'skills tools teknologi' },
      { id: 'projects', label: 'Projects', description: id ? 'Karya dan studi kasus' : 'Selected work and case studies', keywords: 'projects velora keripik bawang' },
      { id: 'certifications', label: id ? 'Sertifikasi' : 'Certifications', description: id ? 'Kredensial profesional' : 'Professional credentials', keywords: 'certification hcia gemini' },
      { id: 'achievements', label: id ? 'Pencapaian' : 'Achievements', description: id ? 'Penghargaan dan pencapaian' : 'Awards and achievements', keywords: 'achievements awards prestasi' },
      { id: 'contact', label: 'Contact', description: id ? 'Hubungi saya' : 'Get in touch', keywords: 'contact email linkedin github' },
    ];
  }, [language]);

  const filtered = items.filter((item) =>
    `${item.label} ${item.description} ${item.keywords}`.toLowerCase().includes(query.toLowerCase())
  );

  const close = () => {
    setOpen(false);
    setQuery('');
    setActive(0);
  };

  const navigate = (id: string) => {
    close();
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      window.history.replaceState(null, '', `#${id}`);
    }, 40);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === 'Escape') close();
      if (!open || !filtered.length) return;
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActive((value) => (value + 1) % filtered.length);
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActive((value) => (value - 1 + filtered.length) % filtered.length);
      }
      if (event.key === 'Enter') {
        event.preventDefault();
        navigate(filtered[active]?.id ?? filtered[0].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, active, reduced]);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 60);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="command-trigger"
        onClick={() => setOpen(true)}
        aria-label="Open command palette"
      >
        <Search size={14} />
        <span>{language === 'id' ? 'Cari halaman' : 'Quick search'}</span>
        <kbd><Command size={10} /> K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="command-backdrop"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <motion.div
              className="command-dialog"
              role="dialog"
              aria-modal="true"
              aria-label="Navigate portfolio"
              initial={reduced ? false : { opacity: 0, y: 18, scale: .98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, y: 12, scale: .98 }}
              transition={{ duration: .2 }}
            >
              <div className="command-search">
                <Search size={19} />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => { setQuery(event.target.value); setActive(0); }}
                  placeholder={language === 'id' ? 'Cari halaman atau bagian...' : 'Search pages and sections...'}
                  aria-label="Search portfolio sections"
                />
                <button type="button" onClick={close} aria-label="Close search"><X size={18} /></button>
              </div>

              <div className="command-caption">
                <span>{language === 'id' ? 'NAVIGASI' : 'QUICK NAVIGATION'}</span>
                <span>{filtered.length} {language === 'id' ? 'HASIL' : 'RESULTS'}</span>
              </div>

              <div className="command-results">
                {filtered.length ? filtered.map((item, index) => (
                  <button
                    type="button"
                    key={item.id}
                    className={`command-item ${active === index ? 'is-active' : ''}`}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => navigate(item.id)}
                  >
                    <span className="command-item-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="command-item-copy">
                      <strong>{item.label}</strong>
                      <small>{item.description}</small>
                    </span>
                    <ArrowUpRight size={16} />
                  </button>
                )) : (
                  <div className="command-empty">
                    {language === 'id' ? 'Tidak ada bagian yang cocok.' : 'No matching sections found.'}
                  </div>
                )}
              </div>

              <div className="command-footer">
                <span><kbd>↑</kbd><kbd>↓</kbd> {language === 'id' ? 'Navigasi' : 'Navigate'}</span>
                <span><kbd>↵</kbd> {language === 'id' ? 'Pilih' : 'Select'}</span>
                <span><kbd>ESC</kbd> {language === 'id' ? 'Tutup' : 'Close'}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
