import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { education, links, music, principles, skills, travels } from "../lib/content";
import { AppleMusicIcon, InstagramIcon, SpotifyIcon, YoutubeIcon } from "./icons";
import { DayLand, NightSky, SectionHeading, Swirl, Waves } from "./decor";

export function Principles() {
  return (
    <section aria-labelledby="how-i-work" className="sec-principles relative overflow-hidden px-5 pb-20 pt-10 text-cream md:px-8 md:pb-24">
      <NightSky stars={[{ top: "20%", left: "8%", size: 34 }, { top: "55%", left: "88%", size: 42 }]} />
      <div className="relative mx-auto max-w-6xl">
        <h2 id="how-i-work" className="label-rule font-mono text-xs uppercase tracking-[0.25em] text-sand">
          How I work
        </h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {principles.map((p, i) => (
            <li key={p.title} className="text-center md:px-4">
              <span className="font-display text-5xl italic text-sun">0{i + 1}</span>
              <h3 className="mt-3 font-display text-2xl font-semibold">{p.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-cream/80">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section aria-labelledby="skills" className="sec-skills relative overflow-hidden px-5 py-20 md:px-8 md:py-28">
      <NightSky stars={[{ top: "10%", left: "90%", size: 40 }]} />
      <DayLand />
      <SectionHeading
        id="skills"
        label="Kit list"
        title="Skills"
        intro="What I reach for day to day. Strongest in TypeScript, Node.js, React and PostgreSQL."
      />
      <div className="relative mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <div key={s.group} className="rounded-md border border-ink/12 bg-[var(--card-glass)] p-5 backdrop-blur-md">
            <h3 className="border-b-2 border-ink pb-1.5 font-mono text-xs uppercase tracking-[0.22em] text-ink">
              {s.group}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[15px] text-ink-soft">
              {s.items.map((item, i) => (
                <li key={item}>
                  {item}
                  {i < s.items.length - 1 && <span aria-hidden className="ml-3 text-sun">•</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="relative mx-auto mt-14 max-w-5xl border-t border-dashed border-ink/20 pt-6 text-center font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">
        {education.degree} · {education.school} · {education.year}
      </p>
    </section>
  );
}

export function Music() {
  return (
    <section aria-labelledby="music" className="sec-music relative overflow-hidden px-5 py-20 md:px-8 md:py-28">
      <NightSky stars={[{ top: "8%", left: "10%", size: 46 }, { top: "70%", left: "92%", size: 34 }]} />
      <Swirl className="night-only pointer-events-none absolute left-0 top-[30%] h-48 w-full opacity-60" />
      <SectionHeading id="music" label="Off the clock" title="Music" />
      <div className="relative mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
        <figure className="stamp mx-auto w-full max-w-md -rotate-2">
          <div className="relative aspect-[3/2] overflow-hidden">
            <Image
              src="/images/music-performance.jpg"
              alt="Atharv playing guitar and singing at a live gig"
              fill
              sizes="(max-width: 768px) 90vw, 440px"
              className="object-cover"
            />
          </div>
          <figcaption className="flex justify-between px-1 pt-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
            <span>Live set</span>
            <span className="text-coral">Bangalore</span>
          </figcaption>
        </figure>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-coral">Debut single</p>
          <h3 className="mt-2 font-display text-4xl font-semibold italic text-ink">{music.single}</h3>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{music.blurb}</p>

          <iframe
            title={`${music.single} on Spotify`}
            src={music.spotifyEmbed}
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="mt-6 h-[152px] w-full rounded-xl border-0"
          />

          <ul className="mt-5 flex flex-wrap gap-2">
            {[
              { href: links.spotify, label: "Spotify", Icon: SpotifyIcon },
              { href: links.appleMusic, label: "Apple Music", Icon: AppleMusicIcon },
              { href: links.youtube, label: "YouTube", Icon: YoutubeIcon },
            ].map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-snow px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Travels() {
  return (
    <section aria-labelledby="travels" className="relative">
      <Waves className="h-12 md:h-16" />
      <div className="sec-travels relative overflow-hidden px-5 pb-24 pt-10 md:px-8 md:pb-32">
        <NightSky stars={[{ top: "4%", left: "6%", size: 52 }, { top: "40%", left: "94%", size: 38 }]} />
        <SectionHeading
          id="travels"
          label="Postcards"
          title="Travels"
          tone="cream"
          intro="I'm happiest when I'm moving: road trips across India, backpacking somewhere new, diving, skydiving, hiking. Always looking for the next trip."
        />
        <ul className="relative mx-auto grid max-w-6xl grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {travels.map((p, i) => (
            <li key={p.src} className={i % 2 === 0 ? "rotate-[-1.5deg]" : "rotate-[1.5deg]"}>
              <figure className="stamp transition-transform duration-300 hover:rotate-0 hover:scale-[1.02]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-1 pt-3">
                  {p.place && (
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-coral">{p.place}</p>
                  )}
                  <p className="mt-1 font-display text-[17px] italic leading-snug text-ink">{p.caption}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="relative mt-14 text-center">
          <a
            href={links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-cream/50 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-cream transition-colors hover:bg-cream hover:text-night"
          >
            <InstagramIcon className="h-4 w-4" />
            More on @where.is.atharv
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        </p>
      </div>
    </section>
  );
}
