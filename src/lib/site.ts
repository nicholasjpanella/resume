import { PROFILE } from '@/lib/resume/data';

export { SITE_URL } from '@/lib/site-url';

export const SITE_NAME = PROFILE.name;

export const SITE_DESCRIPTION = `Full-stack engineer on CoinFlip's platform team. ${PROFILE.tagline}`;

export const SITE_TITLE = `${PROFILE.name} | ${PROFILE.title}`;

export function profileUrl(path: string) {
  return `https://${path}`;
}
