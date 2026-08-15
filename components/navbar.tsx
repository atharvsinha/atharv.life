"use client";

import { useState, useEffect, Fragment } from "react";
import {
  Menu,
  X,
  Sun,
  Moon,
  Terminal,
  Gamepad2,
  Volume2,
  VolumeX,
  Sparkles,
  Check,
} from "lucide-react";
import {
  play8BitClick,
  play8BitHover,
  play8BitSelect,
  toggleAudioMute,
  isAudioEnabled,
} from "../lib/audio";

type Vibe = "80s" | "modern";
type Theme = "dark" | "light";

export default function Navbar({ onContactClick }: { onContactClick: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");
  const [vibe, setVibe] = useState<Vibe>("modern");
  const [soundOn, setSoundOn] = useState(false);
  const [showVibeMenu, setShowVibeMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    const isModern = document.documentElement.classList.contains("vibe-modern");

    setTheme(isLight ? "light" : "dark");
    setVibe(isModern ? "modern" : "80s");
    setSoundOn(isAudioEnabled());

    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const applyVibe = (newVibe: Vibe) => {
    setVibe(newVibe);
    localStorage.setItem("vibe", newVibe);

    if (newVibe === "modern") {
      document.documentElement.classList.add("vibe-modern");
      document.documentElement.classList.remove("vibe-80s");
    } else {
      document.documentElement.classList.add("vibe-80s");
      document.documentElement.classList.remove("vibe-modern");
      play8BitSelect();
    }
  };

  const applyTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);

    if (newTheme === "light") {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    }

    if (vibe === "80s") play8BitClick();
  };

  const toggleVibeDirectly = () => {
    applyVibe(vibe === "80s" ? "modern" : "80s");
  };

  const toggleThemeDirectly = () => {
    applyTheme(theme === "dark" ? "light" : "dark");
  };

  const handleSoundToggle = () => {
    const enabled = toggleAudioMute();
    setSoundOn(enabled);
    if (enabled) {
      play8BitClick();
    }
  };

  const navLinks = [
    { name: vibe === "80s" ? "> SKILLS" : "skills", href: "#skills" },
    { name: vibe === "80s" ? "> EXPERIENCE" : "experience", href: "#experience" },
    { name: vibe === "80s" ? "> TRAVELS" : "travels", href: "#travels" },
    { name: vibe === "80s" ? "> MUSIC" : "music", href: "#music" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? vibe === "80s"
            ? "bg-[#f5f2e9]/95 dark:bg-[#0a0c16]/95 border-zinc-900 dark:border-cyan-400/50 py-3 shadow-md"
            : "bg-white/85 dark:bg-[#09090b]/85 backdrop-blur-md border-zinc-200/60 dark:border-zinc-800/60 py-3 shadow-sm"
          : "bg-transparent border-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Monogram / Arcade Logo */}
        <a
          href="#"
          onMouseEnter={() => vibe === "80s" && play8BitHover()}
          className="flex items-center gap-3 group select-none"
        >
          {vibe === "80s" ? (
            <div className="flex items-center gap-2 border-2 border-zinc-900 dark:border-cyan-400 bg-zinc-900 dark:bg-[#131625] px-2.5 py-1 shadow-[3px_3px_0px_#d81b60] dark:shadow-[3px_3px_0px_#00f0ff]">
              <span className="font-mono text-sm text-yellow-300 dark:text-cyan-400 font-bold tracking-widest">
                AS
              </span>
              <span className="h-2 w-2 bg-emerald-400 animate-pixel-blink"></span>
            </div>
          ) : (
            <div className="h-9 w-9 rounded-lg bg-zinc-950 dark:bg-zinc-100 flex items-center justify-center text-white dark:text-black font-mono font-bold text-base transition-transform group-hover:scale-105">
              AS
            </div>
          )}

          <div className="flex flex-col">
            <span className={`font-bold tracking-tight ${
              vibe === "80s"
                ? "font-mono text-base text-zinc-900 dark:text-zinc-100"
                : "font-mono text-sm text-zinc-900 dark:text-zinc-100"
            }`}>
              atharv.life
            </span>
            <div className="flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  vibe === "80s"
                    ? "bg-pink-600 dark:bg-cyan-400 animate-pixel-blink"
                    : "bg-emerald-500 pulse-indicator"
                }`}
              ></span>
              <span className={`tracking-wider uppercase font-semibold ${
                vibe === "80s"
                  ? "font-mono text-xs sm:text-sm text-pink-700 dark:text-cyan-300"
                  : "text-[11px] sm:text-xs font-mono text-zinc-500 dark:text-zinc-400"
              }`}>
                Seeking Product Engineering Roles
              </span>
            </div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-3.5">
            {navLinks.map((link, idx) => (
              <Fragment key={link.name}>
                <a
                  href={link.href}
                  onMouseEnter={() => vibe === "80s" && play8BitHover()}
                  onClick={() => vibe === "80s" && play8BitClick()}
                  className={`uppercase tracking-wider font-bold transition-all border border-transparent px-3 py-1.5 ${
                    vibe === "80s"
                      ? "font-mono text-xs sm:text-sm hover:border-zinc-900 dark:hover:border-cyan-400 hover:bg-pink-500/20 dark:hover:bg-cyan-400/20 text-zinc-900 dark:text-cyan-400"
                      : "text-xs font-mono text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50 rounded-xl hover:bg-white/85 dark:hover:bg-zinc-900/60 hover:shadow-[0_4px_12px_rgba(0,0,0,0.03)] dark:hover:shadow-[0_0_15px_rgba(99,102,241,0.15)] hover:border-zinc-200/50 dark:hover:border-zinc-800/50"
                  }`}
                >
                  {link.name}
                </a>
                {idx < navLinks.length - 1 && (
                  <span className="select-none text-zinc-400 dark:text-zinc-700 font-bold text-sm">
                    ·
                  </span>
                )}
              </Fragment>
            ))}
          </div>

          <div className="h-4 w-px bg-zinc-300 dark:bg-zinc-800"></div>

          {/* Controls: Sound Toggle (ONLY IN 80s MODE), Vibe Switcher, Theme Switcher & CTA */}
          <div className="flex items-center gap-3 relative">
            {/* Audio & Static Noise Toggle - ONLY VISIBLE WHEN 80s VIBE IS ACTIVE */}
            {vibe === "80s" && (
              <button
                onClick={handleSoundToggle}
                className={`p-2 border transition-all cursor-pointer ${
                  soundOn
                    ? "border-emerald-600 dark:border-emerald-400 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 shadow-[2px_2px_0px_#000]"
                    : "border-zinc-900 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 shadow-[2px_2px_0px_#000]"
                }`}
                title={soundOn ? "Mute sound effects" : "Enable sound effects"}
                aria-label="Toggle audio SFX and static noise"
              >
                {soundOn ? <Volume2 className="h-4 w-4 animate-pulse" /> : <VolumeX className="h-4 w-4" />}
              </button>
            )}

            {/* Icon-Only Vibe Switcher Control with 80s vs Modern Hover Drawer */}
            <div
              className="relative"
              onMouseEnter={() => setShowVibeMenu(true)}
              onMouseLeave={() => setShowVibeMenu(false)}
            >
              <button
                onClick={toggleVibeDirectly}
                className={`p-2 border transition-all cursor-pointer relative flex items-center justify-center ${
                  vibe === "80s"
                    ? "border-zinc-900 dark:border-cyan-400 bg-pink-500/20 dark:bg-cyan-400/20 text-pink-700 dark:text-cyan-400 shadow-[3px_3px_0px_#d81b60] dark:shadow-[3px_3px_0px_#00f0ff]"
                    : "rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                }`}
                title={`Current Style: ${vibe === "80s" ? "80s Retro" : "Modern"}. Click to switch style.`}
                aria-label="Toggle website style"
              >
                <Gamepad2 className={`h-4 w-4 ${vibe === "80s" ? "animate-bounce" : ""}`} />
              </button>

              {/* Vibe Hover Drawer: 80s vs Modern */}
              {showVibeMenu && (
                <div className="absolute right-0 top-full mt-2 w-64 p-2.5 rounded-2xl bg-white dark:bg-[#121422] border-2 border-zinc-900 dark:border-cyan-500/60 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="pb-1.5 mb-1.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500 dark:text-cyan-400 flex items-center gap-1">
                      <Sparkles className="h-3 w-3" /> Select Style
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => {
                        applyVibe("80s");
                        setShowVibeMenu(false);
                      }}
                      onMouseEnter={() => vibe === "80s" && play8BitHover()}
                      className={`flex items-center justify-between p-2 rounded-xl text-left text-xs font-mono transition-all cursor-pointer ${
                        vibe === "80s"
                          ? "bg-pink-600 text-white dark:bg-cyan-950/80 dark:border dark:border-cyan-400 dark:text-cyan-300 font-bold shadow-xs"
                          : "hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">📺</span>
                        <div className="flex flex-col">
                          <span className="font-semibold text-xs leading-none">80s Retro</span>
                          <span className="text-[9px] text-zinc-400 dark:text-zinc-400 mt-0.5">Neon accents, scanlines & sound</span>
                        </div>
                      </div>
                      {vibe === "80s" && <Check className="h-4 w-4 text-emerald-400" />}
                    </button>

                    <button
                      onClick={() => {
                        applyVibe("modern");
                        setShowVibeMenu(false);
                      }}
                      className={`flex items-center justify-between p-2 rounded-xl text-left text-xs font-mono transition-all cursor-pointer ${
                        vibe === "modern"
                          ? "bg-zinc-950 text-white dark:bg-zinc-100 dark:text-black font-bold shadow-xs"
                          : "hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">⚡</span>
                        <div className="flex flex-col">
                          <span className="font-semibold text-xs leading-none">Modern Vibe</span>
                          <span className="text-[9px] text-zinc-400 dark:text-zinc-400 mt-0.5">Glassmorphism & smooth clean UI</span>
                        </div>
                      </div>
                      {vibe === "modern" && <Check className="h-4 w-4 text-emerald-400" />}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Standard Theme Switcher Control (Sun/Moon) with Light vs Dark Hover Drawer */}
            <div
              className="relative"
              onMouseEnter={() => setShowThemeMenu(true)}
              onMouseLeave={() => setShowThemeMenu(false)}
            >
              <button
                onClick={toggleThemeDirectly}
                className={`p-2 border transition-all cursor-pointer flex items-center justify-center ${
                  vibe === "80s"
                    ? "border-zinc-900 dark:border-zinc-700 bg-zinc-200 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-[3px_3px_0px_#000]"
                    : "rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                }`}
                title={`Current Theme: ${theme.toUpperCase()}. Click to toggle theme!`}
                aria-label="Toggle light/dark theme"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              {/* Theme Hover Drawer: Light vs Dark */}
              {showThemeMenu && (
                <div className="absolute right-0 top-full mt-2 w-56 p-2.5 rounded-2xl bg-white dark:bg-[#121422] border-2 border-zinc-900 dark:border-cyan-500/60 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="pb-1.5 mb-1.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500 dark:text-cyan-400">
                      Select Theme
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => {
                        applyTheme("dark");
                        setShowThemeMenu(false);
                      }}
                      className={`flex items-center justify-between p-2 rounded-xl text-left text-xs font-mono transition-all cursor-pointer ${
                        theme === "dark"
                          ? "bg-zinc-950 text-white dark:bg-cyan-950/80 dark:border dark:border-cyan-400 dark:text-cyan-300 font-bold shadow-xs"
                          : "hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Moon className="h-4 w-4" />
                        <span>Dark Mode</span>
                      </div>
                      {theme === "dark" && <Check className="h-4 w-4 text-emerald-400" />}
                    </button>

                    <button
                      onClick={() => {
                        applyTheme("light");
                        setShowThemeMenu(false);
                      }}
                      className={`flex items-center justify-between p-2 rounded-xl text-left text-xs font-mono transition-all cursor-pointer ${
                        theme === "light"
                          ? "bg-zinc-950 text-white dark:bg-cyan-950/80 dark:border dark:border-cyan-400 dark:text-cyan-300 font-bold shadow-xs"
                          : "hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Sun className="h-4 w-4" />
                        <span>Light Mode</span>
                      </div>
                      {theme === "light" && <Check className="h-4 w-4 text-emerald-400" />}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Contact CTA */}
            <button
              onClick={() => {
                if (vibe === "80s") play8BitClick();
                onContactClick();
              }}
              className={`px-4 py-1.5 font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer ${
                vibe === "80s"
                  ? "font-mono text-xs sm:text-sm uppercase tracking-wider bg-pink-600 text-white dark:bg-cyan-400 dark:text-black border-2 border-black shadow-[3px_3px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px]"
                  : "text-sm rounded-lg bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-200"
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              Contact
            </button>
          </div>
        </div>

        {/* Mobile Navigation Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          {vibe === "80s" && (
            <button
              onClick={handleSoundToggle}
              className="p-2 border border-zinc-900 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
              aria-label="Toggle audio"
            >
              {soundOn ? <Volume2 className="h-4 w-4 text-emerald-500" /> : <VolumeX className="h-4 w-4" />}
            </button>
          )}
          <button
            onClick={toggleVibeDirectly}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
            aria-label="Toggle vibe"
          >
            <Gamepad2 className="h-4 w-4" />
          </button>
          <button
            onClick={toggleThemeDirectly}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#09090b] px-6 py-6 flex flex-col gap-4 shadow-lg animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
            <span className="text-xs font-mono font-bold text-zinc-500">Style</span>
            <div className="flex gap-2">
              <button
                onClick={() => applyVibe("80s")}
                className={`px-2.5 py-1 text-xs font-mono rounded ${
                  vibe === "80s"
                    ? "bg-pink-600 text-white font-bold"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                }`}
              >
                📺 80s Retro
              </button>
              <button
                onClick={() => applyVibe("modern")}
                className={`px-2.5 py-1 text-xs font-mono rounded ${
                  vibe === "modern"
                    ? "bg-indigo-600 text-white font-bold"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                }`}
              >
                ⚡ Modern Vibe
              </button>
            </div>
          </div>

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50 py-2 border-b border-zinc-100 dark:border-zinc-900"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => {
              setIsOpen(false);
              onContactClick();
            }}
            className="w-full mt-2 py-2.5 rounded-lg bg-zinc-950 text-white dark:bg-zinc-50 dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 font-medium text-center shadow-sm flex items-center justify-center gap-2"
          >
            <Terminal className="h-4 w-4" />
            Contact Me
          </button>
        </div>
      )}
    </nav>
  );
}
