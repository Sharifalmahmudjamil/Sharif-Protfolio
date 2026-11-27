import {useEffect, useState} from 'react';
import {Download, ExternalLink, FileText, X} from 'lucide-react';
import {PROFILE_CONFIG} from '../data/portfolioData';

const OPEN_CV_EVENT = 'sharif-open-cv-preview';

export function openCvPreview(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_CV_EVENT));
  }
}

export function CvModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener(OPEN_CV_EVENT, onOpen);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener(OPEN_CV_EVENT, onOpen);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={() => setOpen(false)}
    >
      <div
        className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#111827] text-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0B1220] px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <FileText className="h-5 w-5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
            <div className="min-w-0">
              <h2
                id="cv-modal-title"
                className="truncate font-display text-base font-bold text-white sm:text-lg"
              >
                Resume — {PROFILE_CONFIG.name}
              </h2>
              <p className="truncate text-xs text-slate-400">
                Resume_of_Sharif_Al_Mahmud.pdf
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={PROFILE_CONFIG.cvPreviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#60A5FA] hover:bg-white/10 whitespace-nowrap"
            >
              <span>Open Full View</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={PROFILE_CONFIG.cvDownloadUrl}
              download="Resume_of_Sharif_Al_Mahmud.pdf"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close CV preview"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-[#0B1220]">
          <object
            data={`${PROFILE_CONFIG.cvPreviewUrl}#view=FitH`}
            type="application/pdf"
            aria-label="Sharif Al Mahmud Jamil Resume PDF Preview"
            className="h-full w-full"
          >
            <iframe
              src={PROFILE_CONFIG.cvPreviewUrl}
              title="Sharif Al Mahmud Jamil Resume PDF"
              className="h-full w-full border-0"
            />
            <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
              <p className="max-w-md text-sm text-slate-300">
                Your browser cannot display embedded PDF previews here. Use the button below to download or open the full CV directly.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={PROFILE_CONFIG.cvDownloadUrl}
                  download="Resume_of_Sharif_Al_Mahmud.pdf"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>
                <a
                  href={PROFILE_CONFIG.cvPreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:border-[#60A5FA]"
                >
                  <span>Open PDF</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
}
