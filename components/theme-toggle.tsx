"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "day" | "night";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("day");

  useEffect(() => {
    // Sync with what the inline script already applied before paint.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(document.documentElement.dataset.theme === "night" ? "night" : "day");
  }, []);

  const toggle = () => {
    const next: Theme = theme === "night" ? "day" : "night";
    setTheme(next);
    if (next === "night") document.documentElement.setAttribute("data-theme", "night");
    else document.documentElement.removeAttribute("data-theme");
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  const isNight = theme === "night";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isNight ? "Switch to day mode" : "Switch to night mode"}
      title={isNight ? "Day mode" : "Night mode"}
      className="group relative inline-flex h-8 w-[74px] items-center rounded-full border border-ink/20 bg-snow/70 px-1 transition-colors hover:border-ink/40"
    >
      <span
        aria-hidden
        className={`absolute top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full transition-all duration-300 ${
          isNight ? "left-[45px] bg-sun text-night" : "left-1 bg-sun text-night"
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
