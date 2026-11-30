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
      className="py-16 sm:py-24 border-t border-[#DCE3EC] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <ScrollReveal>
        <SectionHeading
          index="06"
          title={t.certifications.title}
          subtitle={t.certifications.subtitle}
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
    </section>
  );
};
