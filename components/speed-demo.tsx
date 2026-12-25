"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { speedDemo } from "../lib/content";

const { before, after } = speedDemo;
const total = before.seconds;

// Both bars grow at the same rate in real time, so their final lengths are
// also a true chart. The server renders the finished state; motion is extra.
export default function SpeedDemo() {
  const [elapsed, setElapsed] = useState(total);
  const frame = useRef(0);
  const root = useRef<HTMLElement>(null);

  const play = () => {
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(Math.max(now - start, 0) / 1000, total);
      setElapsed(t);
      if (t < total) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Play once, when it is actually on screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        play();
      },
      { threshold: 0.8 },
    );
    if (root.current) observer.observe(root.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <figure ref={root} aria-label={`${speedDemo.title}: ${before.seconds} seconds before, ${after.seconds} seconds after`}>
      <div aria-hidden>
        {[before, after].map((row) => {
          const t = Math.min(elapsed, row.seconds);
          const done = elapsed >= row.seconds;
          const isAfter = row === after;
          return (
            <div key={row.label} className="mb-3">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-soft">{row.label}</span>
                <span
                  className={`wide text-3xl leading-none tabular-nums transition-colors ${done ? "text-ink" : "text-soft"}`}
                >
                  {t.toFixed(1)}s
                </span>
              </div>
              <div className="mt-2 h-4 border-b border-line">
                <div
                  className={`h-full origin-left ${isAfter ? "bg-signal" : "bg-track"}`}
                  style={{ transform: `scaleX(${t / total})` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <figcaption className="flex items-center justify-between gap-4 text-[15px] text-soft">
        <span>{speedDemo.title}</span>
        <button
          type="button"
          onClick={play}
          className="relative z-10 inline-flex h-11 shrink-0 items-center gap-2 font-semibold text-ink hover:underline hover:underline-offset-4"
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
          Replay
        </button>
      </figcaption>
    </figure>
  );
}
