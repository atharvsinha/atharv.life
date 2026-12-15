import Link from "next/link";
import { MAILTO } from "../lib/content";
import ThemeToggle from "./theme-toggle";

const items = [
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#music", label: "Music" },
  { href: "/#travels", label: "Travels" },
];

export default function Nav() {
  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-display text-xl font-semibold tracking-tight text-ink">Atharv Sinha</span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint sm:inline">
            atharv.life
          </span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-mono text-xs uppercase tracking-[0.18em] text-ink-soft transition-colors hover:text-lagoon-deep"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/resume"
            className="hidden rounded-full border border-ink/20 px-4 py-1.5 sm:inline-block font-mono text-xs uppercase tracking-[0.15em] text-ink transition-colors hover:border-ink hover:bg-snow"
          >
            Resume
          </Link>
          <a
            href={MAILTO}
            className="rounded-full bg-ink px-4 py-1.5 font-mono text-xs uppercase tracking-[0.15em] text-paper transition-colors hover:bg-lagoon-deep"
          >
            Email me
          </a>
        </div>
      </div>
    </nav>
  );
}
