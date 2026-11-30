import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { certifications } from '../../data/certifications';
import { SectionHeading } from '../ui/SectionHeading';
import { CertificateCard } from '../ui/CertificateCard';
import { ScrollReveal } from '../ui/ScrollReveal';

export const Certifications: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section
      id="certifications"
      aria-label="Certifications & Credentials"
      className="w-full bg-gradient-to-b from-[#0B1628] via-[#0E1E3A] to-[#142B4A] py-20 sm:py-28 border-t border-[#142B4A] relative overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/5 w-80 h-80 rounded-full bg-[#3B82F6]/10 blur-3xl pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <SectionHeading
            index="06"
            title={t.certifications.title}
            subtitle={t.certifications.subtitle}
            dark={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, idx) => (
              <ScrollReveal key={cert.id} delay={idx * 0.1}>
                <CertificateCard
                  certification={cert}
                  lang={language}
                />
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
