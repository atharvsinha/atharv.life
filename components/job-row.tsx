"use client";

import { useRef } from "react";

// A click anywhere on the row opens the job, through the row's own link.
// Dragging selects text instead.
export default function JobRow({ id, className, children }: { id: string; className: string; children: React.ReactNode }) {
  const pressed = useRef({ x: 0, y: 0 });
  return (
    <li
      id={id}
      className={className}
      onPointerDown={(e) => {
        pressed.current = { x: e.clientX, y: e.clientY };
      }}
      onClick={(e) => {
        if (e.target instanceof Element && e.target.closest("a")) return;
        if (Math.hypot(e.clientX - pressed.current.x, e.clientY - pressed.current.y) > 4) return;
        const link = e.currentTarget.querySelector("a");
        if (!link) return;
        // Closing the job puts focus back here
        link.focus({ preventScroll: true });
        const { metaKey, ctrlKey, shiftKey } = e;
        link.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, metaKey, ctrlKey, shiftKey }));
      }}
    >
      {children}
    </li>
  );
}
