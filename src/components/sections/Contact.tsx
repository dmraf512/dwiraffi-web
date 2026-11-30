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
      className="py-16 sm:py-24 border-t border-[#DCE3EC] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <ScrollReveal>
        <SectionHeading
          index="08"
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="bg-white rounded-2xl border border-[#DCE3EC] p-8 sm:p-12 shadow-xs hover:shadow-sm transition-shadow">
          <div className="max-w-2xl mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172334] mb-3 text-balance">
              {t.contact.ctaHeadline}
            </h3>
            <p className="text-base text-[#66758A] leading-relaxed">
              {t.contact.ctaDescription}
            </p>
          </div>

          {/* Email Highlight Box with Midnight Blue tokens */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-[#F5F7FA] border border-[#DCE3EC] mb-8 hover:border-[#496783] transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-white border border-[#DCE3EC] text-[#142B4A] shrink-0 shadow-2xs">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-[#496783] block font-mono">{t.contact.directEmail}</span>
                <a
                  href={`mailto:${socialLinks.email}`}
                  className="text-base sm:text-lg font-semibold text-[#172334] hover:text-[#5B91C5] hover:underline"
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
                icon={copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                iconPosition="left"
              >
                {copied ? t.contact.emailCopied : t.contact.copyEmail}
              </Button>
            </div>
          </div>

          {/* Social Platforms Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#DCE3EC]/80">
            {socialLinks.linkedin && (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl border border-[#DCE3EC] hover:border-[#496783] hover:bg-[#F5F7FA] transition-all duration-200 group active:scale-[0.99]"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-5 h-5 text-[#142B4A]" />
                  <div>
                    <span className="text-sm font-semibold text-[#142B4A] block">LinkedIn</span>
                    <span className="text-xs text-[#66758A]">{t.contact.professionalNetwork}</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#496783] group-hover:text-[#5B91C5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}

            {socialLinks.github && (
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl border border-[#DCE3EC] hover:border-[#496783] hover:bg-[#F5F7FA] transition-all duration-200 group active:scale-[0.99]"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-5 h-5 text-[#142B4A]" />
                  <div>
                    <span className="text-sm font-semibold text-[#142B4A] block">GitHub</span>
                    <span className="text-xs text-[#66758A]">{t.contact.sourceCodeRepos}</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#496783] group-hover:text-[#5B91C5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}

            {socialLinks.instagram && (
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl border border-[#DCE3EC] hover:border-[#496783] hover:bg-[#F5F7FA] transition-all duration-200 group active:scale-[0.99]"
              >
                <div className="flex items-center gap-3">
                  <Instagram className="w-5 h-5 text-[#142B4A]" />
                  <div>
                    <span className="text-sm font-semibold text-[#142B4A] block">Instagram</span>
                    <span className="text-xs text-[#66758A]">{t.contact.personalUpdates}</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#496783] group-hover:text-[#5B91C5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
