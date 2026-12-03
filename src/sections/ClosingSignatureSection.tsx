import { ArrowUp, RotateCcw } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function ClosingSignatureSection({ onReplayIntro }: { onReplayIntro: () => void }) {
  return (
    <footer className="relative border-t border-[#B8C1CC]/12 bg-[#080A0E] py-20 text-[#F4F6F8]">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        {/* Minimal Architectural Geometry Emblem matching Opening */}
        <svg viewBox="0 0 120 120" className="h-16 w-16" aria-hidden="true">
          <polygon
            points="60,10 104,35 104,85 60,110 16,85 16,35"
            fill="none"
            stroke="#387BFF"
            strokeWidth="1.5"
          />
          <polygon
            points="60,28 88,44 88,76 60,92 32,76 32,44"
            fill="none"
            stroke="#69DFFF"
            strokeOpacity="0.6"
            strokeWidth="1"
          />
          <circle cx="60" cy="60" r="4" fill="#D9A65B" />
        </svg>

        <p className="mt-6 font-mono-tabular text-xs tracking-[0.22em] text-[#69DFFF]">
          {SITE_CONFIG.brandMark}
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F4F6F8] sm:text-3xl">
          {SITE_CONFIG.fullName}
        </h2>
        <p className="mt-3 font-heading text-sm tracking-wide text-[#B8C1CC]">
          Engineering the Next Possibility.
        </p>

        <div className="mt-12 flex w-full flex-col items-center justify-between gap-4 border-t border-[#B8C1CC]/10 pt-8 text-xs text-[#858F9C] sm:flex-row">
          <span className="font-mono-tabular">
            © {new Date().getFullYear()} {SITE_CONFIG.fullName} · {SITE_CONFIG.location}
          </span>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex min-h-[40px] items-center gap-1.5 font-mono-tabular text-xs text-[#858F9C] transition-colors hover:text-[#69DFFF]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Intro</span>
            </button>

            <a
              href="#hero"
              className="inline-flex min-h-[40px] items-center gap-1.5 font-mono-tabular text-xs text-[#B8C1CC] transition-colors hover:text-[#F4F6F8]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
