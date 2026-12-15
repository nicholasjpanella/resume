import type { LucideIcon } from 'lucide-react';
import { Heading } from '../primitives/Heading';
import { sectionIconClasses } from '../utils/variants';
import { cn } from '../utils/cn';

interface SectionHeaderProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({ icon: Icon, title, description, className }: SectionHeaderProps) {
  return (
    <div className={cn('mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="flex items-center gap-3.5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          <Icon className={sectionIconClasses} size={19} aria-hidden="true" />
        </span>
        <Heading level="h2">{title}</Heading>
      </div>
      {description && <p className="max-w-md text-[15px] text-slate-400 sm:text-right">{description}</p>}
    </div>
  );
}
