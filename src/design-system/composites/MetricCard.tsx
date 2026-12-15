'use client';

import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { GlassCard } from '../primitives/GlassCard';
import { Text } from '../primitives/Text';
import { revealTransition } from '../utils/variants';

interface MetricCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
  className?: string;
  children?: ReactNode;
}

export function MetricCard({
  icon: Icon,
  title,
  description,
  index = 0,
  className,
  children,
}: MetricCardProps) {
  return (
    <motion.div
      initial={{ y: 15 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{ ...revealTransition, delay: index * 0.08 }}
      className={className}
    >
      <GlassCard className="flex h-full flex-col gap-5 p-6">
        <span className="flex size-10 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10">
          <Icon className="text-cyan-300" size={19} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-semibold tracking-[-0.02em] text-slate-50">{title}</h3>
          <Text variant="muted" className="mt-1.5">
            {description}
          </Text>
        </div>
        {children && <div className="mt-auto">{children}</div>}
      </GlassCard>
    </motion.div>
  );
}
