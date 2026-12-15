import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, Globe2, MapPin } from "lucide-react";
import { MAILTO, heroStats, links, profile } from "../lib/content";
import { GithubIcon, LinkedinIcon } from "./icons";
import { DayLand, Moon, NightSky, Ridge, Sun } from "./decor";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="sec-hero relative overflow-hidden">
      <DayLand />
      <NightSky
        stars={[
          { top: "12%", left: "6%", size: 44 },
          { top: "62%", left: "44%", size: 30 },
          { top: "30%", left: "52%", size: 54 },
          { top: "78%", left: "90%", size: 36 },
        ]}
      />
      <Sun className="day-only pointer-events-none absolute right-[8%] top-14 hidden h-40 w-40 opacity-80 md:block" />
      <Moon className="night-only pointer-events-none absolute right-[5%] top-6 hidden h-52 w-52 md:block" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 md:grid-cols-12 md:px-8 md:pb-24 md:pt-20">
        <div className="md:col-span-7">
          <p className="rise flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.2em] text-lagoon-deep">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              {profile.location}
            </span>
            <span aria-hidden className="text-ink-faint">·</span>
            <span>{profile.timezone}</span>
            <span aria-hidden className="text-ink-faint">·</span>
            <span>{profile.overlap}</span>
          </p>

          <h1
            id="hero-title"
            className="rise mt-5 font-display text-6xl font-semibold leading-[0.95] tracking-tight text-ink [animation-delay:60ms] sm:text-7xl lg:text-8xl"
          >
            Atharv Sinha
          </h1>
          <p className="rise mt-4 font-display text-2xl italic text-pine [animation-delay:120ms] md:text-3xl">
            {profile.title}
          </p>

          <p className="rise mt-7 max-w-xl text-xl leading-snug text-ink [animation-delay:180ms] md:text-2xl">
            {profile.lede}
          </p>
          <p className="rise mt-3 max-w-xl text-base text-ink-soft [animation-delay:220ms] md:text-lg">
            {profile.summary}
          </p>
          <p className="rise mt-3 flex max-w-xl items-start gap-2 text-sm text-lagoon-deep [animation-delay:240ms]">
            <Globe2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>{profile.reach}</span>
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-3 [animation-delay:280ms]">
            <a
              href={MAILTO}
              className="group inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 font-mono text-sm uppercase tracking-[0.14em] text-snow shadow-[0_6px_0_-1px_var(--color-ink)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
            >
              Email me
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-6 py-2.5 font-mono text-sm uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-snow"
            >
              <FileText className="h-4 w-4" aria-hidden />
              Resume
            </Link>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-full p-2.5 text-ink-soft transition-colors hover:bg-snow hover:text-ink"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-full p-2.5 text-ink-soft transition-colors hover:bg-snow hover:text-ink"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <figure className="rise relative mx-auto w-full max-w-[340px] [animation-delay:140ms] md:col-span-5 md:max-w-none md:justify-self-end lg:max-w-[400px]">
          <div className="stamp rotate-[2deg]">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/hero-portrait.jpg"
                alt="Atharv Sinha on a dive boat, smiling, holding his fins"
                fill
                priority
                sizes="(max-width: 768px) 340px, 400px"
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between px-1 pt-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
              <span>Senior Full-Stack</span>
              <span className="text-coral">5+ yrs</span>
            </div>
          </div>
          <div
            aria-hidden
            className="postmark absolute -left-7 -top-7 flex h-24 w-24 -rotate-12 flex-col items-center justify-center bg-paper/80 text-center font-mono text-[9px] uppercase leading-tight tracking-[0.15em] text-lagoon-deep backdrop-blur-sm"
          >
            <span>Remote</span>
            <span className="my-0.5 text-[13px] font-medium">IST</span>
            <span>Worldwide</span>
          </div>
          <figcaption className="mt-6 max-w-sm text-sm italic text-ink-soft md:ml-auto md:text-right">
            {profile.offClock}
          </figcaption>
        </figure>
      </div>

      {/* Proof, right under the fold line: four ticket stubs */}
      <div className="relative mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-20">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {heroStats.map((s) => (
            <li key={s.label} className="ticket px-7 py-5">
              <p className="whitespace-nowrap font-display text-2xl font-semibold tracking-tight text-lagoon-deep xl:text-[1.7rem]">{s.value}</p>
              <p className="mt-1.5 text-sm leading-snug text-ink">{s.label}</p>
              <p className="mt-3 border-t border-dashed border-ink/20 pt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">
                {s.where}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <Ridge className="h-16 md:h-24" />
    </section>
  );
}
