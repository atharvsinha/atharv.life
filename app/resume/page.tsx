import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { MAILTO, RESUME_PDF, profile } from "../../lib/content";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}, ${profile.title}. ${profile.summary} ${profile.location} (${profile.timezone}).`,
  alternates: { canonical: "/resume" },
  openGraph: {
    type: "profile",
    url: "/resume",
    title: `Resume | ${profile.name}, ${profile.title}`,
    description: profile.description,
  },
};

export default function ResumePage() {
  return (
    <div className="sec-skills flex min-h-screen flex-col">
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-4">
        <div className="glass pointer-events-auto flex w-full max-w-5xl items-center justify-between gap-3 rounded-full py-1.5 pl-5 pr-1.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[15px] text-ink-soft hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to atharv.life
          </Link>
          <h1 className="hidden font-display text-xl text-ink sm:block">{profile.name}, resume</h1>
          <div className="flex items-center gap-2">
            <a
              href={RESUME_PDF}
              download="Atharv_Sinha_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[15px] text-ink-soft hover:text-ink"
            >
              <Download className="h-4 w-4" aria-hidden />
              Download PDF
            </a>
            <a
              href={MAILTO}
              className="rounded-full bg-action px-4 py-2 text-[15px] font-semibold text-on-action hover:opacity-90"
            >
              Email me
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-0 pb-0 pt-20 md:px-8 md:pb-8 md:pt-24">
        <object
          data={`${RESUME_PDF}#view=FitH`}
          type="application/pdf"
          aria-label={`${profile.name} resume (PDF)`}
          className="min-h-[calc(100vh-4rem)] w-full flex-1 bg-surface md:min-h-[calc(100vh-8rem)] md:rounded-lg md:border md:border-rule"
        >
          <div className="mx-auto max-w-md px-6 py-24 text-center">
            <p className="font-display text-2xl text-ink">Your browser can&apos;t show the PDF here.</p>
            <a
              href={RESUME_PDF}
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-action px-6 py-3 text-base font-semibold text-on-action"
            >
              <Download className="h-4 w-4" aria-hidden />
              Download the resume
            </a>
          </div>
        </object>
      </main>
    </div>
  );
}
