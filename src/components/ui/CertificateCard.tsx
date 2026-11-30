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
    <div className="bg-[#142B4A]/60 backdrop-blur-xs rounded-xl border border-[#2456A6]/40 hover:border-[#22D3EE] p-6 flex flex-col justify-between transition-all duration-200 shadow-md hover:shadow-[0_4px_24px_rgba(34,211,238,0.2)] h-full">
      <div>
        {/* Organization & Year metadata */}
        <div className="flex items-center justify-between text-xs text-[#DCE6F1] mb-3">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#22D3EE]" />
            <span className="font-semibold text-[#22D3EE]">{certification.issuer}</span>
            {certification.issueDate && (
              <>
                <span aria-hidden="true" className="text-[#2456A6]">·</span>
                <span className="font-mono text-[#DCE6F1]/80">{certification.issueDate}</span>
              </>
            )}
          </div>
        </div>

        {/* Name */}
        <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">
          {certification.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-[#DCE6F1]/90 leading-relaxed mb-4">
          {resolveLocalized(certification.description, lang)}
        </p>
      </div>

      <div className="pt-4 border-t border-[#2456A6]/40 flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Credential ID */}
        {certification.credentialId && (
          <div className="flex items-center gap-1.5 text-[#22D3EE]">
            <span className="font-mono text-[11px] bg-[#0B1628] px-2.5 py-1 rounded border border-[#2456A6]/60 text-[#22D3EE] shadow-2xs">
              {certification.credentialId}
            </span>
            <button
              type="button"
              onClick={handleCopyId}
              title={t.certifications.copyCredentialId}
              aria-label={t.certifications.copyCredentialId}
              className="p-1 hover:text-[#22D3EE] text-[#DCE6F1] transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#22D3EE]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        )}

        {/* Verify Link */}
        {certification.verificationUrl && (
          <a
            href={certification.verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#22D3EE] hover:text-white transition-colors ml-auto group"
          >
            <span>{t.certifications.verifyCredential}</span>
            <ExternalLink className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}
      </div>
    </div>
  );
};
