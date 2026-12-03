import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SystemIntro } from './components/SystemIntro';
import { TopNav } from './components/TopNav';
import { ScrollProgressRail } from './components/ScrollProgressRail';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { EducationExperienceSection } from './sections/EducationExperienceSection';
import { CapabilitiesSection } from './sections/CapabilitiesSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SystemsLabSection } from './sections/SystemsLabSection';
import { ResumeSection } from './sections/ResumeSection';
import { ContactSection } from './sections/ContactSection';
import { ClosingSignatureSection } from './sections/ClosingSignatureSection';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introActive, setIntroActive] = useState(true);
  const [replayNonce, setReplayNonce] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const dividers = gsap.utils.toArray<HTMLElement>('.architectural-divider');
      dividers.forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setReplayNonce((n) => n + 1);
    setIntroActive(true);
  };

  return (
    <div className="min-h-screen bg-[#080A0E] text-[#F4F6F8]">
      {introActive && (
        <SystemIntro
          key={replayNonce}
          forcePlay={replayNonce > 0}
          onComplete={() => setIntroActive(false)}
        />
      )}

      <ScrollProgressRail />
      <TopNav />

      <main>
        <HeroSection />
        <div className="architectural-divider h-px w-full bg-[#387BFF]/45" aria-hidden="true" />
        <AboutSection />
        <EducationExperienceSection />
        <div className="architectural-divider h-px w-full bg-[#387BFF]/45" aria-hidden="true" />
        <CapabilitiesSection />
        <ProjectsSection />
        <SystemsLabSection />
        <div className="architectural-divider h-px w-full bg-[#387BFF]/45" aria-hidden="true" />
        <ResumeSection />
        <ContactSection />
      </main>

      <ClosingSignatureSection onReplayIntro={handleReplayIntro} />
    </div>
  );
}
