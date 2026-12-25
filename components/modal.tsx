"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { X } from "lucide-react";

// Closes with the button, Esc, a click outside, or the browser's Back.
// Not a native <dialog>: that would sit above the glass pointer and hide it.
export default function Modal({ labelledBy, children }: { labelledBy: string; children: React.ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const scroller = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const pressedOutside = useRef(false);

  // Once only: a second Back would leave the page underneath
  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    router.back();
  }, [router]);

  useEffect(() => {
    const page = document.getElementById("page");
    const root = document.documentElement;
    const opener = document.activeElement;
    const gap = window.innerWidth - root.clientWidth;
    if (page) page.inert = true;
    root.style.overflow = "hidden";
    document.body.style.paddingRight = `${gap}px`;
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      if (page) page.inert = false;
      root.style.overflow = "";
      document.body.style.paddingRight = "";
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [close]);

  // Opening a job, or moving to the next one, starts at its top
  useEffect(() => {
    scroller.current?.scrollTo(0, 0);
    // The part that scrolls, so the arrow and Page keys work straight away
    scroller.current?.focus({ preventScroll: true });
  }, [path]);

  return (
    <div
      className="scrim fixed inset-0 z-[60] flex items-end justify-center bg-black/55 pt-12 backdrop-blur-md md:items-center md:p-8"
      // Dragging a text selection out of the sheet ends in a click here too
      onPointerDown={(e) => {
        pressedOutside.current = e.target === e.currentTarget;
      }}
      onClick={(e) => e.target === e.currentTarget && pressedOutside.current && close()}
    >
      <div
        role="dialog"
        aria-modal
        aria-labelledby={labelledBy}
        className="sheet relative w-full max-w-[60rem] overflow-hidden bg-page shadow-2xl"
      >
        <div
          ref={scroller}
          tabIndex={-1}
          className="outline-none max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain md:max-h-[calc(100dvh-4rem)]"
        >
          {/* Inside the part that scrolls, so it is the first Tab stop */}
          <div className="sticky top-4 z-10 h-0 md:top-6">
            <button
              type="button"
              onClick={close}
              className="btn absolute right-4 top-0 [--base:#17181b] [--fill:#ffffff] [--on-base:#ffffff] [--on-fill:#17181b] md:right-6"
            >
              Close
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
