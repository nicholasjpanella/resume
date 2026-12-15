import Image from 'next/image';
import { Mail, MapPin, Sparkles } from 'lucide-react';
import {
  Button,
  Heading,
  Subtitle,
  Text,
  sectionSpacingClasses,
} from '@/design-system';
import { PROFILE, SITE_COPY } from '@/lib/resume/data';
import { trackEvent } from '@/lib/analytics';
import profilePhoto from '../../../public/profile.jpg';

export function HeroSection() {
  return (
    <header className={sectionSpacingClasses()}>
      <div className="flex items-center gap-5">
        <Image
          src={profilePhoto}
          alt={`Photo of ${PROFILE.name}`}
          placeholder="blur"
          loading="eager"
          sizes="96px"
          className="size-20 shrink-0 rounded-full object-cover ring-2 ring-cyan-400/40 sm:size-24"
        />
        <div>
          <Heading level="h1">{PROFILE.name}</Heading>
          <Subtitle>{PROFILE.title}</Subtitle>
        </div>
      </div>
      <Text variant="body" className="mt-5 max-w-2xl text-lg">
        {PROFILE.tagline} {PROFILE.summary}
      </Text>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Button href="#assistant">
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
      </div>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <MapPin size={14} aria-hidden="true" /> {PROFILE.location}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Mail size={14} aria-hidden="true" /> {PROFILE.email}
        </span>
      </div>
    </header>
  );
}
