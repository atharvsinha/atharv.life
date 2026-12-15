"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Briefcase, FileText, Layers, Music2, Plane } from "lucide-react";
import { MAILTO } from "../lib/content";
import ThemeToggle from "./theme-toggle";

const items = [
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "skills", label: "Skills", Icon: Layers },
  { id: "music", label: "Music", Icon: Music2 },
  { id: "travels", label: "Travels", Icon: Plane },
];

type Rect = { left: number; width: number } | null;

// A floating Liquid Glass capsule. A glass "lens" slides under the hovered or
// current section, the bar tightens once you scroll, and on phones the section
// links move to a bottom tab bar within thumb reach, as on iOS.
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [lens, setLens] = useState<Rect>(null);
  const [mobileLens, setMobileLens] = useState<Rect>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const mobileRef = useRef<HTMLUListElement>(null);
  const hovering = useRef(false);

  const measure = useCallback((list: HTMLUListElement | null, id: string | null): Rect => {
    if (!list || !id) return null;
    const el = list.querySelector<HTMLElement>(`[data-id="${id}"]`);
    return el ? { left: el.offsetLeft, width: el.offsetWidth } : null;
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = items
      .map((i) => document.getElementById(i.id)?.closest("section"))
      .filter((s): s is HTMLElement => !!s);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (!visible.length) {
          if (window.scrollY < window.innerHeight * 0.5) {
            setActive(null);
            if (!hovering.current) setLens(null);
            setMobileLens(null);
          }
          return;
        }
        const id = items.find((i) => visible[0].target.contains(document.getElementById(i.id)))?.id ?? null;
        setActive(id);
        if (!hovering.current) setLens(measure(listRef.current, id));
        setMobileLens(measure(mobileRef.current, id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [measure]);

  const linkClass = (id: string) =>
    `relative z-10 block rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
      active === id ? "text-ink" : "text-ink-soft hover:text-ink"
    }`;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-4">
        <nav
          aria-label="Main"
          className={`glass pointer-events-auto flex w-full items-center justify-between gap-3 rounded-full transition-[max-width,padding] duration-500 ease-[cubic-bezier(0.3,1.2,0.4,1)] ${
            scrolled ? "max-w-[980px] py-1.5 pl-5 pr-1.5" : "max-w-6xl py-2 pl-6 pr-2"
          }`}
        >
          <Link href="/" className="flex shrink-0 items-baseline gap-2" aria-label="Atharv Sinha, home">
            <span className="font-display text-lg font-semibold tracking-tight text-ink">Atharv Sinha</span>
            <span
              className={`hidden font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint transition-opacity duration-300 lg:inline ${
                scrolled ? "opacity-0" : "opacity-100"
              }`}
            >
              atharv.life
            </span>
          </Link>

          <ul
            ref={listRef}
            className="relative hidden items-center md:flex"
            onMouseLeave={() => {
              hovering.current = false;
              setLens(measure(listRef.current, active));
            }}
          >
            {/* The sliding lens */}
            <span
              aria-hidden
              className="glass-clear absolute top-0 h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.3,1.4,0.4,1)]"
              style={{
                left: lens?.left ?? 0,
                width: lens?.width ?? 0,
                opacity: lens ? 1 : 0,
              }}
            />
            {items.map((item) => (
              <li key={item.id} data-id={item.id}>
                <a
                  href={`/#${item.id}`}
                  className={linkClass(item.id)}
                  aria-current={active === item.id ? "true" : undefined}
                  onMouseEnter={() => {
                    hovering.current = true;
                    setLens(measure(listRef.current, item.id));
                  }}
                  onFocus={() => setLens(measure(listRef.current, item.id))}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-1.5">
            <ThemeToggle />
            <Link
              href="/resume"
              className="glass-clear glass-press hidden rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-ink sm:inline-block"
            >
              Resume
            </Link>
            <a
              href={MAILTO}
              className="glass-tinted glass-press rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-snow"
            >
              Email me
            </a>
          </div>
        </nav>
      </header>

      {/* Phones: a floating tab bar at the bottom, within thumb reach */}
      <nav
        aria-label="Sections"
        className="glass fixed inset-x-4 bottom-4 z-50 rounded-full p-1.5 md:hidden"
        style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul ref={mobileRef} className="relative grid grid-cols-5">
          <span
            aria-hidden
            className="glass-clear absolute top-0 h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.3,1.4,0.4,1)]"
            style={{ left: mobileLens?.left ?? 0, width: mobileLens?.width ?? 0, opacity: mobileLens ? 1 : 0 }}
          />
          {items.map(({ id, label, Icon }) => (
            <li key={id} data-id={id}>
              <a
                href={`/#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`relative z-10 flex flex-col items-center gap-0.5 rounded-full py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors ${
                  active === id ? "text-ink" : "text-ink-soft"
                }`}
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden />
                {label}
              </a>
            </li>
          ))}
          <li>
            <Link
              href="/resume"
              className="relative z-10 flex flex-col items-center gap-0.5 rounded-full py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft"
            >
              <FileText className="h-[18px] w-[18px]" aria-hidden />
              Resume
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
