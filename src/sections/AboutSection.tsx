import { useState } from 'react';
import { motion } from 'motion/react';

type DiagramLayer = 'decomposition' | 'modeling' | 'iteration';

const LAYER_DETAILS: Record<
  DiagramLayer,
  { label: string; title: string; summary: string; metricLabel: string; metricValue: string }
> = {
  decomposition: {
    label: '01. Decomposition',
    title: 'First-Principles Problem Framing',
    summary:
      'Breaking complex engineering challenges—from sub-zero thermal retention to relational schemas—into clear mathematical and logical boundaries.',
    metricLabel: 'Focus',
    metricValue: 'Algorithms · Data Structures · Schemas',
  },
  modeling: {
    label: '02. System Modeling',
    title: 'Computational & Architectural Synthesis',
    summary:
      'Translating physical constraints and multi-variable inputs into structured Python simulations, ML evaluation flows, and modular web architectures.',
    metricLabel: 'Domain',
    metricValue: 'AI / ML · Thermal Simulation · Full-Stack',
  },
  iteration: {
    label: '03. Iteration',
    title: 'Experimental Validation & Refinement',
    summary:
      'Testing assumptions through working prototypes, collaborative hackathon sprints, and continuous refinement from code to user interaction.',
    metricLabel: 'Practice',
    metricValue: 'Prototyping · Git Workflows · Testing',
  },
};

export function AboutSection() {
  const [activeLayer, setActiveLayer] = useState<DiagramLayer>('modeling');
  const current = LAYER_DETAILS[activeLayer];

  return (
    <section
      id="about"
      className="relative bg-[#F4F6F8] bg-architectural-grid-light py-24 text-[#080A0E] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Prose Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="font-mono-tabular text-xs font-medium tracking-[0.14em] text-[#387BFF]">
                Engineering Mindset
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold leading-[1.12] tracking-tight text-[#080A0E] sm:text-5xl">
                Think Beyond the Implementation.
              </h2>

              <div className="mt-8 space-y-5 text-base leading-[1.7] text-[#1C222B]">
                <p>
                  I&apos;m Jeevan J Gowda, currently pursuing my B.Tech at REVA University.
                </p>
                <p>
                  I am interested in building intelligent applications, understanding complex
                  systems, and using technology to solve practical problems.
                </p>
                <p>
                  My technical interests include artificial intelligence, machine learning, software
                  engineering, data structures, and full-stack development.
                </p>
                <p>
                  I enjoy learning through experimentation, collaborative engineering, and building
                  real projects.
                </p>
              </div>
            </div>

            {/* Clean Architectural Metadata Footer */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#101318]/12 pt-6 sm:grid-cols-3">
              <div>
                <div className="font-mono-tabular text-xs text-[#858F9C]">Institution</div>
                <div className="mt-1 text-sm font-semibold text-[#080A0E]">REVA University</div>
              </div>
              <div>
                <div className="font-mono-tabular text-xs text-[#858F9C]">Discipline</div>
                <div className="mt-1 text-sm font-semibold text-[#080A0E]">B.Tech AI &amp; ML</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="font-mono-tabular text-xs text-[#858F9C]">Approach</div>
                <div className="mt-1 text-sm font-semibold text-[#080A0E]">Systems-First</div>
              </div>
            </div>
          </motion.div>

          {/* Interactive Technical Geometry Diagram Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-lg border border-[#101318]/12 bg-white p-6 sm:p-8 lg:col-span-6"
          >
            {/* Diagram Header & Interactive Layer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#101318]/10 pb-4">
              <span className="font-mono-tabular text-xs font-medium text-[#858F9C]">
                Architectural Reasoning Model
              </span>
              <div
                role="tablist"
                aria-label="Engineering reasoning layers"
                className="flex w-full flex-wrap items-center gap-1 rounded-md bg-[#F4F6F8] p-1 sm:w-auto"
              >
                {(Object.keys(LAYER_DETAILS) as DiagramLayer[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={activeLayer === key}
                    onClick={() => setActiveLayer(key)}
                    className={`min-h-[44px] sm:min-h-[36px] flex-1 sm:flex-initial rounded px-3 py-1.5 font-mono-tabular text-xs font-medium whitespace-nowrap transition-colors ${
                      activeLayer === key
                        ? 'bg-[#080A0E] text-[#F4F6F8]'
                        : 'text-[#1C222B] hover:text-[#387BFF]'
                    }`}
                  >
                    {LAYER_DETAILS[key].label}
                  </button>
                ))}
              </div>
            </div>

            {/* Precision Architectural SVG Structure */}
            <div className="my-6 flex items-center justify-center">
              <svg
                viewBox="0 0 480 310"
                className="w-full max-w-md"
                aria-label="Computational architecture diagram"
              >
                {/* Coordinate grid */}
                <line x1="20" y1="155" x2="460" y2="155" stroke="#101318" strokeOpacity="0.08" strokeDasharray="4 4" />
                <line x1="240" y1="15" x2="240" y2="295" stroke="#101318" strokeOpacity="0.08" strokeDasharray="4 4" />

                {/* Outer structural bounding ring */}
                <circle
                  cx="240"
                  cy="155"
                  r="118"
                  fill="none"
                  stroke="#101318"
                  strokeOpacity={activeLayer === 'iteration' ? 0.45 : 0.14}
                  strokeWidth={activeLayer === 'iteration' ? 1.75 : 1}
                />

                {/* Isometric Computational Prism (Decomposition Layer) */}
                <polygon
                  points="240,48 345,108 345,202 240,262 135,202 135,108"
                  fill={activeLayer === 'decomposition' ? '#387BFF' : 'none'}
                  fillOpacity={activeLayer === 'decomposition' ? 0.08 : 0}
                  stroke={activeLayer === 'decomposition' ? '#387BFF' : '#101318'}
                  strokeOpacity={activeLayer === 'decomposition' ? 1 : 0.25}
                  strokeWidth={activeLayer === 'decomposition' ? 2 : 1}
                />

                {/* Inner System Matrix (Modeling Layer) */}
                <polygon
                  points="240,84 314,155 240,226 166,155"
                  fill={activeLayer === 'modeling' ? '#387BFF' : 'none'}
                  fillOpacity={activeLayer === 'modeling' ? 0.1 : 0}
                  stroke={activeLayer === 'modeling' ? '#387BFF' : '#101318'}
                  strokeOpacity={activeLayer === 'modeling' ? 1 : 0.3}
                  strokeWidth={activeLayer === 'modeling' ? 2 : 1}
                />

                {/* Iterative Feedback Vector Arcs (Iteration Layer) */}
                <path
                  d="M 140 85 A 122 122 0 0 1 340 85"
                  fill="none"
                  stroke={activeLayer === 'iteration' ? '#D9A65B' : '#858F9C'}
                  strokeWidth={activeLayer === 'iteration' ? 2.2 : 1}
                  strokeOpacity={activeLayer === 'iteration' ? 1 : 0.35}
                />
                <path
                  d="M 340 225 A 122 122 0 0 1 140 225"
                  fill="none"
                  stroke={activeLayer === 'iteration' ? '#387BFF' : '#858F9C'}
                  strokeWidth={activeLayer === 'iteration' ? 2.2 : 1}
                  strokeOpacity={activeLayer === 'iteration' ? 1 : 0.35}
                />

                {/* Core cross-axis vectors */}
                <line x1="135" y1="108" x2="345" y2="202" stroke="#101318" strokeOpacity="0.16" />
                <line x1="345" y1="108" x2="135" y2="202" stroke="#101318" strokeOpacity="0.16" />

                {/* Key Structural Nodes */}
                <circle cx="240" cy="48" r="4" fill={activeLayer === 'decomposition' ? '#387BFF' : '#101318'} />
                <circle cx="345" cy="108" r="4" fill={activeLayer === 'decomposition' ? '#387BFF' : '#101318'} />
                <circle cx="345" cy="202" r="4" fill={activeLayer === 'decomposition' ? '#387BFF' : '#101318'} />
                <circle cx="240" cy="262" r="4" fill={activeLayer === 'decomposition' ? '#387BFF' : '#101318'} />
                <circle cx="135" cy="202" r="4" fill={activeLayer === 'decomposition' ? '#387BFF' : '#101318'} />
                <circle cx="135" cy="108" r="4" fill={activeLayer === 'decomposition' ? '#387BFF' : '#101318'} />

                {/* Center Kernel Node */}
                <circle cx="240" cy="155" r="7" fill="#080A0E" stroke="#387BFF" strokeWidth="2" />

                {/* Technical Annotations */}
                <text x="252" y="44" className="fill-[#858F9C] font-mono text-[10px]">
                  INPUT CONSTRAINTS
                </text>
                <text x="356" y="112" className="fill-[#858F9C] font-mono text-[10px]">
                  MODEL
                </text>
                <text x="356" y="206" className="fill-[#858F9C] font-mono text-[10px]">
                  VERIFY
                </text>
                <text x="252" y="274" className="fill-[#858F9C] font-mono text-[10px]">
                  SYSTEM OUTPUT
                </text>
              </svg>
            </div>

            {/* Active Layer Readout */}
            <div className="border-t border-[#101318]/10 pt-5">
              <h3 className="font-heading text-lg font-semibold text-[#080A0E]">
                {current.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#1C222B]">{current.summary}</p>
              <div className="mt-4 flex items-center justify-between font-mono-tabular text-xs">
                <span className="text-[#858F9C]">{current.metricLabel}</span>
                <span className="font-medium text-[#387BFF]">{current.metricValue}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
