// Decorative, purely visual pieces. All aria-hidden.

export function Ridge({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      className={`block w-full ${className}`}
    >
      <path
        d="M0 160V118l70-30 58 22 84-62 62 40 46-24 92 70 70-44 64 18 108-86 72 52 50-26 96 74 66-40 70 30 88-60 64 36 58-20 90 58 52-28 80 44 60-18v96z"
        fill="var(--color-glacier)"
        opacity="0.35"
      />
      <path
        d="M0 160v-30l96-46 54 26 80-50 66 44 60-22 86 56 74-36 62 22 102-70 80 56 54-24 92 62 72-34 66 28 94-52 70 40 52-16 82 46 56-26 72 34v42z"
        fill="var(--color-pine)"
      />
      <path d="M528 82l22-16 16 10M890 102l18-12 12 8M1230 104l14-10 12 8" stroke="var(--color-snow)" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

export function Waves({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={`block w-full ${flip ? "rotate-180" : ""} ${className}`}
    >
      <path
        d="M0 40c120-34 240-34 360 0s240 34 360 0 240-34 360 0 240 34 360 0v50H0z"
        fill="var(--color-lagoon-pale)"
      />
      <path
        d="M0 62c120-26 240-26 360 0s240 26 360 0 240-26 360 0 240 26 360 0v28H0z"
        fill="var(--color-lagoon)"
        opacity="0.9"
      />
    </svg>
  );
}

export function Sun({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={className}>
      <circle cx="50" cy="50" r="22" fill="var(--color-sun)" />
      <g stroke="var(--color-sun)" strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI) / 6;
          return (
            <line
              key={i}
              x1={50 + Math.cos(a) * 30}
              y1={50 + Math.sin(a) * 30}
              x2={50 + Math.cos(a) * 40}
              y2={50 + Math.sin(a) * 40}
            />
          );
        })}
      </g>
    </svg>
  );
}

export function SectionHeading({
  id,
  label,
  title,
  intro,
  tone = "ink",
}: {
  id: string;
  label: string;
  title: string;
  intro?: string;
  tone?: "ink" | "snow";
}) {
  const muted = tone === "snow" ? "text-snow/75" : "text-ink-soft";
  return (
    <header className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
      <p className={`label-rule font-mono text-xs uppercase tracking-[0.25em] ${tone === "snow" ? "text-sand" : "text-coral"}`}>
        {label}
      </p>
      <h2
        id={id}
        className={`mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl ${tone === "snow" ? "text-snow" : "text-ink"}`}
      >
        {title}
      </h2>
      {intro && <p className={`mt-5 text-base md:text-lg ${muted}`}>{intro}</p>}
    </header>
  );
}
