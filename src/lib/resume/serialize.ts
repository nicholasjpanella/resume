import {
  EDUCATION,
  METRICS,
  METRICS_SECTION,
  PROFILE,
  PROJECTS,
  SKILLS,
  TIMELINE,
} from './data';

export function serializeResumeData() {
  return JSON.stringify(
    {
      profile: PROFILE,
      highlights: {
        context: METRICS_SECTION.description,
        items: METRICS.map(({ title, description }) => ({ title, description })),
      },
      projects: PROJECTS,
      timeline: TIMELINE,
      skills: SKILLS.map(({ group, items, note }) => ({ group, items, note })),
      education: EDUCATION,
    },
    null,
    2,
  );
}
