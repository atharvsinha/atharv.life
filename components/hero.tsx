"use client";

import { useState, useEffect, type SVGProps } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  Music,
  Compass,
  Globe,
  FileText,
  Mail,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { play8BitClick, play8BitHover } from "../lib/audio";

// Inline brand SVGs matching Lucide feather style
const GithubIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" rx="1" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

import { SpotifyIcon, AppleMusicIcon, YoutubeIcon } from "./icons";

type Persona = {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  title: string;
  tagline: string;
  accentClass: string;
  glowColor: string;
  stats: { label: string; value: string }[];
};

const personas: Persona[] = [
  {
    id: "developer",
    name: "Software",
    icon: Terminal,
    title: "Senior Full-Stack Software Engineer",
    tagline:
      "Senior Full-Stack Software Engineer with 5+ years architecting and scaling production systems across insurtech, digital identity, and enterprise SaaS—TypeScript/React on the frontend, Node.js/Python/Go on the backend.",
    accentClass: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-200/50 dark:border-indigo-900/60",
    glowColor: "rgba(99, 102, 241, 0.25)",
    stats: [
      { label: "Years Experience", value: "5+" },
      { label: "UX Steps Saved", value: "75%" },
      { label: "B2B SaaS Integrations", value: "10+" },
    ],
  },
  {
    id: "musician",
    name: "Music",
    icon: Music,
    title: "Indie Musician",
    tagline:
      "I like to write music about things I see, thoughts I have, stories I've lived on my travels, and emotions I'm trying to suppress or express.",
    accentClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-900/60",
    glowColor: "rgba(16, 185, 129, 0.25)",
    stats: [
      { label: "Independent Single", value: "1" },
      { label: "Streaming Platforms", value: "All Major" },
      { label: "Musical Instruments", value: "Guitar & Vocals" },
    ],
  },
  {
    id: "diver",
    name: "Diving",
    icon: Compass,
    title: "PADI Advanced Open Water Diver",
    tagline:
      "There's a distinct kind of stillness you find at 30 meters down. Navigating deep currents requires this absolute, quiet focus where everything slows down, but you still feel that sharp, internal rush. It's a completely different world under the surface—one governed by pure presence and peace.",
    accentClass: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-200/50 dark:border-cyan-900/60",
    glowColor: "rgba(6, 182, 212, 0.25)",
    stats: [
      { label: "PADI Certification", value: "Advanced" },
      { label: "Logged Ocean Dives", value: "20+" },
      { label: "Max Logged Depth", value: "30 Meters" },
    ],
  },
  {
    id: "traveler",
    name: "Travel",
    icon: Globe,
    title: "Traveller",
    tagline:
      "I’m just happiest when I’m moving. Whether it's a road trip across India, backpacking somewhere new, or heading out for a dive, I tend to gravitate toward anything that gets my adrenaline going—skydiving, hiking, surfing, or exploring deep currents. Always looking for the next trip or the next challenge.",
    accentClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200/50 dark:border-amber-900/60",
    glowColor: "rgba(245, 158, 11, 0.25)",
    stats: [
      { label: "Extreme Sports", value: "7" },
      { label: "Ocean Depth", value: "30m" },
      { label: "Adventure Terrains", value: "Global" },
    ],
  },
];

export default function Hero({ onContactClick }: { onContactClick: () => void }) {
  const [activePersona, setActivePersona] = useState<Persona>(personas[0]);
  const [is80sVibe, setIs80sVibe] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const checkVibe = () => {
      setIs80sVibe(document.documentElement.classList.contains("vibe-80s"));
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    checkVibe();

    const observer = new MutationObserver(checkVibe);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const getPersonaColor = () => {
    switch (activePersona.id) {
      case "developer": return "#6366f1";
      case "musician": return "#10b981";
      case "diver": return "#06b6d4";
      case "traveler": return "#f59e0b";
      default: return "#6366f1";
    }
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-center pt-28 pb-16 px-6">
      {/* Background Dots Grid */}
      <div
        className="absolute inset-0 bg-grid-pattern pointer-events-none"
        style={{ maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent 100%)", opacity: 1 }}
      />

      {/* Dynamic Glowing Aura */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] md:w-[750px] h-[550px] md:h-[750px] rounded-full aura-glow"
        style={{
          background: `radial-gradient(circle, ${activePersona.glowColor} 0%, transparent 70%)`,
        }}
      ></div>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div
          className={`w-full p-6 sm:p-8 lg:p-12 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative overflow-hidden lg:min-h-[660px] ${
            is80sVibe
              ? "pixel-card bg-[#ffffff] dark:bg-[#131625] crt-scanlines border-4 border-zinc-900 dark:border-cyan-400 shadow-[6px_6px_0px_#121218] dark:shadow-[6px_6px_0px_#00f0ff]"
              : "glass-panel rounded-[2.5rem] bg-white/60 dark:bg-[#0c0c0e]/40 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/80 shadow-2xl"
          }`}
          style={
            !is80sVibe
              ? {
                  boxShadow: `0 30px 70px -20px rgba(0, 0, 0, 0.12), 0 0 100px -10px ${getPersonaColor()}1a`,
                  borderColor: `${getPersonaColor()}26`,
                }
              : {}
          }
        >
          {/* Left Column: Content (7/12 width) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left relative z-10 w-full order-2 lg:order-1">

            {/* Status / Badge */}
            {is80sVibe ? (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-zinc-900 text-yellow-300 dark:text-cyan-400 border-2 border-zinc-900 dark:border-cyan-400 font-mono text-xs font-bold uppercase tracking-widest mb-6 shadow-[3px_3px_0px_#d81b60] dark:shadow-[3px_3px_0px_#00f0ff]">
                <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                <span>{`software · tech · music · travel · diving`}</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-200/80 dark:border-zinc-800/80 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-6 shadow-xs">
                <Sparkles className="h-3.5 w-3.5 animate-pulse" style={{ color: getPersonaColor() }} />
                <span className="font-semibold">{`software · tech · music · travel · diving`}</span>
              </div>
            )}

            {/* Persona Switcher Menu */}
            <div className="flex flex-wrap gap-2 mb-6 w-full">
              {personas.map((persona) => {
                const Icon = persona.icon;
                const isActive = activePersona.id === persona.id;
                return (
                  <button
                    key={persona.id}
                    onClick={() => {
                      if (is80sVibe) play8BitClick();
                      setActivePersona(persona);
                    }}
                    onMouseEnter={() => is80sVibe && play8BitHover()}
                    className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                      is80sVibe
                        ? isActive
                          ? "bg-pink-600 text-white dark:bg-cyan-400 dark:text-black border-2 border-black dark:border-cyan-200 shadow-[3px_3px_0px_#000]"
                          : "bg-zinc-100 dark:bg-zinc-800 border-2 border-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-200 hover:border-black shadow-[2px_2px_0px_#000]"
                        : isActive
                        ? `${persona.accentClass} rounded-xl shadow-xs scale-105 border-current font-bold border`
                        : "rounded-xl bg-white/30 dark:bg-zinc-900/20 border border-zinc-200 dark:border-zinc-800/80 text-zinc-500 dark:text-zinc-400 hover:bg-white/80 dark:hover:bg-zinc-900/80 hover:text-zinc-900 dark:hover:text-zinc-50"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {persona.name}
                  </button>
                );
              })}
            </div>

            {/* Main Headline Block */}
            <div className="flex flex-col items-start w-full text-left mb-6">
              <h1
                className={`tracking-tight leading-[1.1] ${
                  is80sVibe
                    ? "font-mono font-black text-4xl sm:text-5xl md:text-6xl text-pink-700 dark:text-cyan-400"
                    : "text-zinc-900 dark:text-zinc-50 text-3xl sm:text-4xl md:text-5xl font-black"
                }`}
              >
                Atharv Sinha
              </h1>

              {/* Sub-headline */}
              <h2
                className={`font-bold mt-2.5 ${
                  is80sVibe
                    ? "font-mono text-lg sm:text-xl text-pink-700 dark:text-yellow-300"
                    : "text-lg sm:text-xl font-mono text-indigo-600 dark:text-indigo-400"
                }`}
              >
                Senior Full-Stack Software Engineer
              </h2>
              <p className="text-xs font-mono font-semibold text-zinc-600 dark:text-zinc-400 mt-1.5 uppercase tracking-wider">
                Indie Musician &bull; Scuba Diver &bull; Traveller
              </p>
            </div>

            {/* Rotating Description/Tagline Block */}
            <div className="min-h-[100px] sm:min-h-[80px] lg:h-[100px] flex items-start justify-start w-full mb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePersona.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="flex flex-col items-start w-full text-left"
                >
                  <p className="text-sm sm:text-base leading-relaxed text-zinc-800 dark:text-zinc-200 font-normal max-w-xl">
                    {activePersona.tagline}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Metrics Statistics Grid */}
            <div className={`grid grid-cols-3 gap-2.5 sm:gap-4 w-full mb-8 py-4 mt-2 min-h-[60px] ${
              is80sVibe
                ? "border-y-2 border-zinc-900 dark:border-cyan-400/40 bg-zinc-100 dark:bg-black/40 px-3"
                : "border-t border-b border-zinc-200/50 dark:border-zinc-800/30"
            }`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePersona.id}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
                    exit: { opacity: 0 }
                  }}
                  className="col-span-3 grid grid-cols-3 w-full"
                >
                  {activePersona.stats.map((stat, idx) => (
                    <motion.div
                      key={`${activePersona.id}-${idx}`}
                      variants={{
                        hidden: { opacity: 0, y: 5 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
                        exit: { opacity: 0, y: -5, transition: { duration: 0.2 } }
                      }}
                      className="flex flex-col items-start px-1"
                    >
                      <span
                        className={`font-black tracking-tight leading-none ${
                          is80sVibe
                            ? "font-mono text-2xl sm:text-3xl md:text-4xl"
                            : "text-xl sm:text-2xl md:text-3xl font-mono"
                        }`}
                        style={{ color: is80sVibe ? (isDark ? "#34d399" : "#be185d") : getPersonaColor() }}
                      >
                        {stat.value}
                      </span>
                      <span className={`font-bold uppercase tracking-widest mt-1.5 leading-snug break-words text-zinc-600 dark:text-zinc-400 ${
                        is80sVibe ? "font-mono text-[10px] sm:text-xs" : "text-[10px] sm:text-xs font-mono"
                      }`}>
                        {stat.label}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* CTAs Action Buttons */}
            <div className="w-full mb-8">
              {activePersona.id === "musician" ? (
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-start">
                  <a
                    href="https://open.spotify.com/track/7mltFXfytq3DLrOVo4FgUY?si=ad43f92a039c4aee"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => is80sVibe && play8BitClick()}
                    className={`w-full sm:w-auto px-5 py-2.5 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      is80sVibe
                        ? "font-mono uppercase tracking-wider border-2 border-emerald-700 dark:border-emerald-400 bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 shadow-[3px_3px_0px_#000]"
                        : "rounded-xl border border-emerald-500/25 bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shadow-xs"
                    }`}
                  >
                    <SpotifyIcon className="h-4 w-4" />
                    Spotify Stream
                  </a>
                  <a
                    href="https://music.apple.com/in/album/slow-september-breeze-single/1842677108"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => is80sVibe && play8BitClick()}
                    className={`w-full sm:w-auto px-5 py-2.5 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      is80sVibe
                        ? "font-mono uppercase tracking-wider border-2 border-rose-700 dark:border-rose-400 bg-rose-500/20 text-rose-800 dark:text-rose-300 shadow-[3px_3px_0px_#000]"
                        : "rounded-xl border border-rose-500/25 bg-rose-500/5 hover:bg-rose-500/10 text-rose-600 dark:text-rose-400 shadow-xs"
                    }`}
                  >
                    <AppleMusicIcon className="h-4 w-4" />
                    Apple Music
                  </a>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-start">
                  <button
                    onClick={() => {
                      if (is80sVibe) play8BitClick();
                      onContactClick();
                    }}
                    className={`w-full sm:w-auto px-6 py-2.5 text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 group cursor-pointer ${
                      is80sVibe
                        ? "font-mono uppercase tracking-wider bg-pink-600 text-white dark:bg-cyan-400 dark:text-black border-2 border-black shadow-[4px_4px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px]"
                        : "rounded-xl bg-zinc-950 text-white dark:bg-zinc-50 dark:text-black hover:scale-102 hover:shadow-md"
                    }`}
                  >
                    Start Collaboration
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  <a
                    href="/resume"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => is80sVibe && play8BitClick()}
                    className={`w-full sm:w-auto px-6 py-2.5 text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      is80sVibe
                        ? "font-mono uppercase tracking-wider border-2 border-zinc-900 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-[3px_3px_0px_#000]"
                        : "rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-xs text-zinc-700 dark:text-zinc-300"
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    View Resume
                  </a>
                </div>
              )}
            </div>

            {/* Social / Developer Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/atharvsinha"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => is80sVibe && play8BitClick()}
                className={`p-2.5 transition-all shadow-xs cursor-pointer ${
                  is80sVibe
                    ? "border-2 border-zinc-900 dark:border-cyan-400 bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-cyan-400 shadow-[3px_3px_0px_#000]"
                    : "rounded-xl border border-zinc-200 dark:border-zinc-800/80 text-zinc-500 dark:text-zinc-400 hover:bg-white/80 dark:hover:bg-zinc-900/80 hover:text-zinc-900 dark:hover:text-zinc-50"
                }`}
                aria-label="GitHub Profile"
              >
                <GithubIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://linkedin.com/in/atharvsinha"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => is80sVibe && play8BitClick()}
                className={`p-2.5 transition-all shadow-xs cursor-pointer ${
                  is80sVibe
                    ? "border-2 border-zinc-900 dark:border-cyan-400 bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-cyan-400 shadow-[3px_3px_0px_#000]"
                    : "rounded-xl border border-zinc-200 dark:border-zinc-800/80 text-zinc-500 dark:text-zinc-400 hover:bg-white/80 dark:hover:bg-zinc-900/80 hover:text-zinc-900 dark:hover:text-zinc-50"
                }`}
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href="mailto:atharv.sinha27@gmail.com"
                onClick={() => is80sVibe && play8BitClick()}
                className={`p-2.5 transition-all shadow-xs cursor-pointer ${
                  is80sVibe
                    ? "border-2 border-zinc-900 dark:border-cyan-400 bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-cyan-400 shadow-[3px_3px_0px_#000]"
                    : "rounded-xl border border-zinc-200 dark:border-zinc-800/80 text-zinc-500 dark:text-zinc-400 hover:bg-white/80 dark:hover:bg-zinc-900/80 hover:text-zinc-900 dark:hover:text-zinc-50"
                }`}
                aria-label="Email Me"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>

          </div>

          {/* Right Column: Portrait */}
          <div className="w-full lg:col-span-5 aspect-[4/5] max-w-[320px] md:max-w-[380px] lg:max-w-none relative group z-10 lg:mt-0 justify-self-center order-1 lg:order-2 mb-8 lg:mb-0">
            <div
              className={`w-full h-full relative overflow-hidden transition-all duration-500 ${
                is80sVibe
                  ? "border-4 border-zinc-900 dark:border-cyan-400 shadow-[6px_6px_0px_#121218] dark:shadow-[6px_6px_0px_#00f0ff] bg-black"
                  : "rounded-[2rem] border bg-zinc-100 dark:bg-zinc-900 shadow-2xl"
              }`}
            >
              <Image
                src="/images/hero-portrait.jpg"
                alt="Atharv Sinha - Creator Portrait"
                fill
                className={`object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-104 ${
                  is80sVibe ? "filter contrast-105 saturate-120 crt-scanlines" : ""
                }`}
                sizes="(max-w-768px) 100vw, (max-w-1200px) 33vw, 33vw"
                priority
              />

              {/* CRT Header */}
              {is80sVibe && (
                <div className="absolute top-0 left-0 right-0 p-2 bg-zinc-950/90 text-cyan-400 font-pixel text-xs flex items-center justify-between border-b-2 border-cyan-400 z-20 select-none">
                  <span>PORTFOLIO FEED</span>
                  <span className="text-yellow-300 animate-pixel-blink">ONLINE</span>
                </div>
              )}

              {/* Glass Tag Label */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-zinc-950/80 dark:bg-black/60 backdrop-blur-md border border-white/10 text-white font-mono text-[10px] leading-tight flex items-center justify-between shadow-lg">
                <div className="flex flex-col">
                  <span className={`font-bold text-xs ${is80sVibe ? "font-mono text-cyan-300" : ""}`}>
                    Atharv Sinha
                  </span>
                </div>
                <span
                  className="h-2 w-2 rounded-full pulse-indicator"
                  style={{ backgroundColor: getPersonaColor() }}
                ></span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
