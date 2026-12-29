import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_ITEMS } from './data/profile';
import { Header } from './components/Header';
import { HeroGrid } from './components/HeroGrid';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationExperienceSection } from './components/EducationExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.45],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian text-cream">
        {/* Subtle tactile editorial film grain overlay */}
        <div
          className="editorial-grain pointer-events-none fixed inset-0 z-[60] opacity-[0.03]"
          aria-hidden="true"
        />

        {/* Accessible skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:border focus:border-ember-bright focus:bg-burgundy-950 focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-cream"
        >
          Skip to main content
        </a>

        <Header activeSection={activeSection} />

        <main id="main-content">
          <HeroGrid />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationExperienceSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
