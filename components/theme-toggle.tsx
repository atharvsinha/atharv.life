"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_KEY, themeForHour } from "../lib/theme";

type Theme = "day" | "night";

function apply(theme: Theme) {
  if (theme === "night") document.documentElement.setAttribute("data-theme", "night");
  else document.documentElement.removeAttribute("data-theme");
  // Job rows ease their text colour after a hover; a theme change is instant
  for (const a of document.getAnimations()) {
    if (a instanceof CSSTransition && a.transitionProperty.startsWith("--")) a.finish();
  }
}

function readOverride(): Theme | null {
  try {
    const t = sessionStorage.getItem(THEME_KEY);
    return t === "day" || t === "night" ? t : null;
  } catch {
    return null;
  }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("day");

  useEffect(() => {
    // Sync with what the inline script already applied before paint.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(document.documentElement.dataset.theme === "night" ? "night" : "day");

    // Follow the clock while the page is open, unless the visitor chose a theme.
    const tick = () => {
      if (readOverride()) return;
      const next = themeForHour(new Date().getHours());
      apply(next);
      setTheme(next);
    };
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "night" ? "day" : "night";
    setTheme(next);
    apply(next);
    try {
      sessionStorage.setItem(THEME_KEY, next);
    } catch {}
  };

  const isNight = theme === "night";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isNight ? "Switch to day mode" : "Switch to night mode"}
      title={`${isNight ? "Night" : "Day"} mode, set by your local time. Click to switch.`}
      className="nav-item h-11 gap-2 px-3.5 text-[15px]"
    >
      {/* CSS picks the pair, so it is right before React loads. */}
      <Sun aria-hidden className="h-[18px] w-[18px] night:hidden" />
      <span aria-hidden className="night:hidden">Day</span>
      <Moon aria-hidden className="hidden h-[18px] w-[18px] night:block" />
      <span aria-hidden className="hidden night:inline">Night</span>
    </button>
  );
}
