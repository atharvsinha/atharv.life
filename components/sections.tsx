import Image from "next/image";
import { education, links, music, skills, travels } from "../lib/content";
import { SectionHeading } from "./decor";

export function Skills() {
  return (
    <section aria-labelledby="skills" className="sec-skills px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="skills"
          title="Skills"
          intro="Strongest in TypeScript, Node.js, React and PostgreSQL. The rest is what I've used in production."
        />
        <dl className="grid gap-x-12 border-t border-rule md:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-rule py-4">
              <dt className="font-display text-lg text-ink">{s.group}</dt>
              <dd className="text-base text-ink-soft">{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-base text-ink-soft">
          {education.degree}, {education.school}, {education.year}.
        </p>
      </div>
    </section>
  );
}

export function Music() {
  return (
    <section aria-labelledby="music" className="sec-music px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-12 md:grid-cols-2">
        <div>
          <SectionHeading id="music" title="Music" />
          <p className="-mt-4 text-lg text-ink-soft md:-mt-8">{music.blurb}</p>
          <h3 className="mt-8 font-display text-2xl text-ink">{music.single}</h3>
          <iframe
            title={`${music.single} on Spotify`}
            src={music.spotifyEmbed}
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="mt-4 h-[152px] w-full rounded-xl border-0"
          />
          <p className="mt-4 text-base text-ink-soft">
            Also on{" "}
            <a href={links.appleMusic} target="_blank" rel="noopener noreferrer" className="text-link">
              Apple Music
            </a>{" "}
            and{" "}
            <a href={links.youtube} target="_blank" rel="noopener noreferrer" className="text-link">
              YouTube
            </a>
            .
          </p>
        </div>
        <figure className="md:pt-24">
          <div className="relative aspect-[3/2] overflow-hidden rounded-md">
            <Image
              src="/images/music-performance.jpg"
              alt="Atharv playing guitar and singing at a live gig in Bangalore"
              fill
              sizes="(max-width: 768px) 90vw, 560px"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 text-sm italic text-ink-soft">Playing live in Bangalore.</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Travels() {
  return (
    <section aria-labelledby="travels" className="sec-travels px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="travels"
          title="Travels"
          intro="I'm happiest when I'm moving: road trips across India, backpacking somewhere new, diving, skydiving, hiking."
        />
        <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {travels.map((p) => (
            <li key={p.src}>
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-sm text-ink-soft">
                  {p.place && <span className="text-ink">{p.place}. </span>}
                  {p.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-base text-ink-soft">
          More photos on Instagram,{" "}
          <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="text-link">
            @where.is.atharv
          </a>
          .
        </p>
      </div>
    </section>
  );
}
