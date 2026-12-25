"use client";

import { useEffect, useRef } from "react";
import { canRefract, lensFilter, lensHost } from "./use-lens";

const SIZE = 24; // matches .cursor-glass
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

const CLICKABLE = "a, button, summary, label, [role=button]";

// The box of the character at a point, or null when there is no text there.
// `near` also accepts the closest character on the line, for selections that
// run past the end of it.
function charAt(x: number, y: number, near = false) {
  let node: Node | undefined;
  let offset = 0;
  if (document.caretPositionFromPoint) {
    const caret = document.caretPositionFromPoint(x, y);
    node = caret?.offsetNode;
    offset = caret?.offset ?? 0;
  } else {
    const caret = document.caretRangeFromPoint?.(x, y);
    node = caret?.startContainer;
    offset = caret?.startOffset ?? 0;
  }
  if (!(node instanceof Text)) return null;
  const range = document.createRange();
  let closest: DOMRect | null = null;
  // The caret sits between two characters: try the one after, then before
  for (const i of [offset, offset - 1]) {
    if (i < 0 || i >= node.length) continue;
    range.setStart(node, i);
    range.setEnd(node, i + 1);
    const box = range.getBoundingClientRect();
    if (!box.width) continue;
    if (x >= box.left - 1 && x <= box.right + 1 && y >= box.top && y <= box.bottom) return box;
    closest ??= box;
  }
  return near ? closest : null;
}

// The mouse pointer: a small magnifying glass, a dot over anything clickable, a
// slim bar over text you can select, and a one-character block, like vim's,
// while you select it. Touch screens never see it, and the system pointer stays
// until the first mouse move.
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    // High-contrast themes drop the shadows this is drawn with: keep the system pointer
    if (window.matchMedia("(forced-colors: active)").matches) return;
    const root = document.documentElement;
    const stop = new AbortController();
    const on = { signal: stop.signal, passive: true };

    const show = (visible: boolean) => {
      el.toggleAttribute("data-on", visible);
      root.classList.toggle("glass-pointer", visible);
    };
    let selecting = false;
    const place = (x: number, y: number, target: Element | null) => {
      const link = !selecting && !!target?.closest(CLICKABLE);
      const box = link ? null : charAt(x, y, selecting);
      // A job row opens on a click, but its text can still be selected
      const clickable = link || (!box && !!target?.closest(".job"));
      if (selecting && box) {
        x = box.left + box.width / 2;
        y = box.top + box.height / 2;
      }
      if (box) {
        el.style.setProperty("--char-w", `${box.width}px`);
        el.style.setProperty("--char-h", `${box.height}px`);
      }
      el.dataset.mode = selecting ? "select" : clickable ? "dot" : box ? "text" : "glass";
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return show(false);
      const target = e.target instanceof Element ? e.target : null;
      // The release can go missing, for example into a context menu
      if (!(e.buttons & 1)) {
        selecting = false;
        el.toggleAttribute("data-down", false);
      }
      place(e.clientX, e.clientY, target);
      // The Spotify player and the PDF viewer keep their own pointer
      show(!target?.matches("iframe, object, embed"));
    };
    document.addEventListener("pointermove", move, on);
    document.addEventListener("pointerover", move, on);
    const press = (e: PointerEvent) => {
      selecting = e.pointerType === "mouse" && e.button === 0 && !e.ctrlKey && el.dataset.mode === "text";
      el.toggleAttribute("data-down", true);
      if (selecting) place(e.clientX, e.clientY, null);
    };
    const release = (e: MouseEvent) => {
      el.toggleAttribute("data-down", false);
      if (!selecting) return;
      selecting = false;
      place(e.clientX, e.clientY, e.target instanceof Element ? e.target : null);
    };
    document.addEventListener("pointerdown", press, on);
    document.addEventListener("pointerup", release, on);
    document.addEventListener("pointercancel", release, on);
    document.addEventListener("dragend", release, on);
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
