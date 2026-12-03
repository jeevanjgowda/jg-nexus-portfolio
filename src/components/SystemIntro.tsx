import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const INTRO_STORAGE_KEY = 'jg_nexus_intro_seen_v1';

interface SystemIntroProps {
  forcePlay?: boolean;
  onComplete: () => void;
}

export function SystemIntro({ forcePlay = false, onComplete }: SystemIntroProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (forcePlay) return true;
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(INTRO_STORAGE_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const overlayRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<SVGSVGElement>(null);
  const coreRef = useRef<SVGGElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const identityRef = useRef<HTMLDivElement>(null);
  const coordsRef = useRef<HTMLDivElement>(null);

  const finishIntro = () => {
    try {
      window.localStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setVisible(false);
    onComplete();
  };

  useEffect(() => {
    if (forcePlay) {
      setVisible(true);
    }
  }, [forcePlay]);

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    if (prefersReducedMotion && !forcePlay) {
      finishIntro();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          finishIntro();
        },
      });

      // 01. Architectural frame & grid lines appear
      tl.fromTo(
        gridRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.45, ease: 'power2.out' },
      );

      // 02-03. Computational geometry structure forms
      if (coreRef.current) {
        const paths = coreRef.current.querySelectorAll('.geo-stroke');
        tl.fromTo(
          paths,
          { strokeDashoffset: 320, opacity: 0.1 },
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.05,
            ease: 'power3.out',
          },
          '-=0.2',
        );
      }

      // 04. Technical coordinates & indicators appear
      tl.fromTo(
        coordsRef.current,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
        '-=0.35',
      );

      // 05. Controlled light sweep reveals identity
      tl.fromTo(
        sweepRef.current,
        { xPercent: -110, opacity: 0.9 },
        { xPercent: 120, opacity: 0, duration: 0.7, ease: 'power2.inOut' },
        '-=0.1',
      );

      tl.fromTo(
        identityRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
        '-=0.55',
      );

      // Hold briefly then dissolve smoothly into main view
      tl.to(overlayRef.current, {
        opacity: 0,
        duration: 0.5,
        delay: 0.65,
        ease: 'power2.inOut',
      });
    }, overlayRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, prefersReducedMotion, forcePlay]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-label="System initialization intro"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#080A0E] text-[#F4F6F8] overflow-hidden"
    >
      {/* Architectural SVG Structural Blueprint */}
      <svg
        ref={gridRef}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="intro-blue-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#387BFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#69DFFF" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        <line x1="0" y1="400" x2="1200" y2="400" stroke="#B8C1CC" strokeOpacity="0.08" strokeWidth="1" />
        <line x1="600" y1="0" x2="600" y2="800" stroke="#B8C1CC" strokeOpacity="0.08" strokeWidth="1" />
        <circle cx="600" cy="400" r="240" fill="none" stroke="#B8C1CC" strokeOpacity="0.07" strokeWidth="1" />
        <circle cx="600" cy="400" r="340" fill="none" stroke="#B8C1CC" strokeOpacity="0.04" strokeWidth="1" />

        <g ref={coreRef}>
          <polygon
            className="geo-stroke"
            points="600,210 765,305 765,495 600,590 435,495 435,305"
            fill="none"
            stroke="url(#intro-blue-grad)"
            strokeWidth="1.5"
            strokeDasharray="320"
          />
          <polygon
            className="geo-stroke"
            points="600,255 725,328 725,472 600,545 475,472 475,328"
            fill="none"
            stroke="#69DFFF"
            strokeOpacity="0.55"
            strokeWidth="1"
            strokeDasharray="320"
          />
          <polygon
            className="geo-stroke"
            points="600,210 725,472 475,472"
            fill="none"
            stroke="#B8C1CC"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="320"
          />
          <polygon
            className="geo-stroke"
            points="600,590 725,328 475,328"
            fill="none"
            stroke="#D9A65B"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="320"
          />
          <line
            className="geo-stroke"
            x1="435"
            y1="305"
            x2="765"
            y2="495"
            stroke="#387BFF"
            strokeOpacity="0.3"
            strokeWidth="1"
            strokeDasharray="320"
          />
          <line
            className="geo-stroke"
            x1="765"
            y1="305"
            x2="435"
            y2="495"
            stroke="#387BFF"
            strokeOpacity="0.3"
            strokeWidth="1"
            strokeDasharray="320"
          />
        </g>
      </svg>

      {/* Controlled light sweep */}
      <div
        ref={sweepRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#387BFF]/18 to-transparent"
      />

      {/* Top metadata bar */}
      <div
        ref={coordsRef}
        className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-10 opacity-0"
      >
        <div className="font-mono-tabular text-xs tracking-wider text-[#858F9C]">
          12.9716° N · 77.5946° E · BENGALURU
        </div>
        <button
          type="button"
          onClick={finishIntro}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#B8C1CC]/20 bg-[#101318] px-4 py-2 text-xs font-medium text-[#F4F6F8] transition-colors hover:border-[#387BFF] hover:text-[#69DFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#387BFF]"
        >
          <span>Skip Intro</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Center Identity Reveal */}
      <div
        ref={identityRef}
        className="relative z-10 mx-auto max-w-3xl px-6 text-center opacity-0"
      >
        <p className="font-mono-tabular text-xs tracking-[0.22em] text-[#69DFFF]">
          JG / NEXUS
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F6F8] sm:text-5xl">
          Jeevan J Gowda
        </h2>
        <p className="mt-4 font-mono-tabular text-xs tracking-[0.14em] text-[#B8C1CC] sm:text-sm">
          AI &amp; Machine Learning · Software Engineering · System Design
        </p>
      </div>

      {/* Bottom Calibration Footer */}
      <div className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-10">
        <span className="font-mono-tabular text-xs text-[#858F9C]">
          The Architecture of Intelligence
        </span>
        <span className="font-mono-tabular text-xs text-[#858F9C]">
          REVA University · 2025–2029
        </span>
      </div>
    </div>
  );
}
