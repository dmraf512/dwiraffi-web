import React, { useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { certifications } from '../../data/certifications';
import { ScrollReveal } from '../ui/ScrollReveal';
import { CertificateCard } from '../ui/CertificateCard';

export const Certifications: React.FC = () => {
  const { language, t } = useLanguage();
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null);

  return (
    <section
      id="certifications"
      aria-label="Certifications & Credentials"
      className="w-full bg-[#F0EFEA] py-10 sm:py-14 border-t-2 border-[#D5D5CE]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 mb-5">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
                Credentials
              </span>

              <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-ink leading-tight">
                {t.certifications.title}
              </h2>
            </div>

            <div className="lg:col-span-7 lg:pt-2">
              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
                {t.certifications.subtitle}
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="border-t border-line">
          {certifications.map((cert, index) => (
            <ScrollReveal key={cert.id} delay={index * 0.05}>
              <CertificateCard
                certification={cert}
                lang={language}
                isSelected={selectedCertificate === cert.id}
                onTogglePreview={() =>
                  setSelectedCertificate(current => current === cert.id ? null : cert.id)
                }
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
