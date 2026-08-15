"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, Download, Sun, Moon, Loader2, FileText, Gamepad2 } from "lucide-react";
import { play8BitClick } from "../../lib/audio";

export default function ResumePage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [vibe, setVibe] = useState<"80s" | "modern">("modern");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    const isModern = document.documentElement.classList.contains("vibe-modern");

    setTheme(isLight ? "light" : "dark");
    setVibe(isModern ? "modern" : "80s");

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    if (vibe === "80s") play8BitClick();
    if (theme === "dark") {
      setTheme("light");
      localStorage.setItem("theme", "light");
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    } else {
      setTheme("dark");
      localStorage.setItem("theme", "dark");
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    }
  };

  const toggleVibe = () => {
    play8BitClick();
    if (vibe === "80s") {
      setVibe("modern");
      localStorage.setItem("vibe", "modern");
      document.documentElement.classList.add("vibe-modern");
      document.documentElement.classList.remove("vibe-80s");
    } else {
      setVibe("80s");
      localStorage.setItem("vibe", "80s");
      document.documentElement.classList.add("vibe-80s");
      document.documentElement.classList.remove("vibe-modern");
    }
  };

  const pdfUrl = encodeURI("/Atharv_Sinha_Resume.pdf");

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-[#030306] transition-colors duration-500 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-100 pointer-events-none z-0"></div>

      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 border-b py-3 shadow-xs transition-all ${
        vibe === "80s"
          ? "bg-[#ffffff]/95 dark:bg-[#0b0d17]/95 border-zinc-900 dark:border-cyan-400/50 crt-scanlines"
          : "border-zinc-200/50 dark:border-zinc-800/50 bg-white/80 dark:bg-[#09090b]/80 backdrop-blur-md"
      }`}>
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Back Button */}
          <Link
            href="/"
            onClick={() => vibe === "80s" && play8BitClick()}
            className={`flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider font-bold transition-all cursor-pointer ${
              vibe === "80s"
                ? "font-mono text-zinc-900 dark:text-cyan-400 border-2 border-zinc-900 dark:border-cyan-400 px-2.5 py-1 bg-zinc-100 dark:bg-black shadow-[2px_2px_0px_#121218]"
                : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50 px-3 py-1.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900/60"
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
            {vibe === "80s" ? "< PORTFOLIO" : "Portfolio"}
          </Link>

          {/* Title */}
          <div className={`hidden sm:flex items-center gap-2 text-xs font-mono text-zinc-800 dark:text-zinc-400 font-semibold px-3 py-1.5 ${
            vibe === "80s"
              ? "font-mono text-purple-900 dark:text-yellow-300 border border-zinc-900 dark:border-yellow-400/40 bg-zinc-100 dark:bg-zinc-900"
              : "bg-zinc-100 dark:bg-zinc-900/60 rounded-full border border-zinc-200/40 dark:border-zinc-800/40"
          }`}>
            <FileText className="h-3.5 w-3.5 text-pink-600 dark:text-brand-text" />
            <span>Atharv_Sinha_Resume.pdf</span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleVibe}
              className={`p-2 transition-all cursor-pointer ${
                vibe === "80s"
                  ? "border-2 border-zinc-900 dark:border-cyan-400 bg-pink-500/20 dark:bg-cyan-400/20 text-pink-700 dark:text-cyan-400 shadow-[2px_2px_0px_#121218]"
                  : "rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
              }`}
              title="Toggle vibe"
            >
              <Gamepad2 className="h-4 w-4" />
            </button>

            <a
              href={pdfUrl}
              download="Atharv_Sinha_Resume.pdf"
              onClick={() => vibe === "80s" && play8BitClick()}
              className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold transition-all shadow-xs cursor-pointer ${
                vibe === "80s"
                  ? "font-mono bg-pink-600 text-white border-2 border-zinc-900 shadow-[2px_2px_0px_#121218]"
                  : "rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/40 text-zinc-700 dark:text-zinc-300"
              }`}
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden xs:inline">Download</span>
            </a>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="h-[calc(100vh-61px)] mt-[61px] flex flex-col relative z-10 w-full overflow-hidden">
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-50 dark:bg-[#030306] z-20 transition-opacity duration-300">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-brand-text dark:text-brand-text" />
              <span className="text-sm font-mono text-zinc-500 dark:text-zinc-400 animate-pulse">
                Initializing Document Viewer...
              </span>
            </div>
          </div>
        )}

        <div className="w-full h-full max-w-6xl mx-auto p-0 md:p-4 flex flex-col">
          <div className={`w-full flex-1 bg-white dark:bg-zinc-900 overflow-hidden relative ${
            vibe === "80s" ? "border-4 border-zinc-900 dark:border-cyan-400 shadow-[6px_6px_0px_#121218]" : "md:rounded-2xl md:border md:border-zinc-200/50 md:dark:border-zinc-800/80 md:shadow-xl"
          }`}>
            <iframe
              src={`${pdfUrl}#toolbar=1`}
              className="absolute inset-0 w-full h-full border-0"
              onLoad={() => setIsLoading(false)}
              title="Atharv Sinha Resume"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
