"use client";

import { useRef } from "react";

// A click anywhere on the row opens the job, through the row's own link.
// Dragging selects text instead, and a click on a selection only clears it.
export default function JobRow({ id, className, children }: { id: string; className: string; children: React.ReactNode }) {
  const pressed = useRef({ x: 0, y: 0, selected: false });
  return (
    <li
      id={id}
      className={className}
      onPointerDown={(e) => {
        const selection = getSelection();
        const selected = !!selection && !selection.isCollapsed && e.currentTarget.contains(selection.anchorNode);
        pressed.current = { x: e.clientX, y: e.clientY, selected };
      }}
      // Middle click: a new tab, like a link, and no autoscroll on Windows
      onMouseDown={(e) => {
        if (e.button === 1 && e.target instanceof Element && !e.target.closest("a")) e.preventDefault();
      }}
      onAuxClick={(e) => {
        if (e.button !== 1 || (e.target instanceof Element && e.target.closest("a"))) return;
        const link = e.currentTarget.querySelector("a");
        if (link) window.open(link.href, "_blank", "noopener");
      }}
      onClick={(e) => {
        if (e.target instanceof Element && e.target.closest("a")) return;
        if (pressed.current.selected) return;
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
