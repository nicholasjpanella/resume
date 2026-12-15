'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { GlassCard } from '../primitives/GlassCard';
import { Heading } from '../primitives/Heading';
import { Text } from '../primitives/Text';
import { accentTextClasses, revealTransition } from '../utils/variants';
import { cn } from '../utils/cn';

interface ExpandableCardProps {
  title: string;
  stack: string;
  blurb: string;
  detail: string;
  index?: number;
  askAboutLabel?: string;
  onAskAI?: () => void;
}

export function ExpandableCard({
  title,
  stack,
  blurb,
  detail,
  index = 0,
  askAboutLabel = 'Ask the AI about this',
  onAskAI,
}: ExpandableCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ y: 15 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{ ...revealTransition, delay: index * 0.06 }}
    >
      <GlassCard elevation="interactive" className="relative h-full p-6">
        <div className="flex items-start justify-between gap-2">
          <Heading level="h3">
            {/* The ::after overlay makes the whole card clickable while keeping one real button. */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-cyan-400"
            >
              {title}
            </button>
          </Heading>
          <ChevronRight
            size={18}
            className={cn(
              'shrink-0 text-cyan-400 transition-transform',
              open && 'rotate-90',
            )}
            aria-hidden="true"
          />
        </div>
        <Text variant="mono" className="mt-1 mb-3">
          {stack}
        </Text>
        <Text variant="body">{blurb}</Text>
        <AnimatePresence>
          {open && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 overflow-hidden text-sm leading-relaxed text-slate-400"
            >
              {detail}
            </motion.p>
          )}
        </AnimatePresence>
        {onAskAI && (
          <button
            type="button"
            onClick={onAskAI}
            className={cn(
              'relative z-10 mt-4 inline-flex items-center gap-1 text-xs transition-colors',
              accentTextClasses,
            )}
          >
            <Sparkles size={12} aria-hidden="true" />
            {askAboutLabel}
          </button>
        )}
      </GlassCard>
    </motion.div>
  );
}
