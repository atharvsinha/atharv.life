"use client";

import { useRef } from "react";
import { X } from "lucide-react";

// A native <dialog>. The content is rendered on the server, so it is in the
// HTML for search engines even while the dialog is closed.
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
        className="cursor-pointer text-base font-medium text-link underline decoration-1 underline-offset-[3px] hover:decoration-2"
      >
        Read the {company} case study
      </button>

      <dialog
        ref={ref}
        aria-labelledby={titleId}
        className="case-study"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div className="glass-thick flex max-h-[min(88vh,920px)] flex-col overflow-hidden rounded-2xl">
          <div className="flex items-start justify-between gap-4 border-b border-rule px-6 pb-5 pt-6 md:px-8">
            <div>
              <h3 id={titleId} className="font-display text-3xl text-ink">
                {company}
              </h3>
              <p className="mt-1 text-sm text-ink-soft">{title}</p>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close case study"
              className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full text-ink-soft hover:bg-ink/10 hover:text-ink"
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
