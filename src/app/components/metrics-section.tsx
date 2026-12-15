'use client';

import { Zap } from 'lucide-react';
import { gridMetricsClasses, MetricCard, SectionHeader, sectionSpacingClasses } from '@/design-system';
import { METRICS, METRICS_SECTION } from '@/lib/resume/data';

const flowStepClasses =
  'rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-center font-mono text-xs text-slate-300';

function OnrampFlow() {
  return (
    <div aria-hidden="true" className="flex flex-col items-center gap-2">
      <div className="grid w-full grid-cols-3 gap-2">
        {['vendor A', 'vendor B', 'vendor C'].map((v) => (
          <div key={v} className={flowStepClasses}>
            {v}
          </div>
        ))}
      </div>
      <div className="h-5 w-px bg-linear-to-b from-white/20 to-cyan-300/70" />
      <div className="w-full rounded-xl border border-cyan-300/40 bg-cyan-400/10 px-3 py-2.5 text-center font-mono text-xs text-cyan-200 shadow-[0_0_24px_-8px_rgba(34,211,238,0.7)]">
        Hookdeck · HMAC verify
      </div>
      <div className="h-5 w-px bg-linear-to-b from-cyan-300/70 to-violet-400/70" />
      <div className="grid w-full grid-cols-2 gap-2">
        <div className={flowStepClasses}>orders</div>
        <div className={flowStepClasses}>balances</div>
      </div>
    </div>
  );
}

function BalanceBar() {
  const parts = [
    { label: 'locked', className: 'w-[22%] bg-violet-400' },
    { label: 'pending', className: 'w-[18%] bg-cyan-300/70' },
    { label: 'available', className: 'flex-1 bg-cyan-400' },
  ];
  return (
    <div aria-hidden="true">
      <div className="flex h-2.5 gap-1 overflow-hidden rounded-full">
        {parts.map((p) => (
          <div key={p.label} className={`rounded-full ${p.className}`} />
        ))}
      </div>
      <div className="mt-3 flex gap-5 font-mono text-xs text-slate-400">
        {parts.map((p) => (
          <span key={p.label} className="inline-flex items-center gap-1.5">
            <span className={`size-2 rounded-full ${p.className.split(' ').pop()}`} />
            {p.label}
          </span>
        ))}
      </div>
    </div>
  );
}

const layout = ['lg:row-span-2', 'lg:col-span-2', '', ''];
const visuals = [<OnrampFlow key="flow" />, <BalanceBar key="bar" />, null, null];

export function MetricsSection() {
  return (
    <section className={sectionSpacingClasses()}>
      <SectionHeader icon={Zap} title={METRICS_SECTION.title} description={METRICS_SECTION.description} />
      <div className={gridMetricsClasses()}>
        {METRICS.map((metric, index) => (
          <MetricCard
            key={metric.title}
            icon={metric.icon}
            title={metric.title}
            description={metric.description}
            index={index}
            className={layout[index]}
          >
            {visuals[index]}
          </MetricCard>
        ))}
      </div>
    </section>
  );
}
