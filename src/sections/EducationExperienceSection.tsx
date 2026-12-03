import { motion } from 'motion/react';
import { EDUCATION_DATA, HACKATHON_EXPERIENCE } from '../data/portfolioData';

export function EducationExperienceSection() {
  return (
    <section
      id="education"
      className="relative border-t border-[#B8C1CC]/10 bg-[#101318] py-24 text-[#F4F6F8] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="font-mono-tabular text-xs font-medium tracking-[0.14em] text-[#69DFFF]">
            Academic Foundation &amp; Applied Experience
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#F4F6F8] sm:text-4xl">
            Education &amp; Hackathon Engineering
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Education Block */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-lg border border-[#B8C1CC]/14 bg-[#080A0E] p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B8C1CC]/10 pb-4 font-mono-tabular text-xs text-[#858F9C]">
                <span>Education</span>
                <span>{EDUCATION_DATA.period}</span>
              </div>

              <h3 className="mt-6 font-heading text-2xl font-bold text-[#F4F6F8]">
                {EDUCATION_DATA.institution}
              </h3>
              <p className="mt-1 text-sm text-[#B8C1CC]">{EDUCATION_DATA.location}</p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#B8C1CC]/10 py-5 sm:grid-cols-2">
                <div>
                  <div className="font-mono-tabular text-xs text-[#858F9C]">Degree</div>
                  <div className="mt-1 text-sm font-medium text-[#F4F6F8]">
                    {EDUCATION_DATA.degree}
                  </div>
                </div>
                <div>
                  <div className="font-mono-tabular text-xs text-[#858F9C]">Specialization</div>
                  <div className="mt-1 text-sm font-medium text-[#69DFFF]">
                    {EDUCATION_DATA.specialization}
                  </div>
                </div>
                <div>
                  <div className="font-mono-tabular text-xs text-[#858F9C]">
                    Registration Number
                  </div>
                  <div className="mt-1 font-mono-tabular text-sm font-medium text-[#F4F6F8]">
                    {EDUCATION_DATA.registrationNumber}
                  </div>
                </div>
                <div>
                  <div className="font-mono-tabular text-xs text-[#858F9C]">Duration</div>
                  <div className="mt-1 font-mono-tabular text-sm font-medium text-[#F4F6F8]">
                    {EDUCATION_DATA.period}
                  </div>
                </div>
              </div>

              {/* Coursework Index */}
              <div className="mt-6">
                <div className="font-mono-tabular text-xs text-[#858F9C]">Relevant Coursework</div>
                <ol className="mt-4 divide-y divide-[#B8C1CC]/10">
                  {EDUCATION_DATA.coursework.map((course, idx) => (
                    <li
                      key={course}
                      className="flex items-center justify-between py-2.5 text-sm text-[#B8C1CC]"
                    >
                      <span>{course}</span>
                      <span className="font-mono-tabular text-xs text-[#858F9C]">
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.article>

          {/* Engineering Experience — SIH 2026 ThermoForge */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-lg border border-[#B8C1CC]/14 bg-[#080A0E] p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B8C1CC]/10 pb-4 font-mono-tabular text-xs">
                <span className="text-[#D9A65B]">Engineering Experience</span>
                <span className="text-[#858F9C]">
                  Team {HACKATHON_EXPERIENCE.team} · {HACKATHON_EXPERIENCE.problemStatementId}
                </span>
              </div>

              <h3 className="mt-6 font-heading text-2xl font-bold text-[#F4F6F8]">
                {HACKATHON_EXPERIENCE.event}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#69DFFF]">
                {HACKATHON_EXPERIENCE.projectTitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#B8C1CC]">
                {HACKATHON_EXPERIENCE.summary}
              </p>

              {/* Technical Thermal Shelter Cross-Section Blueprint SVG */}
              <div className="mt-6 rounded-md border border-[#B8C1CC]/12 bg-[#101318] p-4">
                <div className="mb-2 flex items-center justify-between font-mono-tabular text-[11px] text-[#858F9C]">
                  <span>Passive Thermal Envelope Schematic</span>
                  <span className="text-[#D9A65B]">{HACKATHON_EXPERIENCE.problemStatementId}</span>
                </div>
                <svg
                  viewBox="0 0 460 190"
                  className="w-full"
                  aria-label="Passive thermal shelter cross-section blueprint"
                >
                  <defs>
                    <linearGradient id="thermal-interior" x1="0%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#D9A65B" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#387BFF" stopOpacity="0.08" />
                    </linearGradient>
                  </defs>

                  {/* Ambient sub-zero boundary line */}
                  <line x1="20" y1="158" x2="440" y2="158" stroke="#858F9C" strokeOpacity="0.4" />
                  <text x="24" y="174" className="fill-[#858F9C] font-mono text-[10px]">
                    EXTREME COLD BOUNDARY LAYER
                  </text>

                  {/* Outer aerodynamic shelter shell */}
                  <path
                    d="M 85 158 L 135 58 L 230 34 L 325 58 L 375 158 Z"
                    fill="none"
                    stroke="#69DFFF"
                    strokeWidth="1.75"
                  />
                  {/* Inner insulated core */}
                  <path
                    d="M 110 158 L 150 74 L 230 54 L 310 74 L 350 158 Z"
                    fill="url(#thermal-interior)"
                    stroke="#D9A65B"
                    strokeWidth="1.25"
                    strokeDasharray="4 3"
                  />

                  {/* Heat transfer vectors */}
                  <line x1="230" y1="145" x2="230" y2="75" stroke="#D9A65B" strokeWidth="1.5" />
                  <polygon points="230,68 226,77 234,77" fill="#D9A65B" />

                  <line x1="175" y1="140" x2="150" y2="108" stroke="#387BFF" strokeWidth="1.2" strokeDasharray="3 3" />
                  <line x1="285" y1="140" x2="310" y2="108" stroke="#387BFF" strokeWidth="1.2" strokeDasharray="3 3" />

                  {/* Annotations */}
                  <text x="24" y="42" className="fill-[#69DFFF] font-mono text-[10px]">
                    INSULATED SHELL GEOMETRY
                  </text>
                  <line x1="155" y1="45" x2="188" y2="45" stroke="#69DFFF" strokeOpacity="0.5" />

                  <text x="330" y="42" className="fill-[#D9A65B] font-mono text-[10px]">
                    THERMAL MASS
                  </text>
                  <line x1="300" y1="62" x2="326" y2="42" stroke="#D9A65B" strokeOpacity="0.5" />
                </svg>
              </div>
            </div>

            <div className="mt-6 border-t border-[#B8C1CC]/10 pt-4">
              <div className="font-mono-tabular text-xs text-[#858F9C]">Engineering Scope</div>
              <ul className="mt-3 space-y-2 text-sm text-[#B8C1CC]">
                {HACKATHON_EXPERIENCE.focusAreas.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D9A65B]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
