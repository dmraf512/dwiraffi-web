import React, { useState } from 'react';
import { Certification, Language } from '../../types';
import { resolveLocalized, copyToClipboard } from '../../lib/utils';
import { useLanguage } from '../../hooks/useLanguage';
import { ExternalLink, Check, Copy } from 'lucide-react';

interface CertificateCardProps {
  certification: Certification;
  lang: Language;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
  certification,
  lang
}) => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyId = async () => {
    if (!certification.credentialId) return;

    await copyToClipboard(certification.credentialId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="group grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-8 py-3.5 sm:py-4 border-b border-line transition-colors duration-300 hover:border-accent/50">
      <div className="lg:col-span-3">
        <span className="text-xs sm:text-sm font-semibold text-accent">
          {certification.issuer}
        </span>

        {(certification.issueDate || certification.expirationDate) && (
          <div className="mt-1.5 space-y-1">
            {certification.issueDate && (
              <p className="font-mono text-[11px] text-muted">
                {t.certifications.issuedOn}: {certification.issueDate}
              </p>
            )}
            {certification.expirationDate && (
              <p className="font-mono text-[11px] text-muted">
                {t.certifications.expiresOn}: {certification.expirationDate}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="lg:col-span-9">
        <h3 className="text-base sm:text-lg font-semibold text-ink tracking-tight transition-colors duration-300 group-hover:text-accent">
          {certification.name}
        </h3>

        <p className="mt-1.5 text-sm text-muted leading-relaxed max-w-2xl">
          {resolveLocalized(certification.description, lang)}
        </p>

        {(certification.credentialId || certification.verificationUrl) && (
          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
            {certification.credentialId && (
              <button
                type="button"
                onClick={handleCopyId}
                title={t.certifications.copyCredentialId}
                aria-label={t.certifications.copyCredentialId}
                className="inline-flex items-center gap-2 text-[11px] font-mono text-muted hover:text-ink transition-colors cursor-pointer"
              >
                <span>ID: {certification.credentialId}</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-accent" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            )}

            {certification.verificationUrl && (
              <a
                href={certification.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-ink transition-colors"
              >
                {t.certifications.verifyCredential}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

