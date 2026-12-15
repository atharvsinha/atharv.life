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
      aria-label={isNight ? "Night mode is on. Switch to day mode" : "Day mode is on. Switch to night mode"}
      title={`${isNight ? "Night" : "Day"} mode, set by your local time`}
      className="grid h-10 w-10 cursor-pointer place-items-center rounded-full text-ink-soft hover:bg-ink/10 hover:text-ink"
    >
      {isNight ? <Moon className="h-5 w-5" aria-hidden /> : <Sun className="h-5 w-5" aria-hidden />}
    </button>
  );
}
