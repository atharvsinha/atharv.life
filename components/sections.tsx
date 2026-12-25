import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  education,
  howIWork,
  links,
  music,
  profile,
  selectedWork,
  skills,
  travelIntro,
  travelTitle,
  travels,
  type Photo,
} from "../lib/content";
import Rich from "./rich";
import { AppleMusicIcon, SpotifyIcon, YoutubeIcon } from "./icons";

export const h2 = "wide text-[clamp(1.9rem,3.2vw,2.75rem)] leading-none";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="shell pb-24 md:pb-36">
      <h2 id="work-title" className={h2}>
        Selected work
      </h2>
      <ul className="mt-6 border-b border-line md:mt-7">
        {selectedWork.map((w) => (
          <li
            key={w.company}
            className="grid gap-6 border-t border-line py-8 md:py-9 lg:grid-cols-[7fr_5fr] lg:gap-16"
          >
            <div>
              <p className="wide whitespace-nowrap text-[clamp(1.5rem,8.2vw,2.75rem)] leading-none lg:text-[min(4.2vw,4rem)]">
                <Link
                  href={w.href}
                  scroll={false}
                  className="decoration-[0.07em] underline-offset-[0.14em] hover:underline"
                >
                  {w.result}
                </Link>
              </p>
              <p className="mt-3 max-w-lg text-lg text-soft">{w.measure}</p>
              <p className="mt-1 max-w-lg text-lg font-semibold">{w.also}</p>
            </div>
            <div>
              <h3 className="flex items-baseline justify-between gap-4 text-xl font-semibold">
                {w.company}
                <span className="text-base font-normal text-soft">{w.year}</span>
              </h3>
              <p className="mt-2 text-lg leading-relaxed text-soft">{w.summary}</p>
              <Link
                href={w.href}
                scroll={false}
                aria-label={`${w.cta}: ${w.company}`}
                className="group mt-2 inline-flex min-h-11 items-center gap-2 font-semibold hover:underline hover:underline-offset-4"
              >
                {w.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function About() {
  const facts = [
    ...skills,
    { group: "Education", items: [education.degree, `${education.school}, ${education.year}`] },
    { group: "Hours", items: [profile.reach] },
  ];
  return (
    <section id="about" aria-labelledby="about-title" className="shell pb-24 md:pb-36">
      <h2 id="about-title" className={h2}>
        How I work
      </h2>
      <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
        {howIWork.map((p) => (
          <li key={p.title} className="border-t-2 border-ink pt-5">
            <h3 className="wide text-2xl leading-[1.1]">{p.title}</h3>
            <p className="mt-3 text-lg leading-relaxed text-soft">{p.body}</p>
          </li>
        ))}
      </ul>
      <h3 className="sr-only">Skills and background</h3>
      <dl className="mt-14 grid gap-x-8 gap-y-7 md:mt-20 md:gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((s) => (
          <div key={s.group} className="border-t border-line pt-4">
            <dt className="font-semibold">{s.group}</dt>
            <dd className="mt-1 leading-relaxed text-soft">{s.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Music() {
  return (
    <section id="music" aria-labelledby="music-title" className="relative -scroll-mt-24 overflow-hidden bg-stage text-white">
      <div className="relative aspect-[4/5] w-full sm:aspect-[3/2] xl:absolute xl:inset-0 xl:aspect-auto">
        <Image
          src="/images/music-performance.jpg"
          alt="Atharv singing and playing guitar at a live gig"
          fill
          sizes="100vw"
          className="object-cover object-[36%_50%]"
        />
      </div>
      <div className="shell relative pb-16 pt-10 xl:flex xl:min-h-[min(66vw,58rem)] xl:justify-end xl:py-24">
        <div className="flex max-w-lg flex-col md:max-xl:grid md:max-xl:max-w-none md:max-xl:grid-cols-2 md:max-xl:gap-x-12 xl:w-[33%]">
          <div>
          <h2 id="music-title" className={h2}>
            {music.single}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/80">{music.blurb}</p>
          </div>
          <div className="mt-10 md:max-xl:mt-0 xl:mt-auto">
          <iframe
            title={`${music.single} on Spotify`}
            src={music.spotifyEmbed}
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="h-[152px] w-full rounded-xl border-0"
          />
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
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
                  className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline hover:underline-offset-4"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// The place name sits on the photo, over a shade that keeps it readable.
function Shot({ photo, sizes, className }: { photo: Photo; sizes: string; className: string }) {
  return (
    <figure className={`group relative overflow-hidden bg-stage text-white ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/45 to-transparent p-5 pt-28 md:p-7 md:pt-32">
        <span className="wide block text-[clamp(1.75rem,2.9vw,2.75rem)] leading-none transition-colors duration-300 group-hover:text-signal">
          {photo.title}
        </span>
        {photo.caption && <span className="mt-2.5 block max-w-sm text-lg leading-snug">{photo.caption}</span>}
      </figcaption>
    </figure>
  );
}

export function Travel() {
  const [diving, sky, waterfall, islands, santa, library] = travels;
  const tile = "aspect-[4/5]";
  return (
    <section id="travel" aria-labelledby="travel-title" className="pt-24 md:pt-36">
      <div className="shell">
        <h2 id="travel-title" className="wide max-w-[13ch] text-[min(9vw,2.6rem)] sm:text-[clamp(2.6rem,7.4vw,6.5rem)] leading-[0.98]">
          {travelTitle}
        </h2>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-soft md:mt-8 md:text-2xl md:leading-relaxed">
          <Rich>{travelIntro}</Rich>
        </p>
        {/* From lg up each row is justified: the flex values are the photos' own shapes */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:flex lg:h-[min(41vw,37rem)]">
          <Shot photo={diving} sizes="(max-width: 1024px) 100vw, 66vw" className={`${tile} sm:col-span-2 sm:aspect-[3/2] lg:aspect-auto lg:flex-[1.5]`} />
          <Shot photo={waterfall} sizes="(max-width: 640px) 100vw, 50vw" className={`${tile} lg:aspect-auto lg:flex-[0.75]`} />
          <Shot photo={santa} sizes="50vw" className={`${tile} max-sm:hidden lg:hidden`} />
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:flex lg:h-[min(38vw,34rem)]">
          <Shot photo={santa} sizes="(max-width: 640px) 100vw, 30vw" className={`${tile} sm:max-lg:hidden lg:aspect-auto lg:flex-[0.72]`} />
          <Shot photo={sky} sizes="(max-width: 1024px) 100vw, 50vw" className={`${tile} lg:aspect-auto lg:flex-[1.15]`} />
          <Shot photo={library} sizes="(max-width: 640px) 100vw, 50vw" className={`${tile} lg:aspect-auto lg:flex-[0.72]`} />
        </div>
      </div>
      {/* Runs edge to edge into the footer */}
      <figure className="relative mt-4 h-[min(130vw,34rem)] overflow-hidden bg-stage text-white md:mt-16 md:h-[min(52vw,48rem)]">
        <Image src={islands.src} alt={islands.alt} fill sizes="100vw" className="object-cover" />
        <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent pb-8 pt-40 md:pb-12">
          <div className="shell flex flex-wrap items-end justify-between gap-6">
            <span className="wide text-[clamp(2.1rem,6vw,5.25rem)] leading-none">{islands.title}</span>
            <a
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid [--fill:#ffffff] [--on-fill:#17181b]"
            >
              More on Instagram
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}
