import { Linkedin, Mail } from 'lucide-react';
import {
  Button,
  Heading,
  Text,
  glowFrameClasses,
  glowFrameInnerClasses,
  sectionSpacingClasses,
} from '@/design-system';
import { PROFILE, SITE_COPY } from '@/lib/resume/data';
import { trackEvent } from '@/lib/analytics';

export function ContactSection() {
  return (
    <section className={sectionSpacingClasses()}>
      <div className={glowFrameClasses}>
        <div className={`${glowFrameInnerClasses} relative px-6 py-14 text-center sm:px-12 sm:py-16`}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.18),transparent_70%)]"
          />
          <Heading level="h2" className="relative mx-auto max-w-2xl">
            {SITE_COPY.sections.contact.headline}
          </Heading>
          <Text variant="muted" className="relative mx-auto mt-4 mb-8 max-w-md text-base">
            {SITE_COPY.sections.contact.body}
          </Text>
          <div className="relative flex flex-wrap justify-center gap-3">
            <Button href={`mailto:${PROFILE.email}`} onClick={() => trackEvent('contact_email_click')}>
              <Mail size={18} aria-hidden="true" /> {PROFILE.email}
            </Button>
            <Button
              variant="ghost"
              href={`https://${PROFILE.linkedin}`}
              onClick={() => trackEvent('contact_linkedin_click')}
            >
              <Linkedin size={18} aria-hidden="true" /> LinkedIn
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
