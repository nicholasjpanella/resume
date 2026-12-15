'use client';

import { MotionConfig } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
  AmbientBackground,
  footerClasses,
  pageContainerClasses,
  pageShellClasses,
} from '@/design-system';
import { AssistantDialog, AssistantSection, useAssistant } from './assistant-section';
import { ContactSection } from './contact-section';
import { EducationSection } from './education-section';
import { ExperienceSection } from './experience-section';
import { HeroSection } from './hero-section';
import { MetricsSection } from './metrics-section';
import { NavSection } from './nav-section';
import { ProjectsSection } from './projects-section';
import { SkillsSection } from './skills-section';
import { SITE_COPY } from '@/lib/resume/data';

export function HomePage() {
  const { chat, ask } = useAssistant();
  const heroInputRef = useRef<HTMLInputElement>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setDialogOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className={pageShellClasses()}>
        <AmbientBackground />
        <div className={pageContainerClasses()}>
          <NavSection onAskAI={() => setDialogOpen(true)} />
          <HeroSection
            chat={<AssistantSection chat={chat} inputRef={heroInputRef} />}
            onAskAI={() => heroInputRef.current?.focus()}
          />
          <MetricsSection />
          <ProjectsSection
            onAskAI={(prompt) => {
              setDialogOpen(true);
              ask(prompt);
            }}
          />
          <ExperienceSection />
          <EducationSection />
          <SkillsSection />
          <ContactSection />
          <footer className={footerClasses()}>
            {SITE_COPY.footer}
          </footer>
        </div>
      </div>
      <AssistantDialog chat={chat} open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </MotionConfig>
  );
}
