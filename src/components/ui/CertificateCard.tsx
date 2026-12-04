import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { Certification, Language } from '../../types';
import { resolveLocalized, copyToClipboard } from '../../lib/utils';
import { useLanguage } from '../../hooks/useLanguage';
import { ExternalLink, Check, Copy, FileText, Maximize2, X } from 'lucide-react';

GlobalWorkerOptions.workerSrc = workerSrc;

interface CertificateCardProps {
  certification: Certification;
  lang: Language;
  isSelected: boolean;
  onTogglePreview: () => void;
}


const PdfPreview: React.FC<{ pdf: string; title: string; fullscreen?: boolean }> = ({
  pdf,
  title,
  fullscreen = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const [pdfDocument, setPdfDocument] = useState<any>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    const loadingTask = getDocument({ url: pdf });

    setLoading(true);
    setError(false);
    setPdfDocument(null);

    loadingTask.promise
      .then((document) => {
        if (cancelled) return;
        setPdfDocument(document);
      })
      .catch((err) => {
        if (!cancelled) {
          console.error("PDF loading error:", err);
          setErrorMessage(err?.message || String(err));
          setError(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
      void loadingTask.destroy();
    };
  }, [pdf]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let timer: ReturnType<typeof setTimeout>;

    const updateWidth = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const nextWidth = container.clientWidth - 24;
        setContainerWidth((previous) =>
          Math.abs(previous - nextWidth) >= 5 ? nextWidth : previous
        );
      }, 120);
    };

    const observer = new ResizeObserver(updateWidth);

    observer.observe(container);
    updateWidth();

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!pdfDocument || containerWidth <= 0) return;

    let cancelled = false;
    const renderTasks: any[] = [];

    const renderAllPages = async () => {
      try {
        const totalPages = fullscreen ? pdfDocument.numPages : 1;

        for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
          if (cancelled) return;

          const page = await pdfDocument.getPage(pageNumber);
          const baseViewport = page.getViewport({ scale: 1 });
          const scale = Math.min(containerWidth / baseViewport.width, 2);
          const viewport = page.getViewport({ scale });

          const canvas = canvasRefs.current[pageNumber - 1];
          const context = canvas?.getContext("2d");

          if (!canvas || !context || cancelled) return;

          const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

          canvas.width = Math.floor(viewport.width * pixelRatio);
          canvas.height = Math.floor(viewport.height * pixelRatio);
          canvas.style.width = `${viewport.width}px`;
          canvas.style.height = `${viewport.height}px`;

          const task = page.render({
            canvas,
            canvasContext: context,
            viewport,
            transform: [pixelRatio, 0, 0, pixelRatio, 0, 0]
          });

          renderTasks.push(task);
          await task.promise;
        }

        if (!cancelled) setLoading(false);
      } catch (err: any) {
        if (!cancelled && err?.name !== "RenderingCancelledException") {
          console.error("PDF rendering error:", err);
          setErrorMessage(err?.message || String(err));
          setError(true);
          setLoading(false);
        }
      }
    };

    renderAllPages();

    return () => {
      cancelled = true;
      renderTasks.forEach((task) => task.cancel());
    };
  }, [pdfDocument, containerWidth]);

  return (
    <div
      ref={containerRef}
      className={`w-full flex flex-col items-center gap-4 overflow-auto p-3 ${
        fullscreen ? "min-h-full" : "min-h-[300px]"
      }`}
    >
      {loading && !error && (
        <div className="self-center text-xs font-mono text-gray-500">
          Loading certificate...
        </div>
      )}

      {error && (
        <div className="self-center text-xs font-mono text-red-600">
          Unable to load certificate: {errorMessage}
        </div>
      )}

      {pdfDocument &&
        Array.from({ length: fullscreen ? pdfDocument.numPages : 1 }, (_, index) => (
          <canvas
            key={`${pdf}-${index}`}
            ref={(element) => {
              canvasRefs.current[index] = element;
            }}
            aria-label={`${title} - Page ${index + 1}`}
            className={`max-w-full h-auto shadow-sm ${
              error ? "hidden" : ""
            }`}
          />
        ))}
    </div>
  );
};

export const CertificateCard: React.FC<CertificateCardProps> = ({
  certification,
  lang,
  isSelected,
  onTogglePreview
}) => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const reduceMotion = useReducedMotion();

  const pdf = certification.certificatePdf;

  const handleCopyId = async () => {
    if (!certification.credentialId) return;
    await copyToClipboard(certification.credentialId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    if (!isFullscreen) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsFullscreen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen]);

  return (
    <>
      <motion.article
        initial={reduceMotion ? false : { opacity: 0, x: -18 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        whileHover={undefined}
        className="certificate-card group relative grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 py-3.5 sm:py-4 border-b border-line transition-colors duration-300 hover:border-accent/50"
      >
        <span className="certificate-scan" />

        <div className={isSelected ? "lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5" : "lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-8"}>
          <div className={isSelected ? "sm:col-span-4 lg:col-span-4" : "lg:col-span-3"}>
            <span className="certificate-issuer text-xs sm:text-sm font-semibold text-accent">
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

          <div className={isSelected ? "sm:col-span-8 lg:col-span-8" : "lg:col-span-9"}>
            <h3 className="certificate-title text-base sm:text-lg font-semibold text-ink tracking-tight transition-colors duration-300 group-hover:text-accent">
              {certification.name}
            </h3>

            <p className="mt-1.5 text-sm text-muted leading-relaxed max-w-2xl">
              {resolveLocalized(certification.description, lang)}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
              {certification.credentialId && (
                <button
                  type="button"
                  onClick={handleCopyId}
                  title={t.certifications.copyCredentialId}
                  aria-label={t.certifications.copyCredentialId}
                  className="certificate-action inline-flex items-center gap-2 text-[11px] font-mono text-muted hover:text-ink transition-colors cursor-pointer"
                >
                  <span>ID: {certification.credentialId}</span>
                  <AnimateCopyIcon copied={copied} />
                </button>
              )}

              {certification.verificationUrl && (
                <a
                  href={certification.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-action inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-ink transition-colors"
                >
                  {t.certifications.verifyCredential}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {pdf && (
                <button
                  type="button"
                  onClick={onTogglePreview}
                  aria-expanded={isSelected}
                  className="certificate-action inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-ink transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  {isSelected
                    ? (lang === 'id' ? 'Tutup Sertifikat' : 'Hide Certificate')
                    : t.certifications.viewCertificate}
                </button>
              )}
            </div>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isSelected && pdf && (
            <motion.div
              key={pdf}
              initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 min-w-0"
            >
              <motion.div
                whileHover={reduceMotion ? undefined : { scale: 1.035, y: -3 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative border border-line bg-[#E7E6E0] overflow-hidden transition-colors duration-500 hover:border-accent/70"
              >
                <PdfPreview pdf={pdf} title={certification.name} />
                <button
                  type="button"
                  onClick={() => setIsFullscreen(true)}
                  className="absolute top-2 right-2 inline-flex items-center gap-1.5 px-3 py-2 bg-paper/95 text-ink text-[10px] font-mono uppercase tracking-wider hover:bg-accent hover:text-white transition-colors shadow-sm"
                >
                  <Maximize2 size={13} />
                  {lang === 'id' ? 'Perbesar' : 'Expand'}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>

      <AnimatePresence>
        {isFullscreen && pdf && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-ink/95 backdrop-blur-md flex flex-col p-3 sm:p-6"
          >
            <div className="flex items-center justify-between gap-4 pb-3">
              <span className="text-white text-sm font-semibold truncate">
                {certification.name}
              </span>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                aria-label="Close fullscreen"
                className="shrink-0 p-2 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={23} />
              </button>
            </div>
            <div className="flex-1 min-h-0 overflow-auto bg-[#E7E6E0]">
              <PdfPreview pdf={pdf} title={certification.name} fullscreen />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const AnimateCopyIcon: React.FC<{ copied: boolean }> = ({ copied }) => (
  <motion.span
    key={copied ? 'copied' : 'copy'}
    initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
    animate={{ opacity: 1, scale: 1, rotate: 0 }}
    transition={{ duration: 0.2 }}
  >
    {copied
      ? <Check className="w-3.5 h-3.5 text-accent" />
      : <Copy className="w-3.5 h-3.5" />}
  </motion.span>
);
