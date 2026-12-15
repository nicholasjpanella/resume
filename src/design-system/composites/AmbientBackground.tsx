export function AmbientBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -top-[360px] -left-[260px] size-[1000px] bg-[radial-gradient(circle,rgba(34,211,238,0.2),transparent_62%)]" />
      <div className="absolute top-[60px] -right-[380px] size-[1100px] bg-[radial-gradient(circle,rgba(139,92,246,0.22),transparent_60%)]" />
      <div className="absolute top-[1400px] -left-[300px] size-[1000px] bg-[radial-gradient(circle,rgba(59,130,246,0.1),transparent_65%)]" />
      <div className="absolute top-[2600px] -right-[300px] size-[1000px] bg-[radial-gradient(circle,rgba(139,92,246,0.12),transparent_62%)]" />
      <div className="absolute inset-x-0 top-0 h-[1100px] bg-[linear-gradient(rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.07)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_70%_55%_at_50%_0%,#000,transparent)]" />
      {/* Blur sits on the wrapper so the clip-path edge stays soft. */}
      <div className="absolute -top-20 left-1/2 h-[520px] w-[760px] -translate-x-1/2 blur-[36px]">
        <div className="size-full bg-linear-to-b from-cyan-300/[0.16] to-transparent to-80% [clip-path:polygon(38%_0,62%_0,100%_100%,0_100%)]" />
      </div>
    </div>
  );
}
