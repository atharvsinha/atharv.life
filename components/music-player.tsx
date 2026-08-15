"use client";

import { useState, useEffect, type ComponentType } from "react";
import { Music, ExternalLink } from "lucide-react";
import { SpotifyIcon, AppleMusicIcon, YoutubeIcon } from "./icons";
import { play8BitClick, play8BitHover } from "../lib/audio";

type AudioTrack = {
  id: string;
  title: string;
  platform: "spotify" | "youtube" | "apple";
  embedUrl: string;
  height: number;
  icon: ComponentType<any>;
  accentClass: string;
  themeColor: string;
  tagline: string;
};

const tracks: AudioTrack[] = [
  {
    id: "spotify",
    title: "Slow September Breeze (Spotify)",
    platform: "spotify",
    embedUrl: "https://open.spotify.com/embed/track/7mltFXfytq3DLrOVo4FgUY?utm_source=generator&theme=0",
    height: 352,
    icon: SpotifyIcon,
    accentClass: "text-emerald-500 hover:text-emerald-600 border-emerald-500/20 bg-emerald-500/5",
    themeColor: "#1db954",
    tagline: "Stream my original indie-folk ambient music on Spotify",
  },
  {
    id: "youtube",
    title: "Indie Session & Visuals (YouTube)",
    platform: "youtube",
    embedUrl: "https://www.youtube.com/embed/xwflFXBKjSw?modestbranding=1&rel=0",
    height: 352,
    icon: YoutubeIcon,
    accentClass: "text-red-500 hover:text-red-600 border-red-500/20 bg-red-500/5",
    themeColor: "#ff0000",
    tagline: "Watch live streams & recordings on YouTube",
  },
  {
    id: "apple",
    title: "Slow September Breeze (Apple Music)",
    platform: "apple",
    embedUrl: "https://embed.music.apple.com/in/album/slow-september-breeze-single/1842677108",
    height: 352,
    icon: AppleMusicIcon,
    accentClass: "text-rose-500 hover:text-rose-600 border-rose-500/20 bg-rose-500/5",
    themeColor: "#fc3c44",
    tagline: "Listen on Apple Music — available on all Apple devices",
  },
];

export default function MusicPlayer() {
  const [activeTrack, setActiveTrack] = useState<AudioTrack>(tracks[0]);
  const [is80sVibe, setIs80sVibe] = useState(false);

  useEffect(() => {
    const checkVibe = () => {
      setIs80sVibe(document.documentElement.classList.contains("vibe-80s"));
    };
    checkVibe();

    const observer = new MutationObserver(checkVibe);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const directLinks = [
    {
      name: "Spotify",
      url: "https://open.spotify.com/track/7mltFXfytq3DLrOVo4FgUY?si=ad43f92a039c4aee",
      icon: SpotifyIcon,
      color: "hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 border-emerald-500/10",
    },
    {
      name: "Apple Music",
      url: "https://music.apple.com/in/album/slow-september-breeze-single/1842677108",
      icon: AppleMusicIcon,
      color: "hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400 border-rose-500/10",
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/watch?v=xwflFXBKjSw",
      icon: YoutubeIcon,
      color: "hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 border-red-500/10",
    },
  ];

  return (
    <section id="music" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-zinc-400 dark:bg-zinc-700"></span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                {is80sVibe ? "Indie Music" : "Indie Music"}
              </span>
            </div>
            <h2 className={`text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 ${
              is80sVibe ? "font-mono text-2xl md:text-3xl lg:text-4xl text-pink-700 dark:text-cyan-400 uppercase tracking-wider" : ""
            }`}>
              Music
            </h2>
            <p className="mt-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
              I like to write music about things I see, thoughts I have, stories I've lived on my travels, and emotions I'm trying to suppress or express. Explore my debut single, <strong>"Slow September Breeze"</strong>, across major streaming platforms.
            </p>
          </div>

          <div className={`inline-flex p-1 ${
            is80sVibe
              ? "border-2 border-zinc-900 dark:border-cyan-400 bg-zinc-100 dark:bg-zinc-900 shadow-[3px_3px_0px_#121218]"
              : "rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/80"
          }`}>
            {tracks.map((track) => {
              const TrackIcon = track.icon;
              const isActive = activeTrack.id === track.id;
              return (
                <button
                  key={track.id}
                  onClick={() => {
                    if (is80sVibe) play8BitClick();
                    setActiveTrack(track);
                  }}
                  onMouseEnter={() => is80sVibe && play8BitHover()}
                  className={`px-3 py-1.5 text-xs font-mono font-semibold tracking-tight transition-all flex items-center gap-1.5 cursor-pointer ${
                    is80sVibe
                      ? isActive
                        ? "bg-pink-600 text-white dark:bg-cyan-400 dark:text-black font-bold"
                        : "text-zinc-700 dark:text-zinc-400 hover:text-black dark:hover:text-white"
                      : isActive
                      ? "rounded-lg bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs"
                      : "rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100"
                  }`}
                >
                  <TrackIcon className="h-3.5 w-3.5" />
                  {track.platform.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Studio Player Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Active Player Embed */}
          <div className={`md:col-span-7 p-6 md:p-8 flex flex-col justify-between min-h-[380px] transition-colors duration-600 ${
            is80sVibe
              ? "pixel-card bg-white dark:bg-[#131625] border-3 border-zinc-900 dark:border-cyan-400 shadow-[5px_5px_0px_#121218] dark:shadow-[5px_5px_0px_#00f0ff] crt-scanlines"
              : "rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/40 dark:bg-[#0f0f11]/40 backdrop-blur-xs"
          }`}>
            <div className="flex items-center justify-between w-full mb-4">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                Now Playing
              </span>
              <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 ${
                is80sVibe
                  ? "bg-pink-600 text-white border border-black"
                  : "rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
              }`}>
                ACTIVE STREAM
              </span>
            </div>

            <div className="relative w-full overflow-hidden bg-black/40 border border-zinc-700 flex-1 flex items-center justify-center min-h-[280px]">
              <iframe
                src={activeTrack.embedUrl}
                width="100%"
                height={activeTrack.height}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture; gyroscope"
                className="block transition-all"
                style={{ border: 0 }}
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Right Column: Artist Details */}
          <div className={`md:col-span-5 p-6 md:p-8 flex flex-col justify-between transition-colors duration-600 gap-6 ${
            is80sVibe
              ? "pixel-card bg-white dark:bg-[#131625] border-3 border-zinc-900 dark:border-cyan-400 shadow-[5px_5px_0px_#121218] dark:shadow-[5px_5px_0px_#00f0ff] crt-scanlines"
              : "rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/40 dark:bg-[#0f0f11]/40 backdrop-blur-xs"
          }`}>
            <div>
              <div className="flex items-center gap-2 mb-4 text-zinc-500">
                <Music className="h-4 w-4" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                  Artist Profile
                </span>
              </div>

              <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 leading-tight mb-3">
                Published Indie Releases
              </h3>

              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-normal">
                Writing heartfelt indie-ambient tracks and releasing original singles across major global networks. Listen directly on your preferred streaming service.
              </p>
            </div>

            <div className="space-y-4">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                Direct Platform Streaming
              </span>

              <div className="flex flex-col gap-2.5">
                {directLinks.map((link) => {
                  const LinkIcon = link.icon;
                  return (
                    <button
                      key={link.name}
                      onClick={() => {
                        if (is80sVibe) play8BitClick();
                        window.open(link.url, "_blank", "noopener,noreferrer");
                      }}
                      onMouseEnter={() => is80sVibe && play8BitHover()}
                      className={`flex items-center justify-between py-3 px-4 text-xs font-mono font-semibold transition-all group cursor-pointer ${
                        is80sVibe
                          ? "border-2 border-zinc-900 dark:border-cyan-400 bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-cyan-400 shadow-[3px_3px_0px_#121218]"
                          : `rounded-xl border border-zinc-200 dark:border-zinc-800 ${link.color}`
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <LinkIcon className="h-4 w-4" />
                        <span>Listen on {link.name}</span>
                      </div>
                      <ExternalLink className="h-3.5 w-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
