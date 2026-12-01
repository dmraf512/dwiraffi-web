import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { socialLinks } from '../../data/social';
import { copyToClipboard } from '../../lib/utils';
import { ScrollReveal } from '../ui/ScrollReveal';
import { Copy, Check, ArrowUpRight, Mail } from 'lucide-react';

export const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!socialLinks.email) return;

    await copyToClipboard(socialLinks.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socials = [
    { name: 'LinkedIn', url: socialLinks.linkedin, description: t.contact.professionalNetwork },
    { name: 'GitHub', url: socialLinks.github, description: t.contact.sourceCodeRepos },
    { name: 'Instagram', url: socialLinks.instagram, description: t.contact.personalUpdates },
  ].filter((item) => item.url);

  return (
    <section
      id="contact"
      aria-label="Contact and Social Links"
      className="w-full bg-paper py-16 sm:py-20 lg:py-24 border-t border-line"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">

            <div className="lg:col-span-7 flex flex-col justify-center">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-accent">
                Get in touch
              </span>

              <h2 className="mt-5 font-serif text-5xl sm:text-6xl lg:text-7xl text-ink leading-[1.04] tracking-tight max-w-2xl">
                {t.contact.title}
              </h2>

              <p className="mt-6 text-base sm:text-lg text-muted leading-relaxed max-w-lg">
                {t.contact.subtitle}
              </p>

              <div className="mt-10 pt-6 border-t border-line max-w-lg">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  {t.contact.directEmail}
                </span>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
                  <a
                    href={`mailto:${socialLinks.email}`}
                    className="text-lg sm:text-xl font-semibold text-ink hover:text-accent transition-colors break-all"
                  >
                    {socialLinks.email}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? t.contact.emailCopied : t.contact.copyEmail}
                    className="inline-flex items-center gap-2 text-xs text-muted hover:text-accent transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    {copied ? t.contact.emailCopied : t.contact.copyEmail}
                  </button>
                </div>

                <a
                  href={`mailto:${socialLinks.email}`}
                  className="inline-flex items-center gap-3 mt-7 px-6 py-3.5 bg-ink text-white text-sm font-medium hover:bg-accent transition-colors group"
                >
                  <Mail className="w-4 h-4" />
                  {t.contact.emailMe}
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[360px] bg-dark text-white p-7 sm:p-9 lg:p-10 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
                    Connect
                  </span>

                  <h3 className="mt-4 font-serif text-3xl sm:text-4xl leading-tight">
                    Find me<br />elsewhere.
                  </h3>

                  <p className="mt-4 text-sm text-white/55 leading-relaxed max-w-xs">
                    {t.contact.ctaDescription}
                  </p>
                </div>

                <div className="mt-10 border-t border-white/15">
                  {socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 py-4 border-b border-white/15 group"
                    >
                      <div>
                        <h4 className="text-base font-medium text-white group-hover:text-[#8FA8FF] transition-colors">
                          {social.name}
                        </h4>
                        <p className="mt-1 text-xs text-white/45">
                          {social.description}
                        </p>
                      </div>

                      <ArrowUpRight className="w-5 h-5 text-white/45 group-hover:text-[#8FA8FF] transition-all group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
