import Link from "next/link";
import { EMAIL, MAILTO, links, profile } from "../lib/content";
import CopyEmail from "./copy-email";

export default function Footer() {
  return (
    <footer id="contact" className="-scroll-mt-24 bg-signal text-coal [--ink:#17181b]">
      <div className="shell pb-8 pt-20 md:pt-28">
        <h2 className="max-w-2xl text-xl font-semibold md:text-2xl">
          Hiring for a senior full-stack role? Email is the fastest way to reach me.
        </h2>
        <a
          href={MAILTO}
          className="wide mt-6 block whitespace-nowrap text-[clamp(1.1rem,5.3vw,5.1rem)] leading-tight decoration-[0.06em] underline-offset-[0.14em] hover:underline"
        >
          {EMAIL}
        </a>
        <div className="mt-8 flex flex-wrap gap-3">
          <CopyEmail email={EMAIL} />
          <Link href="/resume" className="btn [--fill:#17181b] [--on-fill:#ffd21f] shadow-[inset_0_0_0_2px_#17181b]">
            Resume
          </Link>
        </div>
        <div className="mt-20 flex flex-col gap-4 border-t border-coal/25 pt-6 md:mt-28 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. {profile.location}, {profile.timezone}.
          </p>
          <ul className="flex gap-6">
            {[
              { href: links.linkedin, label: "LinkedIn" },
              { href: links.github, label: "GitHub" },
              { href: links.instagram, label: "Instagram" },
            ].map(({ href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center font-semibold hover:underline hover:underline-offset-4"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
