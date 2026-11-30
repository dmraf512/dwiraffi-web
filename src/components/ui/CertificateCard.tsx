import React, { useState } from 'react';
import { Certification, Language } from '../../types';
import { resolveLocalized, copyToClipboard } from '../../lib/utils';
import { useLanguage } from '../../hooks/useLanguage';
import { Award, ExternalLink, Check, Copy } from 'lucide-react';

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
    <div className="bg-white rounded-xl border border-[#DCE3EC] hover:border-[#496783] p-6 flex flex-col justify-between transition-all duration-200 shadow-xs hover:shadow-sm">
      <div>
        {/* Organization & Year metadata */}
        <div className="flex items-center justify-between text-xs text-[#496783] mb-3">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#142B4A]" />
            <span className="font-semibold text-[#142B4A]">{certification.issuer}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{certification.issueDate}</span>
          </div>
        </div>

        {/* Name */}
        <h3 className="text-base sm:text-lg font-semibold text-[#172334] mb-2 leading-snug">
          {certification.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-[#66758A] leading-relaxed mb-4">
          {resolveLocalized(certification.description, lang)}
        </p>
      </div>

      <div className="pt-4 border-t border-[#DCE3EC]/80 flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Credential ID */}
        {certification.credentialId && (
          <div className="flex items-center gap-1.5 text-[#496783]">
            <span className="font-mono text-[11px] bg-[#F5F7FA] px-2 py-0.5 rounded border border-[#DCE3EC] text-[#496783]">
              {certification.credentialId}
            </span>
            <button
              type="button"
              onClick={handleCopyId}
              title={t.certifications.copyCredentialId}
              aria-label={t.certifications.copyCredentialId}
              className="p-1 hover:text-[#142B4A] text-[#496783] transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        )}

        {/* Verify Link */}
        {certification.verificationUrl && (
          <a
            href={certification.verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#142B4A] hover:text-[#5B91C5] hover:underline ml-auto"
          >
            <span>{t.certifications.verifyCredential}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
};
