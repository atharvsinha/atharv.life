import Link from "next/link";
import { EMAIL, MAILTO, links, profile } from "../lib/content";
import CopyEmail from "./copy-email";

export default function Footer() {
  return (
    <footer id="contact" className="sec-footer px-5 pb-28 pt-20 text-on-dark md:px-8 md:pb-12 md:pt-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-4xl md:text-5xl">Hiring a senior full-stack engineer?</h2>
        <p className="mt-4 max-w-xl text-lg text-on-dark/80">Email is the quickest way to reach me.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={MAILTO}
            className="font-display text-2xl text-on-dark underline decoration-1 underline-offset-[6px] hover:decoration-2 md:text-3xl"
          >
            {EMAIL}
          </a>
          <CopyEmail email={EMAIL} />
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-on-dark/20 pt-6 text-sm text-on-dark/75 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. {profile.location}, {profile.timezone}.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <Link href="/resume" className="underline-offset-[3px] hover:underline">
                Resume
              </Link>
            </li>
            <li>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="underline-offset-[3px] hover:underline">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="underline-offset-[3px] hover:underline">
                GitHub
              </a>
            </li>
            <li>
              <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="underline-offset-[3px] hover:underline">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
