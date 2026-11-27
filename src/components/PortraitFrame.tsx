import {useEffect, useRef, useState, type ChangeEvent} from 'react';
import {ExternalLink, RotateCcw, Upload, UserCheck} from 'lucide-react';
import {PROFILE_CONFIG} from '../data/portfolioData';

const STORAGE_KEY = 'sharif_portfolio_portrait_data_url';

interface PortraitFrameProps {
  variant?: 'dark' | 'light';
}

export function PortraitFrame({variant = 'dark'}: PortraitFrameProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string>('');
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setUploadedUrl(saved);
      }
    } catch {
      // Ignore storage access restrictions
    }

    const onSync = () => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY) || '';
        setUploadedUrl(saved);
        setImageError(false);
      } catch {
        // Ignore
      }
    };
    window.addEventListener('sharif-portrait-updated', onSync);
    return () => window.removeEventListener('sharif-portrait-updated', onSync);
  }, []);

  const activeSrc = uploadedUrl || PROFILE_CONFIG.portraitImageUrl;
  const showImage = Boolean(activeSrc) && !imageError;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedUrl(reader.result);
        setImageError(false);
        try {
          window.localStorage.setItem(STORAGE_KEY, reader.result);
          window.dispatchEvent(new Event('sharif-portrait-updated'));
        } catch {
          // Ignore quota errors
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setUploadedUrl('');
    setImageError(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event('sharif-portrait-updated'));
    } catch {
      // Ignore storage errors
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const isDark = variant === 'dark';

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-8 h-full min-h-[380px] ${
        isDark
          ? 'border-white/15 bg-[#111827] text-white'
          : 'border-slate-200 bg-[#F3F5F9] text-slate-900'
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Upload Sharif Al Mahmud Jamil portrait photograph"
      />

      {showImage ? (
        <div className="relative flex-1 overflow-hidden rounded-xl border border-white/10 bg-[#0B1220]">
          <img
            src={activeSrc}
            alt="Sharif Al Mahmud Jamil — Key Account Manager"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full min-h-[300px] object-cover object-top"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1220]/90 via-[#0B1220]/50 to-transparent p-5">
            <p className="font-display text-lg font-semibold text-white">
              {PROFILE_CONFIG.name}
            </p>
            <p className="text-xs text-slate-300 mt-0.5">
              Executive of Sales · SM Technology
            </p>
          </div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div className="text-xs font-medium tracking-wide text-[#60A5FA]">
              <span className={isDark ? 'text-[#60A5FA]' : 'text-[#2563EB]'}>
                LinkedIn Portrait Frame
              </span>
              <span className="mx-2 text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                Dhaka, Bangladesh
              </span>
            </div>
            <UserCheck
              className={`h-5 w-5 shrink-0 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}
              aria-hidden="true"
            />
          </div>

          <div className="my-8 flex flex-col items-center text-center">
            <div
              className={`flex h-28 w-28 items-center justify-center rounded-2xl border font-display text-3xl font-bold tracking-tight ${
                isDark
                  ? 'border-white/15 bg-[#0B1220] text-white'
                  : 'border-slate-300 bg-white text-[#0B1220]'
              }`}
            >
              SMJ
            </div>
            <h3
              className={`mt-5 font-display text-xl font-bold ${
                isDark ? 'text-white' : 'text-[#0B1220]'
              }`}
            >
              {PROFILE_CONFIG.name}
            </h3>
            <p
              className={`mt-1.5 max-w-xs text-sm leading-relaxed ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Executive of Sales at SM Technology. Portrait slot ready for your verified LinkedIn photograph.
            </p>
          </div>

          <div
            className={`rounded-xl border p-4 text-xs ${
              isDark
                ? 'border-white/10 bg-[#0B1220]/70 text-slate-300'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            <p className="leading-relaxed">
              No synthetic photo generated. Upload your real headshot below or set{' '}
              <code className="font-mono-tabular text-[#60A5FA]">portraitImageUrl</code> in{' '}
              <code className="font-mono-tabular">src/data/portfolioData.ts</code>.
            </p>
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
            isDark
              ? 'border-white/15 text-slate-200 hover:border-[#60A5FA] hover:text-white'
              : 'border-slate-300 bg-white text-slate-800 hover:border-[#2563EB]'
          }`}
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showImage ? 'Replace Photo' : 'Upload LinkedIn Photo'}</span>
        </button>

        {uploadedUrl ? (
          <button
            type="button"
            onClick={handleReset}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
              isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        ) : (
          <a
            href={PROFILE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              isDark ? 'text-[#60A5FA] hover:text-white' : 'text-[#2563EB] hover:text-[#1D4ED8]'
            }`}
          >
            <span>View LinkedIn</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
