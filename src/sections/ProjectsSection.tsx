import { useMemo, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { motion } from 'motion/react';
import {
  COMPACT_PROJECTS,
  MAJOR_PROJECTS,
  type MajorProject,
} from '../data/portfolioData';
import { ProjectVisualizer } from '../components/ProjectVisualizers';

type ProjectFilter = 'All' | MajorProject['category'];

const FILTER_OPTIONS: ProjectFilter[] = [
  'All',
  'AI & Simulation',
  'Full-Stack Development',
  'Systems & Data',
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('All');

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return MAJOR_PROJECTS;
    return MAJOR_PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section
      id="projects"
      className="relative border-t border-[#B8C1CC]/10 bg-[#080A0E] py-24 text-[#F4F6F8] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#B8C1CC]/12 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-medium tracking-[0.14em] text-[#69DFFF]">
              Project Exhibition
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#F4F6F8] sm:text-5xl">
              Engineered Through Experimentation.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by engineering category"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#B8C1CC]/12 bg-[#101318] p-1.5"
          >
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                role="tab"
                aria-selected={filter === opt}
                onClick={() => setFilter(opt)}
                className={`min-h-[44px] sm:min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  filter === opt
                    ? 'bg-[#387BFF] text-[#F4F6F8]'
                    : 'text-[#B8C1CC] hover:text-[#F4F6F8]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Major Project Exhibitions */}
        <div className="mt-14 space-y-16">
          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 items-center gap-10 border-b border-[#B8C1CC]/10 pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
              >
                {/* Editorial Specification Side */}
                <div
                  className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="flex flex-wrap items-center gap-2 font-mono-tabular text-xs text-[#858F9C]">
                    <span className="text-[#69DFFF]">Project {project.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    {project.featuredBadge && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#D9A65B]">{project.featuredBadge}</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-4 font-heading text-2xl font-bold tracking-tight text-[#F4F6F8] sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 font-mono-tabular text-xs text-[#B8C1CC]">
                    {project.technologies.join(' · ')}
                  </p>

                  <p className="mt-5 text-base leading-relaxed text-[#B8C1CC]">
                    {project.description}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-[#B8C1CC]/10 pt-5 text-sm text-[#B8C1CC]">
                    {project.architectureNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#387BFF]"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#B8C1CC]/25 bg-[#101318] px-5 py-2.5 text-sm font-semibold text-[#F4F6F8] whitespace-nowrap transition-colors hover:border-[#387BFF] hover:bg-[#1C222B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#387BFF]"
                    >
                      <Github className="h-4 w-4 text-[#B8C1CC]" />
                      <span>View Source Code</span>
                      <ArrowUpRight className="h-4 w-4 text-[#69DFFF]" />
                    </a>
                  </div>
                </div>

                {/* Custom Technical Visualization Side */}
                <div
                  className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <ProjectVisualizer type={project.visualType} />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Compact Engineering Gallery — Additional Repositories */}
        <div className="mt-24 border-t border-[#B8C1CC]/14 pt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono-tabular text-xs text-[#858F9C]">
                Additional Engineering Repositories
              </p>
              <h3 className="mt-2 font-heading text-2xl font-bold text-[#F4F6F8]">
                Compact Systems Gallery
              </h3>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMPACT_PROJECTS.map((repo) => (
              <article
                key={repo.id}
                className="flex flex-col justify-between rounded-lg border border-[#B8C1CC]/12 bg-[#101318] p-6 transition-colors hover:border-[#387BFF]/50"
              >
                <div>
                  <div className="font-mono-tabular text-xs text-[#858F9C]">
                    {repo.category} · {repo.technologies.join(' / ')}
                  </div>
                  <h4 className="mt-3 font-heading text-lg font-bold text-[#F4F6F8]">
                    {repo.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8C1CC]">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#B8C1CC]/10 pt-4">
                  <a
                    href={repo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-2 text-xs font-semibold text-[#69DFFF] transition-colors hover:text-[#F4F6F8]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Open Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
