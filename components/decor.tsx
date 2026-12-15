// Night-sky pieces for the hero, and the plain section heading.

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
          stroke={i === 1 ? "#ecc94b" : "#d9a431"}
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
      <circle cx="100" cy="100" r="40" fill="#ecc94b" mask="url(#crescent)" />
    </svg>
  );
}

/* A star painted the way Van Gogh did: a bright core with dashed halo rings */
export function BigStar({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={className} style={style}>
      <circle cx="50" cy="50" r="44" fill="none" stroke="#ecc94b" strokeOpacity="0.22" strokeWidth="6" strokeDasharray="10 6" strokeLinecap="round" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="#9fc2f4" strokeOpacity="0.35" strokeWidth="5" strokeDasharray="8 5" strokeLinecap="round" />
      <circle cx="50" cy="50" r="17" fill="#ecc94b" fillOpacity="0.35" />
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
      <path d="M720 150c40-60 120-60 140-10s-40 80-80 50 0-70 40-50" stroke="#ecc94b" strokeOpacity="0.28" strokeWidth="7" strokeDasharray="22 10" />
    </svg>
  );
}

/* The night sky behind the hero: starfield, brush dashes, a swirl and a few big stars */
export function NightSky() {
  const stars = [
    { top: "14%", left: "4%", size: 44 },
    { top: "70%", left: "47%", size: 30 },
  ];
  return (
    <div aria-hidden className="night-only pointer-events-none absolute inset-0 overflow-hidden">
      <div className="brushstrokes absolute inset-0 opacity-40" />
      <div className="starfield absolute inset-0" />
      <Swirl className="absolute left-0 top-[48%] h-48 w-full opacity-60" />
      {stars.map((s, i) => (
        <BigStar key={i} className="absolute" style={{ top: s.top, left: s.left, width: s.size, height: s.size }} />
      ))}
    </div>
  );
}

export function SectionHeading({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <header className="mb-10 max-w-2xl md:mb-14">
      <h2 id={id} className="font-display text-4xl leading-tight text-ink md:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg text-ink-soft">{intro}</p>}
    </header>
  );
}
