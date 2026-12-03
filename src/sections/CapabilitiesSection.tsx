import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  CAPABILITIES,
  CAPABILITY_CATEGORIES,
  type CapabilityCategory,
  type CapabilityItem,
} from '../data/portfolioData';

type CategoryFilter = 'all' | CapabilityCategory['id'];

export function CapabilitiesSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [selectedId, setSelectedId] = useState<string>('python');

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'all') return CAPABILITIES;
    return CAPABILITIES.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeTech: CapabilityItem = useMemo(() => {
    return (
      visibleItems.find((i) => i.id === selectedId) ||
      CAPABILITIES.find((i) => i.id === selectedId) ||
      CAPABILITIES[0]
    );
  }, [visibleItems, selectedId]);

  const handleCategoryChange = (cat: CategoryFilter) => {
    setSelectedCategory(cat);
    if (cat !== 'all') {
      const firstInCat = CAPABILITIES.find((c) => c.category === cat);
      if (firstInCat) setSelectedId(firstInCat.id);
    }
  };

  return (
    <section
      id="capabilities"
      className="relative bg-[#F4F6F8] bg-architectural-grid-light py-24 text-[#080A0E] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter Tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#101318]/12 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-medium tracking-[0.14em] text-[#387BFF]">
              Technical Capabilities
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#080A0E] sm:text-5xl">
              The Technology Behind the Work.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical capabilities by domain"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#101318]/6 p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => handleCategoryChange('all')}
              className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#080A0E] text-[#F4F6F8]'
                  : 'text-[#1C222B] hover:text-[#387BFF]'
              }`}
            >
              All Systems
            </button>
            {CAPABILITY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[#080A0E] text-[#F4F6F8]'
                    : 'text-[#1C222B] hover:text-[#387BFF]'
                }`}
              >
                {cat.label.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Main Architectural Node Matrix + Inspector */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Interactive Architecture Graph & Grouped Nodes */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8 lg:col-span-8"
          >
            {/* Connected Domain Topology SVG */}
            <div className="hidden sm:block rounded-lg border border-[#101318]/12 bg-white p-5">
              <div className="mb-3 flex items-center justify-between font-mono-tabular text-xs text-[#858F9C]">
                <span>System Architecture Topology</span>
                <span>Select any node below to inspect</span>
              </div>
              <svg viewBox="0 0 760 120" className="w-full" aria-hidden="true">
                {/* Hub-to-branch architectural lines */}
                <path
                  d="M 380 24 L 380 48 M 95 48 L 665 48 M 95 48 L 95 76 M 285 48 L 285 76 M 475 48 L 475 76 M 665 48 L 665 76"
                  fill="none"
                  stroke="#101318"
                  strokeOpacity="0.2"
                  strokeWidth="1.25"
                />
                {/* Active highlight path */}
                {(() => {
                  const xMap: Record<CapabilityCategory['id'], number> = {
                    programming: 95,
                    frameworks: 285,
                    'data-tools': 475,
                    'core-domains': 665,
                  };
                  const targetX = xMap[activeTech.category];
                  return (
                    <path
                      d={`M 380 24 L 380 48 L ${targetX} 48 L ${targetX} 76`}
                      fill="none"
                      stroke="#387BFF"
                      strokeWidth="2.2"
                    />
                  );
                })()}

                {/* Central Hub */}
                <rect x="308" y="4" width="144" height="24" rx="4" fill="#080A0E" />
                <text
                  x="380"
                  y="20"
                  textAnchor="middle"
                  className="fill-[#F4F6F8] font-mono text-[10px] font-medium"
                >
                  JG / STACK CORE
                </text>

                {/* 4 Branch Nodes */}
                {(
                  [
                    { id: 'programming', label: 'PROGRAMMING', x: 95 },
                    { id: 'frameworks', label: 'FRAMEWORKS', x: 285 },
                    { id: 'data-tools', label: 'DATA & TOOLS', x: 475 },
                    { id: 'core-domains', label: 'CORE DOMAINS', x: 665 },
                  ] as const
                ).map((branch) => {
                  const isActive = activeTech.category === branch.id;
                  return (
                    <g key={branch.id}>
                      <rect
                        x={branch.x - 74}
                        y="76"
                        width="148"
                        height="32"
                        rx="4"
                        fill={isActive ? '#387BFF' : '#F4F6F8'}
                        stroke={isActive ? '#387BFF' : '#101318'}
                        strokeOpacity={isActive ? 1 : 0.18}
                      />
                      <text
                        x={branch.x}
                        y="96"
                        textAnchor="middle"
                        className={`font-mono text-[10px] font-semibold ${
                          isActive ? 'fill-[#F4F6F8]' : 'fill-[#1C222B]'
                        }`}
                      >
                        {branch.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Grouped Interactive Nodes */}
            <div className="space-y-6">
              {CAPABILITY_CATEGORIES.filter(
                (cat) => selectedCategory === 'all' || cat.id === selectedCategory,
              ).map((cat) => {
                const items = CAPABILITIES.filter((i) => i.category === cat.id);
                return (
                  <div
                    key={cat.id}
                    className="rounded-lg border border-[#101318]/12 bg-white p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#101318]/10 pb-3">
                      <h3 className="font-heading text-base font-bold text-[#080A0E]">
                        {cat.label}
                      </h3>
                      <span className="font-mono-tabular text-xs text-[#858F9C]">
                        {items.length} Modules
                      </span>
                    </div>

                    <div
                      className={`mt-4 grid gap-2.5 ${
                        cat.id === 'core-domains'
                          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                          : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4'
                      }`}
                    >
                      {items.map((tech) => {
                        const selected = activeTech.id === tech.id;
                        return (
                          <button
                            key={tech.id}
                            type="button"
                            onClick={() => setSelectedId(tech.id)}
                            aria-pressed={selected}
                            className={`flex min-h-[44px] items-center justify-between rounded-md border px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#387BFF] ${
                              selected
                                ? 'border-[#387BFF] bg-[#080A0E] text-[#F4F6F8]'
                                : 'border-[#101318]/12 bg-[#F4F6F8]/60 text-[#080A0E] hover:border-[#387BFF]/60 hover:bg-white'
                            }`}
                          >
                            <span className="truncate">{tech.name}</span>
                            <span
                              aria-hidden="true"
                              className={`ml-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                                selected ? 'bg-[#69DFFF]' : 'bg-[#858F9C]/50'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right-hand Architecture Inspector Panel */}
          <aside
            aria-live="polite"
            className="lg:sticky lg:top-24 rounded-lg border border-[#101318]/14 bg-[#080A0E] p-6 text-[#F4F6F8] sm:p-8 lg:col-span-4"
          >
            <div className="flex items-center justify-between border-b border-[#B8C1CC]/12 pb-4 font-mono-tabular text-xs">
              <span className="text-[#69DFFF]">Module Inspector</span>
              <span className="text-[#858F9C]">
                {CAPABILITY_CATEGORIES.find((c) => c.id === activeTech.category)?.label}
              </span>
            </div>

            <h3 className="mt-6 font-heading text-2xl font-bold text-[#F4F6F8]">
              {activeTech.name}
            </h3>
            <p className="mt-1 font-mono-tabular text-xs text-[#D9A65B]">{activeTech.role}</p>

            <p className="mt-5 text-sm leading-relaxed text-[#B8C1CC]">
              {activeTech.description}
            </p>

            <div className="mt-8 border-t border-[#B8C1CC]/12 pt-5">
              <div className="font-mono-tabular text-xs text-[#858F9C]">Applied Context</div>
              <ul className="mt-3 space-y-2 text-sm text-[#F4F6F8]">
                {activeTech.appliedIn.map((project) => (
                  <li key={project} className="flex items-center justify-between border-b border-[#B8C1CC]/8 pb-2 last:border-b-0 last:pb-0">
                    <span>{project}</span>
                    <span className="font-mono-tabular text-xs text-[#387BFF]">Active</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
