import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'hero', index: '01', label: 'Signature' },
  { id: 'about', index: '02', label: 'Mindset' },
  { id: 'education', index: '03', label: 'Education' },
  { id: 'capabilities', index: '04', label: 'Capabilities' },
  { id: 'projects', index: '05', label: 'Projects' },
  { id: 'systems-lab', index: '06', label: 'Systems Lab' },
  { id: 'resume', index: '07', label: 'Resume' },
  { id: 'contact', index: '08', label: 'Contact' },
];

export function ScrollProgressRail() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      setProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));

      const anchorY = window.scrollY + window.innerHeight * 0.38;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= anchorY) {
          setActiveId(SECTIONS[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top 2px GPU-composited scroll progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#387BFF] via-[#69DFFF] to-[#D9A65B] transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Right-edge architectural chapter index on wide desktop screens */}
      <aside
        aria-label="Page section index"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
      >
        {SECTIONS.map((sec) => {
          const active = activeId === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-current={active ? 'location' : undefined}
              className="group flex items-center gap-2.5 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#387BFF]"
            >
              <span
                className={`font-mono-tabular text-[10px] tracking-wider transition-all duration-150 ${
                  active
                    ? 'opacity-100 text-[#69DFFF]'
                    : 'opacity-0 translate-x-1 text-[#858F9C] group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {sec.index} · {sec.label}
              </span>
              <span
                aria-hidden="true"
                className={`block h-px transition-all duration-200 ${
                  active
                    ? 'w-6 bg-[#387BFF]'
                    : 'w-2.5 bg-[#858F9C]/45 group-hover:w-4 group-hover:bg-[#B8C1CC]'
                }`}
              />
            </a>
          );
        })}
      </aside>
    </>
  );
}
