import { Terminal } from 'lucide-react';
import {
  gridSkillsClasses,
  SectionHeader,
  sectionSpacingClasses,
  SkillGroupCard,
} from '@/design-system';
import { SITE_COPY, SKILLS } from '@/lib/resume/data';

export function SkillsSection() {
  return (
    <section id="stack" className={sectionSpacingClasses()}>
      <SectionHeader icon={Terminal} title={SITE_COPY.sections.skills} />
      <div className={gridSkillsClasses()}>
        {SKILLS.map((skill, index) => (
          <SkillGroupCard
            key={skill.group}
            icon={skill.icon}
            group={skill.group}
            items={skill.items}
            note={skill.note}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
