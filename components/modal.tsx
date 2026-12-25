"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { X } from "lucide-react";

// Closes with the button, Esc, a click outside, or the browser's Back.
// Not a native <dialog>: that would sit above the glass pointer and hide it.
export default function Modal({ labelledBy, children }: { labelledBy: string; children: React.ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = document.getElementById("page");
    const root = document.documentElement;
    const opener = document.activeElement;
    const gap = window.innerWidth - root.clientWidth;
    if (page) page.inert = true;
    root.style.overflow = "hidden";
    document.body.style.paddingRight = `${gap}px`;
    const key = (e: KeyboardEvent) => e.key === "Escape" && router.back();
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      if (page) page.inert = false;
      root.style.overflow = "";
      document.body.style.paddingRight = "";
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [router]);

  // Opening a job, or moving to the next one, starts at its top
  useEffect(() => {
    panel.current?.scrollTo(0, 0);
    panel.current?.focus({ preventScroll: true });
  }, [path]);

  return (
    <div
      className="scrim fixed inset-0 z-[60] flex items-end justify-center bg-black/55 pt-12 backdrop-blur-md md:items-center md:p-8"
      onClick={(e) => e.target === e.currentTarget && router.back()}
    >
      <div className="sheet relative w-full max-w-[60rem] overflow-hidden bg-page shadow-2xl">
        <button
          type="button"
          onClick={() => router.back()}
          className="btn absolute right-4 top-4 z-10 [--base:#17181b] [--fill:#ffffff] [--on-base:#ffffff] [--on-fill:#17181b] md:right-6 md:top-6"
        >
          Close
          <X className="h-4 w-4" aria-hidden />
        </button>
        <div
          ref={panel}
          role="dialog"
          aria-modal
          aria-labelledby={labelledBy}
          tabIndex={-1}
          className="max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-contain outline-none md:max-h-[calc(100dvh-4rem)]"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
