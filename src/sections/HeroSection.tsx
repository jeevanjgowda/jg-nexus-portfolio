import { lazy, Suspense, useState } from 'react';
import { ArrowDownRight, FileText, Github, Linkedin } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { HeroViewMode } from '../scenes/HeroSculptureCanvas';

const HeroSculptureCanvas = lazy(() =>
  import('../scenes/HeroSculptureCanvas').then((m) => ({ default: m.HeroSculptureCanvas })),
);

const VIEW_MODES: { id: HeroViewMode; label: string }[] = [
  { id: 'orbital', label: 'Orbital' },
  { id: 'exploded', label: 'Exploded' },
  { id: 'blueprint', label: 'Blueprint' },
];

export function HeroSection() {
  const [viewMode, setViewMode] = useState<HeroViewMode>('orbital');

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#080A0E] pt-16 text-[#F4F6F8]"
    >
      {/* Full-bleed Interactive 3D Stage */}
      <div className="absolute inset-0 z-0">
        <Suspense
          fallback={<div className="h-full w-full bg-[#080A0E] bg-architectural-grid-dark" />}
        >
          <HeroSculptureCanvas viewMode={viewMode} />
        </Suspense>
      </div>

      {/* Measured contrast scrim so left editorial typography remains crisp on all screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[#080A0E]/55 sm:bg-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#080A0E]/92 via-[#080A0E]/68 to-transparent lg:via-[#080A0E]/50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 z-[1] bg-gradient-to-t from-[#080A0E] via-[#080A0E]/60 to-transparent"
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-2xl">
          {/* Identity Lockup */}
          <p className="font-mono-tabular text-xs font-medium tracking-[0.16em] text-[#69DFFF]">
            Jeevan J Gowda
          </p>
          <p className="mt-2 font-mono-tabular text-xs tracking-wide text-[#B8C1CC] sm:text-sm">
            AI &amp; Machine Learning Enthusiast · Software Developer · Engineering Problem Solver
          </p>

          {/* Architectural Headline */}
          <h1 className="mt-5 sm:mt-6 font-display text-[clamp(1.9rem,4.5vw,3.9rem)] font-bold leading-[1.08] tracking-tight text-[#F4F6F8]">
            Building Intelligent Systems.
            <br />
            Engineering Digital Solutions.
          </h1>

          {/* Concise Introduction */}
          <p className="mt-5 sm:mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[#B8C1CC] lg:text-lg">
            I&apos;m a technology enthusiast pursuing B.Tech at REVA University, exploring artificial
            intelligence, machine learning, software development, and practical engineering
            solutions.
          </p>

          {/* Primary Actions */}
          <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#387BFF] px-5 sm:px-6 py-3 text-sm font-semibold text-[#F4F6F8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2968E6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#69DFFF]"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#resume"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#B8C1CC]/25 bg-[#101318]/90 px-5 sm:px-6 py-3 text-sm font-semibold text-[#F4F6F8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#69DFFF]/60 hover:bg-[#1C222B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#387BFF]"
            >
              <FileText className="h-4 w-4 text-[#B8C1CC]" />
              <span>View Resume</span>
            </a>
          </div>

          {/* External Engineering Profiles */}
          <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-5 sm:gap-6 text-sm text-[#B8C1CC]">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-[#F4F6F8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#387BFF]"
            >
              <Github className="h-4 w-4 text-[#858F9C]" />
              <span>GitHub</span>
            </a>
            <span aria-hidden="true" className="text-[#858F9C]/50">
              /
            </span>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-[#F4F6F8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#387BFF]"
            >
              <Linkedin className="h-4 w-4 text-[#858F9C]" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Bottom-Right Compact 3D Sculpture Inspection Toolbar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 lg:mt-14">
          <span className="hidden lg:inline font-mono-tabular text-[11px] text-[#858F9C]">
            Drag 3D assembly to inspect · Scroll to transform
          </span>
          <span className="lg:hidden font-mono-tabular text-[11px] text-[#858F9C]">
            Interactive 3D assembly · Scroll to explore
          </span>

          <div
            role="tablist"
            aria-label="3D sculpture inspection mode"
            className="inline-flex items-center gap-1 rounded-md border border-[#B8C1CC]/15 bg-[#101318]/90 p-1"
          >
            {VIEW_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={viewMode === m.id}
                onClick={() => setViewMode(m.id)}
                className={`min-h-[44px] sm:min-h-[36px] rounded px-3 py-1 font-mono-tabular text-xs font-medium whitespace-nowrap transition-colors ${
                  viewMode === m.id
                    ? 'bg-[#387BFF] text-[#F4F6F8]'
                    : 'text-[#B8C1CC] hover:text-[#F4F6F8]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Full-Width Technical Indicator Strip (Zero pills, clean typographic hairline row) */}
      <div className="relative z-10 border-t border-[#B8C1CC]/12 bg-[#080A0E]/85">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#B8C1CC]/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4 sm:pr-6">
            <span className="font-mono-tabular text-xs text-[#858F9C]">Location</span>
            <span className="font-mono-tabular text-xs font-medium text-[#F4F6F8]">India</span>
          </div>
          <div className="flex items-center justify-between py-4 sm:px-6">
            <span className="font-mono-tabular text-xs text-[#858F9C]">Focus</span>
            <span className="font-mono-tabular text-xs font-medium text-[#69DFFF]">AI / ML</span>
          </div>
          <div className="flex items-center justify-between py-4 sm:pl-6">
            <span className="font-mono-tabular text-xs text-[#858F9C]">Status</span>
            <span className="font-mono-tabular text-xs font-medium text-[#D9A65B]">
              Learning &amp; Building
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
