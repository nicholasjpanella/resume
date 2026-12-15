'use client';

import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { GlassCard } from '../primitives/GlassCard';
import { Text } from '../primitives/Text';

interface MetricCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
}

export function MetricCard({ icon: Icon, title, description, index = 0 }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
    >
      <GlassCard className="h-full p-4">
        <Icon className="mb-2 text-cyan-400" size={18} aria-hidden="true" />
        <div className="text-base font-semibold text-slate-100">{title}</div>
        <Text variant="muted" className="mt-1 text-sm leading-snug">
          {description}
        </Text>
      </GlassCard>
    </motion.div>
  );
}
