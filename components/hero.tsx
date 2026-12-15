import Image from "next/image";
import Link from "next/link";
import { MAILTO, links, profile, results } from "../lib/content";
import { Moon, NightSky } from "./decor";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="sec-hero relative overflow-hidden">
      <NightSky />
      <Moon className="night-only pointer-events-none absolute right-[5%] top-[72px] hidden h-24 w-24 lg:block" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-24 md:grid-cols-12 md:px-8 md:pb-24 md:pt-36">
        <div className="md:col-span-7">
          <h1 id="hero-title" className="font-display text-5xl leading-[0.95] text-ink sm:text-7xl lg:text-[5.5rem]">
            Atharv Sinha
          </h1>
          <p className="mt-4 text-xl text-ink-soft md:text-2xl">{profile.title}</p>

          <p className="mt-6 max-w-xl font-display text-xl leading-snug text-ink sm:text-2xl md:mt-8 md:text-[1.75rem]">{profile.lede}</p>
          <p className="mt-4 max-w-xl text-lg text-ink-soft">{profile.summary}</p>
          <p className="mt-3 max-w-xl text-base text-ink-soft">{profile.where}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={MAILTO}
              className="rounded-md bg-action px-6 py-3 text-base font-semibold text-on-action transition-colors hover:opacity-90"
            >
              Email me
            </a>
            <Link href="/resume" className="text-link text-base font-medium">
              Resume (PDF)
            </Link>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="text-link text-base font-medium">
              LinkedIn
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="text-link text-base font-medium">
              GitHub
            </a>
          </div>
        </div>

        <figure className="md:col-span-5 md:pt-4">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-md md:ml-auto md:mr-0">
            <Image
              src="/images/hero-portrait.jpg"
              alt="Atharv Sinha on a dive boat, smiling, holding his fins"
              fill
              priority
              sizes="(max-width: 768px) 360px, 360px"
              className="object-cover"
            />
          </div>
          <figcaption className="mx-auto mt-3 max-w-[360px] text-sm italic text-ink-soft md:ml-auto md:mr-0">
            {profile.offClock}
          </figcaption>
        </figure>
      </div>

      {/* The bright spot: results, each number with a brushstroke under it */}
      <div className="relative mx-auto max-w-6xl px-5 pb-20 md:px-8 md:pb-28">
        <h2 className="sr-only">Selected results</h2>
        <ul className="grid gap-x-10 gap-y-8 border-t border-rule pt-10 md:grid-cols-3">
          {results.map((r) => (
            <li key={r.figure}>
              <p className="font-display text-3xl tabular-nums text-ink md:text-[2rem]">
                <span className="stroke-under">{r.figure}</span>
              </p>
              <p className="mt-3 text-base text-ink-soft">
                {r.text} <span className="whitespace-nowrap text-ink">({r.where})</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
