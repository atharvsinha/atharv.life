"use client";

import { useEffect, useRef } from "react";
import { canRefract, lensFilter, lensHost } from "./use-lens";

const SIZE = 36; // matches .cursor-glass
const FINE = 4; // map pixels per CSS pixel, so magnified letters keep smooth edges
const ZOOM = 1.3;

// Magnifies in the middle and eases back to normal at the rim, so the picture
// joins up with the page around it.
function magnifier() {
  const canvas = document.createElement("canvas");
  const n = SIZE * FINE;
  canvas.width = canvas.height = n;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const img = ctx.createImageData(n, n);
  const r = n / 2;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const px = (x + 0.5 - r) / r;
      const py = (y + 0.5 - r) / r;
      const pull = Math.max(1 - Math.hypot(px, py) ** 4, 0);
      const i = (y * n + x) * 4;
      img.data[i] = 128 - px * pull * 127;
      img.data[i + 1] = 128 - py * pull * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return { href: canvas.toDataURL(), scale: SIZE * (1 - 1 / ZOOM) };
}

// The mouse pointer as a magnifying glass. Touch screens never see it, and the
// system pointer stays until the first mouse move.
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    const stop = new AbortController();
    const on = { signal: stop.signal, passive: true };

    const show = (visible: boolean) => {
      el.toggleAttribute("data-on", visible);
      root.classList.toggle("glass-pointer", visible);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return show(false);
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      const target = e.target instanceof Element ? e.target : null;
      // The Spotify player and the PDF viewer keep their own pointer
      show(!target?.matches("iframe, object, embed"));
    };
    document.addEventListener("pointermove", move, on);
    document.addEventListener("pointerover", move, on);
    document.addEventListener("pointerdown", () => el.toggleAttribute("data-down", true), on);
    for (const type of ["pointerup", "pointercancel", "dragend"]) {
      document.addEventListener(type, () => el.toggleAttribute("data-down", false), on);
    }
    root.addEventListener("pointerleave", () => show(false), on);

    const map = canRefract() ? magnifier() : null;
    const host = map && lensHost();
    if (map && host) {
      void lensFilter("cursor-lens", map.href, SIZE, SIZE, map.scale, 0.25).then((filter) => {
        if (stop.signal.aborted) return;
        host.append(filter);
        el.style.setProperty("--lens", "url(#cursor-lens)");
      });
    }
    return () => {
      stop.abort();
      show(false);
      el.style.removeProperty("--lens");
      host?.remove();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="cursor">
      <div className="cursor-glass" />
    </div>
  );
}
