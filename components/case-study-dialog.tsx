"use client";

import { useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";

// Renders a native <dialog>. The content is passed from the server, so it is
// in the HTML for search engines even while the dialog is closed.
export default function CaseStudyDialog({
  company,
  title,
  children,
}: {
  company: string;
  title: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = `cs-${company.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-lagoon-deep underline decoration-lagoon/40 decoration-2 underline-offset-4 transition-colors hover:text-coral hover:decoration-coral"
      >
        The full story
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      </button>

      <dialog
        ref={ref}
        aria-labelledby={titleId}
        className="case-study"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div className="flex max-h-[min(88vh,920px)] flex-col overflow-hidden rounded-sm border border-ink/15 bg-snow shadow-2xl">
          <div className="flex items-start justify-between gap-4 border-b border-dashed border-ink/20 bg-paper px-6 py-5 md:px-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-coral">Case study</p>
              <h3 id={titleId} className="mt-1 font-display text-2xl font-semibold text-ink md:text-3xl">
                {company}
              </h3>
              <p className="mt-0.5 text-sm text-ink-soft">{title}</p>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close case study"
              className="rounded-full p-2 text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <div className="overflow-y-auto px-6 py-7 md:px-8">{children}</div>
        </div>
      </dialog>
    </>
  );
}
