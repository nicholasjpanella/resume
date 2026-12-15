'use client';

import Image from 'next/image';
import type { ReactNode } from 'react';
import { Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { Button, Heading, Subtitle, Text, sectionSpacingClasses } from '@/design-system';
import { PROFILE, SITE_COPY } from '@/lib/resume/data';
import { trackEvent } from '@/lib/analytics';
import profilePhoto from '../../../public/profile.jpg';

interface HeroSectionProps {
  chat: ReactNode;
  onAskAI: () => void;
}

export function HeroSection({ chat, onAskAI }: HeroSectionProps) {
  return (
    <header
      id="top"
      className={`${sectionSpacingClasses()} grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-14`}
    >
      <div>
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-linear-to-br from-cyan-300 to-violet-500 p-0.5 shadow-[0_0_40px_-8px_rgba(34,211,238,0.6)]">
            <Image
              src={profilePhoto}
              alt={`Photo of ${PROFILE.name}`}
              placeholder="blur"
              loading="eager"
              sizes="72px"
              className="size-16 rounded-full border-2 border-[#030712] object-cover sm:size-[72px]"
            />
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-300">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
              <span className="relative size-2 rounded-full bg-emerald-400" />
            </span>
            Platform team, CoinFlip
          </span>
        </div>

        <Heading level="h1" className="mt-8">
          {PROFILE.name}
        </Heading>
        <Subtitle className="mt-4 text-2xl sm:text-3xl">{PROFILE.title}</Subtitle>
        <Text variant="body" className="mt-6 max-w-xl text-lg sm:text-[19px]">
          {PROFILE.tagline} {PROFILE.summary}
        </Text>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button onClick={onAskAI}>
            <Sparkles size={18} aria-hidden="true" />
            {SITE_COPY.hero.askAi}
          </Button>
          <Button
            variant="ghost"
            href={`mailto:${PROFILE.email}`}
            onClick={() => trackEvent('contact_email_click')}
          >
            <Mail size={18} aria-hidden="true" /> {SITE_COPY.hero.emailMe}
          </Button>
          <Button
            variant="icon"
            href={`https://${PROFILE.github}`}
            aria-label="GitHub profile"
            onClick={() => trackEvent('nav_github_click')}
          >
            <Github size={19} aria-hidden="true" />
          </Button>
          <Button
            variant="icon"
            href={`https://${PROFILE.linkedin}`}
            aria-label="LinkedIn profile"
            onClick={() => trackEvent('nav_linkedin_click')}
          >
            <Linkedin size={19} aria-hidden="true" />
          </Button>
        </div>
        <p className="mt-6 inline-flex items-center gap-1.5 text-sm text-slate-400">
          <MapPin size={14} aria-hidden="true" /> {PROFILE.location}
        </p>
      </div>

      {chat}
    </header>
  );
}
