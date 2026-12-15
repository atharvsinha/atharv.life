"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_KEY, themeForHour } from "../lib/theme";

type Theme = "day" | "night";

function apply(theme: Theme) {
  if (theme === "night") document.documentElement.setAttribute("data-theme", "night");
  else document.documentElement.removeAttribute("data-theme");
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
      className="glass-clear group relative inline-flex h-8 w-[74px] items-center rounded-full px-1"
    >
      <span
        aria-hidden
        className={`absolute top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-sun text-night shadow-[inset_0_1px_1px_rgb(255_255_255/0.8),inset_0_-2px_3px_rgb(0_0_0/0.15),0_2px_6px_rgb(0_0_0/0.25)] transition-all duration-500 ease-[cubic-bezier(0.3,1.5,0.5,1)] group-active:scale-90 ${
          isNight ? "left-[45px]" : "left-1"
        }`}
      >
        {isNight ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
      </span>
      <span
        aria-hidden
        className={`w-full font-mono text-[9px] uppercase tracking-[0.15em] text-ink-soft ${isNight ? "pl-1 text-left" : "pr-1 text-right"}`}
      >
        {isNight ? "Night" : "Day"}
      </span>
    </button>
  );
}
