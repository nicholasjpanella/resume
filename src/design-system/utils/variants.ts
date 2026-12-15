import { cn } from './cn';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#030712]';

const glassBase =
  'rounded-3xl border border-white/[0.08] bg-linear-to-b from-white/[0.05] to-white/[0.015] shadow-[inset_0_1px_0_rgba(255,255,255,0.07)]';

export const glass = {
  surface: glassBase,
  interactive: cn(glassBase, 'transition-colors hover:border-white/[0.14] hover:from-white/[0.07]'),
} as const;

export type GlassElevation = keyof typeof glass;

// Gradient hairline around the panels that matter most (the chat, the contact card).
export const glowFrameClasses =
  'relative rounded-[26px] bg-linear-to-br from-cyan-300/70 via-white/[0.08] to-violet-400/60 p-px shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8),0_0_60px_-20px_rgba(139,92,246,0.45)]';

export const glowFrameInnerClasses =
  'overflow-hidden rounded-[25px] bg-linear-to-b from-slate-900/[0.92] to-[#080c1c]/[0.94]';

// Cards start visible so content survives no-JS, print and slow hydration; motion only settles them.
export const revealTransition = { duration: 0.6, ease: [0.16, 1, 0.3, 1] } as const;

export const buttonVariants = {
  primary: cn(
    'inline-flex h-13 items-center justify-center gap-2.5 rounded-2xl bg-linear-to-b from-cyan-400 to-cyan-600 px-6 font-semibold text-[#04121a] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_30px_-8px_rgba(34,211,238,0.7)] transition-[filter] hover:brightness-110',
    focusRing,
  ),
  ghost: cn(
    'inline-flex h-13 items-center justify-center gap-2.5 rounded-2xl border border-white/[0.12] bg-white/5 px-5 font-medium text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors hover:bg-white/10',
    focusRing,
  ),
  icon: cn(
    'inline-flex size-13 items-center justify-center rounded-2xl border border-white/[0.08] text-slate-300 transition-colors hover:border-white/20 hover:text-cyan-300',
    focusRing,
  ),
  send: cn(
    'inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-b from-cyan-400 to-cyan-600 text-[#04121a] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-[filter,opacity] enabled:hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40',
    focusRing,
  ),
} as const;

export type ButtonVariant = keyof typeof buttonVariants;

export const chipVariants = {
  interactive:
    'min-h-9 cursor-pointer rounded-full border border-white/10 bg-white/[0.03] px-3.5 text-[13px] text-slate-300 transition-colors enabled:hover:border-cyan-400/40 enabled:hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 disabled:cursor-not-allowed disabled:opacity-50',
  static:
    'rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300',
} as const;

export type ChipVariant = keyof typeof chipVariants;

export const textVariants = {
  body: 'text-[15px] leading-relaxed text-slate-300',
  muted: 'text-[15px] leading-relaxed text-slate-400',
  mono: 'font-mono text-xs text-cyan-300/90',
  gradient:
    'bg-linear-to-r from-cyan-300 to-violet-400 bg-clip-text font-semibold tracking-[-0.02em] text-transparent',
} as const;

export type TextVariant = keyof typeof textVariants;

export const headingVariants = {
  h1: 'text-5xl font-semibold leading-[0.98] tracking-[-0.04em] text-slate-50 sm:text-7xl lg:text-[64px] xl:text-[72px]',
  h2: 'text-3xl font-semibold tracking-[-0.035em] text-slate-50 sm:text-4xl',
  h3: 'text-lg font-semibold leading-snug tracking-[-0.02em] text-slate-50',
} as const;

export type HeadingLevel = keyof typeof headingVariants;

export const inputVariants = {
  default:
    'w-full bg-transparent py-2 text-[15px] text-slate-50 caret-cyan-400 outline-none placeholder:text-slate-400',
} as const;

export const chatBubbleVariants = {
  user: 'max-w-[80%] rounded-2xl rounded-br-md border border-violet-400/30 bg-linear-to-br from-violet-500/35 to-indigo-500/25 px-4 py-3 text-[15px] leading-relaxed text-slate-50',
  assistant:
    'max-w-[90%] rounded-2xl rounded-bl-md border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 text-[15px] leading-relaxed text-slate-100',
} as const;

export type ChatBubbleRole = keyof typeof chatBubbleVariants;

export const chatInputBarClasses =
  'mx-3.5 mb-3.5 flex items-center gap-2.5 rounded-2xl border border-cyan-300/35 bg-slate-950/70 py-2 pr-2 pl-4 shadow-[0_0_0_4px_rgba(34,211,238,0.08)] transition-[border-color,box-shadow] has-[input:focus-visible]:border-cyan-300/80 has-[input:focus-visible]:shadow-[0_0_0_4px_rgba(34,211,238,0.2)]';

export const chatMarkdownClasses = cn(
  'text-[15px] leading-relaxed text-slate-200',
  '[&>*:first-child]:mt-0 [&>*:last-child]:mb-0',
  '[&_p]:mb-2 [&_p:last-child]:mb-0',
  '[&_strong]:font-semibold [&_strong]:text-slate-50',
  '[&_ul]:mb-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-4',
  '[&_ol]:mb-2 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-4',
  '[&_li]:leading-relaxed',
  '[&_a]:text-cyan-300 [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-cyan-200',
  '[&_code]:rounded [&_code]:bg-white/10 [&_code]:px-1 [&_code]:font-mono [&_code]:text-xs [&_code]:text-cyan-300',
  '[&_h3]:mb-2 [&_h3]:mt-3 [&_h3]:font-semibold [&_h3]:text-slate-50',
  '[&_h4]:mb-1 [&_h4]:mt-2 [&_h4]:font-semibold [&_h4]:text-slate-50',
);

export const sectionIconClasses = 'text-cyan-400';

export const accentTextClasses =
  'rounded text-cyan-300 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300';

export function pageShellClasses() {
  return cn(
    'relative min-h-screen w-full overflow-x-clip bg-[#030712] font-sans text-slate-200 selection:bg-cyan-400/30',
  );
}

export function pageContainerClasses() {
  return cn('relative z-10 mx-auto max-w-[1248px] px-5 pb-12 sm:px-8 lg:px-12');
}

export function sectionSpacingClasses() {
  return cn('mb-24 scroll-mt-28 sm:mb-32');
}

export function gridMetricsClasses() {
  return cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-3');
}

export function gridProjectsClasses() {
  return cn('grid gap-4 sm:grid-cols-2');
}

export function gridSkillsClasses() {
  return cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-3');
}

export function footerClasses() {
  return cn('border-t border-white/[0.06] pt-8 text-center font-mono text-xs text-slate-400');
}
