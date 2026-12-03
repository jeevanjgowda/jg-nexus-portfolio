import { useState } from 'react';
import { Download, Eye, Printer, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  CAPABILITIES,
  EDUCATION_DATA,
  HACKATHON_EXPERIENCE,
  MAJOR_PROJECTS,
  RESUME_DATA,
} from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumePdf';

export function ResumeSection() {
  const [modalOpen, setModalOpen] = useState(false);

  const programming = CAPABILITIES.filter((c) => c.category === 'programming')
    .map((c) => c.name)
    .join(', ');
  const frameworks = CAPABILITIES.filter((c) => c.category === 'frameworks')
    .map((c) => c.name)
    .join(', ');
  const dataTools = CAPABILITIES.filter((c) => c.category === 'data-tools')
    .map((c) => c.name)
    .join(', ');
  const coreDomains = CAPABILITIES.filter((c) => c.category === 'core-domains')
    .map((c) => c.name)
    .join(', ');

  return (
    <section
      id="resume"
      className="relative bg-[#F4F6F8] bg-architectural-grid-light py-24 text-[#080A0E] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Actions */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#101318]/12 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-medium tracking-[0.14em] text-[#387BFF]">
              Curriculum Vitae
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#080A0E] sm:text-5xl">
              Structured Engineering Resume
            </h2>
            <p className="mt-3 text-sm text-[#1C222B]">
              Single-page ATS-friendly A4 format with selectable vector text, synchronized directly
              from structured portfolio records.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#101318]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#080A0E] whitespace-nowrap transition-colors hover:border-[#387BFF] hover:text-[#387BFF]"
            >
              <Eye className="h-4 w-4" />
              <span>View Resume</span>
            </button>

            <button
              type="button"
              onClick={downloadResumePdf}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#080A0E] px-5 py-2.5 text-sm font-semibold text-[#F4F6F8] whitespace-nowrap transition-colors hover:bg-[#387BFF]"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Embedded A4 Document Sheet */}
        <div className="mt-12 flex justify-center">
          <div
            id="resume-a4-sheet"
            className="w-full max-w-[820px] rounded-lg border border-[#101318]/14 bg-white p-6 text-[#080A0E] shadow-sm sm:p-12"
          >
            {/* A4 Header */}
            <header className="border-b border-[#101318]/15 pb-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
                <h3 className="font-heading text-2xl font-bold tracking-tight text-[#080A0E]">
                  {SITE_CONFIG.fullName}
                </h3>
                <span className="font-mono-tabular text-xs text-[#858F9C]">
                  {SITE_CONFIG.location}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#1C222B]">
                B.Tech — Artificial Intelligence &amp; Machine Learning · Software Development
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tabular text-xs text-[#387BFF]">
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all sm:break-normal hover:underline"
                >
                  github.com/jeevanjgowda
                </a>
                <span aria-hidden="true" className="text-[#858F9C]">
                  ·
                </span>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all sm:break-normal hover:underline"
                >
                  linkedin.com/in/jeevan-j-gowda-267360383
                </a>
                {SITE_CONFIG.contactEmail && (
                  <>
                    <span aria-hidden="true" className="text-[#858F9C]">
                      ·
                    </span>
                    <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="hover:underline">
                      {SITE_CONFIG.contactEmail}
                    </a>
                  </>
                )}
              </div>
            </header>

            {/* Professional Summary */}
            <div className="mt-5">
              <h4 className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#387BFF]">
                Professional Summary
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#1C222B]">{RESUME_DATA.summary}</p>
            </div>

            {/* Education */}
            <div className="mt-6">
              <h4 className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#387BFF]">
                Education
              </h4>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                <div className="text-sm font-bold text-[#080A0E]">
                  {EDUCATION_DATA.institution} — {EDUCATION_DATA.degree} in{' '}
                  {EDUCATION_DATA.specialization}
                </div>
                <div className="font-mono-tabular text-xs text-[#858F9C]">
                  {EDUCATION_DATA.period}
                </div>
              </div>
              <div className="mt-1 font-mono-tabular text-xs text-[#1C222B]">
                {EDUCATION_DATA.location} · Registration No: {EDUCATION_DATA.registrationNumber}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#1C222B]">
                <span className="font-semibold">Relevant Coursework:</span>{' '}
                {EDUCATION_DATA.coursework.join(', ')}
              </p>
            </div>

            {/* Hackathon Participation */}
            <div className="mt-6">
              <h4 className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#387BFF]">
                Hackathon Participation
              </h4>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                <div className="text-sm font-bold text-[#080A0E]">
                  {HACKATHON_EXPERIENCE.event} — Team {HACKATHON_EXPERIENCE.team}
                </div>
                <div className="font-mono-tabular text-xs text-[#858F9C]">
                  {HACKATHON_EXPERIENCE.problemStatementId}
                </div>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#1C222B]">
                <span className="font-semibold">{HACKATHON_EXPERIENCE.projectTitle}:</span>{' '}
                {HACKATHON_EXPERIENCE.summary}
              </p>
            </div>

            {/* Technical Skills */}
            <div className="mt-6">
              <h4 className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#387BFF]">
                Technical Skills
              </h4>
              <dl className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#1C222B]">
                <div>
                  <dt className="inline font-semibold text-[#080A0E]">Programming: </dt>
                  <dd className="inline">{programming}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#080A0E]">Frameworks: </dt>
                  <dd className="inline">{frameworks}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#080A0E]">Data &amp; Tools: </dt>
                  <dd className="inline">{dataTools}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#080A0E]">Core Domains: </dt>
                  <dd className="inline">{coreDomains}</dd>
                </div>
              </dl>
            </div>

            {/* Projects */}
            <div className="mt-6">
              <h4 className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#387BFF]">
                Engineering Projects
              </h4>
              <div className="mt-2 space-y-3">
                {MAJOR_PROJECTS.map((p) => (
                  <div key={p.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-[#080A0E]">
                        {p.title}{' '}
                        <span className="font-normal text-[#858F9C]">
                          ({p.technologies.join(' · ')})
                        </span>
                      </span>
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-tabular text-[11px] text-[#387BFF] hover:underline"
                      >
                        GitHub
                      </a>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#1C222B]">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-6 border-t border-[#101318]/10 pt-4">
              <h4 className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#387BFF]">
                Certifications
              </h4>
              {RESUME_DATA.certifications.length > 0 ? (
                <ul className="mt-2 space-y-1 text-xs text-[#1C222B]">
                  {RESUME_DATA.certifications.map((cert) => (
                    <li key={cert.title}>
                      {cert.title} — {cert.issuer} ({cert.year})
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1.5 text-xs text-[#858F9C]">{RESUME_DATA.certificationsNote}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen A4 Reader Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume A4 preview modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080A0E]/85 p-4 sm:p-6"
        >
          <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[#B8C1CC]/20 bg-white text-[#080A0E]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#101318]/12 bg-[#F4F6F8] px-4 py-3 sm:px-5 sm:py-3.5">
              <span className="font-mono-tabular text-xs font-semibold text-[#080A0E]">
                <span className="sm:hidden">Resume Preview</span>
                <span className="hidden sm:inline">
                  A4 Resume Preview · {SITE_CONFIG.fullName}
                </span>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded border border-[#101318]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#080A0E] hover:border-[#387BFF]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={downloadResumePdf}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[#387BFF] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#2968E6]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close resume preview"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded border border-[#101318]/15 text-[#080A0E] hover:bg-[#101318]/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto p-6 sm:p-10">
              <h3 className="font-heading text-2xl font-bold">{SITE_CONFIG.fullName}</h3>
              <p className="mt-1 text-sm text-[#1C222B]">
                {EDUCATION_DATA.degree} in {EDUCATION_DATA.specialization} ·{' '}
                {EDUCATION_DATA.institution} ({EDUCATION_DATA.period})
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#1C222B]">{RESUME_DATA.summary}</p>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono-tabular text-xs font-semibold uppercase text-[#387BFF]">
                    Education &amp; Hackathon
                  </h4>
                  <p className="mt-2 text-xs font-semibold">
                    {EDUCATION_DATA.institution} · {EDUCATION_DATA.registrationNumber}
                  </p>
                  <p className="mt-1 text-xs text-[#1C222B]">
                    {EDUCATION_DATA.coursework.join(', ')}
                  </p>
                  <p className="mt-3 text-xs font-semibold">
                    {HACKATHON_EXPERIENCE.event} ({HACKATHON_EXPERIENCE.problemStatementId})
                  </p>
                  <p className="mt-1 text-xs text-[#1C222B]">
                    Team {HACKATHON_EXPERIENCE.team} — {HACKATHON_EXPERIENCE.projectTitle}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono-tabular text-xs font-semibold uppercase text-[#387BFF]">
                    Technical Stack
                  </h4>
                  <p className="mt-2 text-xs text-[#1C222B]">
                    <strong>Languages:</strong> {programming}
                  </p>
                  <p className="mt-1.5 text-xs text-[#1C222B]">
                    <strong>Frameworks:</strong> {frameworks}
                  </p>
                  <p className="mt-1.5 text-xs text-[#1C222B]">
                    <strong>Data &amp; Tools:</strong> {dataTools}
                  </p>
                </div>
              </div>
              <div className="mt-6 border-t border-[#101318]/10 pt-4">
                <h4 className="font-mono-tabular text-xs font-semibold uppercase text-[#387BFF]">
                  Projects
                </h4>
                <ul className="mt-2 space-y-2 text-xs text-[#1C222B]">
                  {MAJOR_PROJECTS.map((proj) => (
                    <li key={proj.id}>
                      <strong>{proj.title}</strong> ({proj.technologies.join(' · ')}):{' '}
                      {proj.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
