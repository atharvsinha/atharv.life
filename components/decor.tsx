// Decorative, purely visual pieces. All aria-hidden.
// Colours come from CSS variables, so every piece follows the day/night theme.

export function Ridge({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 160" preserveAspectRatio="none" className={`block w-full ${className}`}>
      <path
        d="M0 160V118l70-30 58 22 84-62 62 40 46-24 92 70 70-44 64 18 108-86 72 52 50-26 96 74 66-40 70 30 88-60 64 36 58-20 90 58 52-28 80 44 60-18v96z"
        fill="var(--ridge-back)"
        opacity="0.6"
      />
      <path
        d="M0 160v-30l96-46 54 26 80-50 66 44 60-22 86 56 74-36 62 22 102-70 80 56 54-24 92 62 72-34 66 28 94-52 70 40 52-16 82 46 56-26 72 34v42z"
        fill="var(--ridge-front)"
      />
      <path
        d="M528 82l22-16 16 10M890 102l18-12 12 8M1230 104l14-10 12 8"
        stroke="var(--ridge-snow)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        opacity="0.8"
      />
      {/* A flame-shaped cypress rises out of the hills at night */}
      <path
        className="night-only"
        d="M150 160c-6-30 2-52-2-78 4 10 6 4 4-10 6 8 6-6 6-20 5 10 6-4 9-14 2 14 6 20 4 34 6-6 6 8 4 18 6 6 4 20 0 28 6 10 2 26-1 42z"
        fill="var(--ridge-front)"
      />
    </svg>
  );
}

export function Waves({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 90" preserveAspectRatio="none" className={`block w-full ${className}`}>
      <path d="M0 40c120-34 240-34 360 0s240 34 360 0 240-34 360 0 240 34 360 0v50H0z" fill="var(--wave-1)" />
      <path d="M0 62c120-26 240-26 360 0s240 26 360 0 240-26 360 0 240 26 360 0v28H0z" fill="var(--wave-2)" />
    </svg>
  );
}

export function Sun({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={className}>
      <circle cx="50" cy="50" r="22" fill="var(--sun)" />
      <g stroke="var(--sun)" strokeWidth="3" strokeLinecap="round">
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

/* Crescent moon wrapped in painted halo rings */
export function Moon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 200" className={className}>
      {[86, 72, 58].map((r, i) => (
        <circle
          key={r}
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke={i === 1 ? "#f5cf4a" : "#e9a93a"}
          strokeOpacity={0.35 - i * 0.05}
          strokeWidth={i === 0 ? 10 : 7}
          strokeDasharray={i === 0 ? "26 10" : "18 8"}
          strokeLinecap="round"
        />
      ))}
      <mask id="crescent">
        <rect width="200" height="200" fill="#fff" />
        <circle cx="120" cy="86" r="36" fill="#000" />
      </mask>
      <circle cx="100" cy="100" r="40" fill="#f5cf4a" mask="url(#crescent)" />
    </svg>
  );
}

/* A Van Gogh style star: a bright core with dashed halo rings */
export function BigStar({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={className} style={style}>
      <circle cx="50" cy="50" r="44" fill="none" stroke="#f5cf4a" strokeOpacity="0.22" strokeWidth="6" strokeDasharray="10 6" strokeLinecap="round" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="#9fc2f4" strokeOpacity="0.35" strokeWidth="5" strokeDasharray="8 5" strokeLinecap="round" />
      <circle cx="50" cy="50" r="17" fill="#f5cf4a" fillOpacity="0.35" />
      <circle cx="50" cy="50" r="9" fill="#fff4c2" />
    </svg>
  );
}

/* A long swirling brushstroke across the sky */
export function Swirl({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1200 300" preserveAspectRatio="none" className={className} fill="none" strokeLinecap="round">
      <path d="M-20 200C160 120 300 120 420 170s220 70 320 0 160-140 300-90 160 120 200 60" stroke="#6a9be6" strokeOpacity="0.35" strokeWidth="14" />
      <path d="M-20 225C160 145 300 145 420 195s220 70 320 0 160-140 300-90 160 120 200 60" stroke="#9fc2f4" strokeOpacity="0.22" strokeWidth="8" strokeDasharray="40 18" />
      <path d="M-20 175C160 95 300 95 420 145s220 70 320 0 160-140 300-90 160 120 200 60" stroke="#3d62a8" strokeOpacity="0.45" strokeWidth="10" strokeDasharray="60 22" />
      <path d="M720 150c40-60 120-60 140-10s-40 80-80 50 0-70 40-50" stroke="#f5cf4a" strokeOpacity="0.28" strokeWidth="7" strokeDasharray="22 10" />
    </svg>
  );
}

/* Full-bleed night sky layer: starfield, brushstrokes and a few big stars */
export function NightSky({ stars = [] }: { stars?: { top: string; left: string; size: number }[] }) {
  return (
    <div aria-hidden className="night-only pointer-events-none absolute inset-0 overflow-hidden">
      <div className="brushstrokes absolute inset-0 opacity-35" />
      <div className="starfield absolute inset-0" />
      {stars.map((s, i) => (
        <BigStar
          key={i}
          className="absolute animate-[twinkle_5s_ease-in-out_infinite_alternate]"
          style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDelay: `${i * 0.8}s` }}
        />
      ))}
    </div>
  );
}

/* Daytime layer: soft contour lines */
export function DayLand() {
  return <div aria-hidden className="day-only topo pointer-events-none absolute inset-0 opacity-60" />;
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
  tone?: "ink" | "cream";
}) {
  const light = tone === "cream";
  return (
    <header className="relative mx-auto mb-12 max-w-2xl text-center md:mb-16">
      <p className={`label-rule font-mono text-xs uppercase tracking-[0.25em] ${light ? "text-sand" : "text-coral"}`}>
        {label}
      </p>
      <h2
        id={id}
        className={`mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl ${light ? "text-cream" : "text-ink"}`}
      >
        {title}
      </h2>
      {intro && <p className={`mt-5 text-base md:text-lg ${light ? "text-cream/80" : "text-ink-soft"}`}>{intro}</p>}
    </header>
  );
}
