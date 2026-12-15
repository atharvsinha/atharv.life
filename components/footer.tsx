import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EMAIL, MAILTO, links, profile } from "../lib/content";
import CopyEmail from "./copy-email";
import { NightSky } from "./decor";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./icons";

export default function Footer() {
  return (
    <footer id="contact" className="sec-footer relative overflow-hidden px-5 pb-28 pt-20 md:pb-10 text-cream md:px-8 md:pt-28">
      <NightSky stars={[{ top: "12%", left: "12%", size: 44 }, { top: "30%", left: "84%", size: 60 }]} />
      <div className="relative mx-auto max-w-4xl text-center">
        <p className="label-rule font-mono text-xs uppercase tracking-[0.25em] text-sand">Get in touch</p>
        <h2 className="mt-5 font-display text-5xl font-semibold tracking-tight md:text-7xl">
          Let&apos;s <span className="italic text-sun">talk.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-cream/75">
          Hiring for a senior full-stack role? Email is the fastest way to reach me.
        </p>
        <a
          href={MAILTO}
          className="mt-8 inline-block break-all font-display text-2xl text-cream underline decoration-sun decoration-2 underline-offset-8 transition-colors hover:text-sun md:text-4xl"
        >
          {EMAIL}
        </a>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href={MAILTO}
            className="glass-tinted glass-press group inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-snow"
          >
            Email me
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>
          <CopyEmail email={EMAIL} />
          <Link
            href="/resume"
            className="glass-dark glass-press inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-cream"
          >
            Resume
          </Link>
        </div>
      </div>

      <div className="relative mx-auto mt-20 flex max-w-6xl flex-col items-center justify-between gap-6 border-t border-cream/15 pt-8 md:flex-row">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/60">
          © {new Date().getFullYear()} {profile.name} · {profile.location} · {profile.timezone}
        </p>
        <ul className="flex items-center gap-1">
          {[
            { href: links.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
            { href: links.github, label: "GitHub", Icon: GithubIcon },
            { href: links.instagram, label: "Instagram", Icon: InstagramIcon },
          ].map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="glass-dark glass-press grid h-11 w-11 place-items-center rounded-full text-cream/80 hover:text-cream"
              >
                <Icon className="h-5 w-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
