import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { socialLinks } from '../../data/social';
import { copyToClipboard } from '../../lib/utils';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { ScrollReveal } from '../ui/ScrollReveal';
import { Mail, Copy, Check, Linkedin, Github, Instagram, ArrowUpRight } from 'lucide-react';

export const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!socialLinks.email) return;
    await copyToClipboard(socialLinks.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      aria-label="Contact and Social Links"
      className="w-full bg-gradient-to-b from-[#F5F7FA] via-[#EDF3FA] to-[#DCE6F1]/50 py-20 sm:py-28 border-t border-[#2456A6]/20 relative overflow-hidden"
    >
      {/* Background Decorative Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: `linear-gradient(#2456A6 1px, transparent 1px), linear-gradient(to right, #2456A6 1px, transparent 1px)`,
          backgroundSize: '36px 36px'
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <SectionHeading
            index="08"
            title={t.contact.title}
            subtitle={t.contact.subtitle}
            dark={false}
          />

          {/* Premium Deep Navy Feature Showcase Container */}
          <div className="relative bg-gradient-to-br from-[#0B1628] via-[#142B4A] to-[#0E1E3A] rounded-2xl border border-[#2456A6]/60 p-8 sm:p-12 shadow-2xl overflow-hidden before:absolute before:top-0 before:left-0 before:right-0 before:h-1 before:bg-gradient-to-r before:from-[#2456A6] before:via-[#3B82F6] before:to-[#22D3EE]">
            {/* Subtle Cyan Glow */}
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#22D3EE]/10 blur-3xl pointer-events-none"
            />

            <div className="max-w-2xl mb-8 relative z-10">
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3 text-balance">
                {t.contact.ctaHeadline}
              </h3>
              <p className="text-base text-[#DCE6F1]/90 leading-relaxed">
                {t.contact.ctaDescription}
              </p>
            </div>

            {/* Email Highlight Box with Electric Accents */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-[#0B1628]/90 border border-[#2456A6]/60 mb-8 hover:border-[#22D3EE] transition-colors relative z-10 shadow-inner">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[#142B4A] border border-[#2456A6]/60 text-[#22D3EE] shrink-0 shadow-2xs">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-[#22D3EE] block font-mono font-medium">{t.contact.directEmail}</span>
                  <a
                    href={`mailto:${socialLinks.email}`}
                    className="text-base sm:text-lg font-semibold text-white hover:text-[#22D3EE] transition-colors"
                  >
                    {socialLinks.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  href={`mailto:${socialLinks.email}`}
                  variant="primary"
                  size="sm"
                >
                  {t.contact.emailMe}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleCopyEmail}
                  icon={copied ? <Check className="w-3.5 h-3.5 text-[#22D3EE]" /> : <Copy className="w-3.5 h-3.5" />}
                  iconPosition="left"
                >
                  {copied ? t.contact.emailCopied : t.contact.copyEmail}
                </Button>
              </div>
            </div>

            {/* Social Platforms Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#2456A6]/40 relative z-10">
              {socialLinks.linkedin && (
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl border border-[#2456A6]/40 bg-[#0B1628]/70 hover:border-[#22D3EE] hover:bg-[#142B4A] transition-all duration-200 group active:scale-[0.99] shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-5 h-5 text-[#22D3EE]" />
                    <div>
                      <span className="text-sm font-semibold text-white block">LinkedIn</span>
                      <span className="text-xs text-[#DCE6F1]/70">{t.contact.professionalNetwork}</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#2456A6] group-hover:text-[#22D3EE] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}

              {socialLinks.github && (
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl border border-[#2456A6]/40 bg-[#0B1628]/70 hover:border-[#22D3EE] hover:bg-[#142B4A] transition-all duration-200 group active:scale-[0.99] shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <Github className="w-5 h-5 text-[#22D3EE]" />
                    <div>
                      <span className="text-sm font-semibold text-white block">GitHub</span>
                      <span className="text-xs text-[#DCE6F1]/70">{t.contact.sourceCodeRepos}</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#2456A6] group-hover:text-[#22D3EE] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}

              {socialLinks.instagram && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl border border-[#2456A6]/40 bg-[#0B1628]/70 hover:border-[#22D3EE] hover:bg-[#142B4A] transition-all duration-200 group active:scale-[0.99] shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <Instagram className="w-5 h-5 text-[#22D3EE]" />
                    <div>
                      <span className="text-sm font-semibold text-white block">Instagram</span>
                      <span className="text-xs text-[#DCE6F1]/70">{t.contact.personalUpdates}</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#2456A6] group-hover:text-[#22D3EE] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
