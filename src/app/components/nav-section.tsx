'use client';

import { Sparkles } from 'lucide-react';

const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#stack', label: 'Stack' },
];

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300';

interface NavSectionProps {
  onAskAI: () => void;
}

export function NavSection({ onAskAI }: NavSectionProps) {
  return (
    <div className="sticky top-3 z-30 pt-3 pb-10 sm:top-4 sm:pt-4 sm:pb-16">
      <nav className="flex h-14 items-center justify-between rounded-2xl border border-white/[0.08] bg-slate-950/60 pr-2 pl-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <a href="#top" className={`rounded font-mono text-sm tracking-tight ${focusRing}`}>
          <span className="text-cyan-400">~/</span>
          <span className="font-semibold text-slate-50">nicholas.panella</span>
        </a>
        <div className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`hidden rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:text-slate-50 sm:inline-block ${focusRing}`}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onAskAI}
            aria-haspopup="dialog"
            aria-keyshortcuts="Meta+K Control+K"
            className={`ml-1 inline-flex h-10 items-center gap-2 rounded-xl border border-cyan-300/30 bg-cyan-400/10 px-3.5 text-sm font-medium text-cyan-200 transition-colors hover:bg-cyan-400/20 ${focusRing}`}
          >
            <Sparkles size={15} aria-hidden="true" />
            Ask my AI
            <kbd className="hidden rounded-md border border-cyan-200/20 px-1.5 font-mono text-[11px] text-cyan-200/70 lg:inline">
              ⌘K
            </kbd>
          </button>
        </div>
      </nav>
    </div>
  );
}
