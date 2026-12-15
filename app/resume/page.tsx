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
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 md:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-ink-soft transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            atharv.life
          </Link>
          <h1 className="hidden font-display text-lg font-semibold text-ink sm:block">
            {profile.name} <span className="font-sans text-sm font-normal text-ink-soft">· Resume</span>
          </h1>
          <div className="flex items-center gap-2">
            <a
              href={RESUME_PDF}
              download="Atharv_Sinha_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.15em] text-ink transition-colors hover:border-ink hover:bg-snow"
            >
              <Download className="h-3.5 w-3.5" aria-hidden />
              PDF
            </a>
            <a
              href={MAILTO}
              className="rounded-full bg-ink px-4 py-1.5 font-mono text-xs uppercase tracking-[0.15em] text-snow transition-colors hover:bg-lagoon-deep"
            >
              Email me
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-0 py-0 md:px-8 md:py-8">
        <object
          data={`${RESUME_PDF}#view=FitH`}
          type="application/pdf"
          aria-label={`${profile.name} resume (PDF)`}
          className="min-h-[calc(100vh-4rem)] w-full flex-1 bg-snow md:min-h-[calc(100vh-8rem)] md:rounded-sm md:border md:border-ink/15 md:shadow-xl"
        >
          <div className="mx-auto max-w-md px-6 py-24 text-center">
            <p className="font-display text-2xl text-ink">Your browser can&apos;t show the PDF here.</p>
            <a
              href={RESUME_PDF}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-snow"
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
