"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { profile } from "../lib/content";
import ThemeToggle from "./theme-toggle";
import { useLens } from "./use-lens";

const items = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#music", label: "Music" },
  { href: "/#travel", label: "Travel" },
  { href: "/#contact", label: "Contact" },
  { href: "/resume", label: "Resume" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  useLens(bar);

  return (
    <header
      className="sticky top-3 z-50 mt-3 px-3 md:px-6"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <nav
        ref={bar}
        aria-label="Main"
        className="glass mx-auto flex h-14 max-w-[84rem] items-center justify-between gap-4 rounded-full pl-5 pr-1.5 md:pl-6 md:pr-2.5"
      >
        <Link href="/" className="flex items-baseline gap-3 whitespace-nowrap" onClick={() => setOpen(false)}>
          <span className="wide text-lg">Atharv Sinha</span>
          <span className="hidden font-title text-[17px] italic leading-none tracking-[-0.01em] min-[70rem]:inline">{profile.title}</span>
        </Link>
        <div className="flex items-center">
          <ul className="hidden items-center md:flex">
            {items.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="nav-item h-11 px-2.5 text-[15px] lg:px-3.5">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="nav-item h-11 w-11 justify-center md:hidden"
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </nav>
      <ul
        id="menu"
        hidden={!open}
        className="glass glass-panel absolute inset-x-3 top-full mt-2 rounded-[28px] px-5 py-2 md:hidden"
      >
        {items.map((i) => (
          <li key={i.href} className="border-t border-line first:border-0">
            <Link href={i.href} onClick={() => setOpen(false)} className="wide block py-3.5 text-xl">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </header>
  );
}
