import type { Metadata } from "next";
import { Download } from "lucide-react";
import Nav from "../../components/nav";
import SkipLink from "../../components/skip-link";
import { MAILTO, RESUME_PDF, plain, profile } from "../../lib/content";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}, ${profile.title}. ${plain(profile.summary)} ${profile.location} (${profile.timezone}).`,
  alternates: { canonical: "/resume" },
  openGraph: {
    type: "profile",
    url: "/resume",
    title: `Resume | ${profile.name}, ${profile.title}`,
    description: profile.description,
    images: "/opengraph-image.jpg",
  },
};

export default function ResumePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <Nav />
      <main id="main" className="shell flex flex-1 flex-col pb-8 pt-8 md:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <h1 className="wide text-[clamp(1.9rem,3.2vw,2.75rem)] leading-none">Resume</h1>
          <div className="flex flex-wrap gap-3">
            <a
              href={RESUME_PDF}
              download="Atharv_Sinha_Resume.pdf"
              className="btn btn-solid"
            >
              <Download className="h-4 w-4" aria-hidden />
              Download PDF
            </a>
            <a href={MAILTO} className="btn btn-line">
              Email me
            </a>
          </div>
        </div>
        <object
          data={`${RESUME_PDF}#view=FitH`}
          type="application/pdf"
          aria-label={`${profile.name} resume (PDF)`}
          className="mt-8 min-h-[85vh] w-full flex-1 border border-line"
        >
          <p className="px-6 py-16 text-lg text-soft">
            Your browser can’t show the PDF here. Use the download button above.
          </p>
        </object>
      </main>
    </div>
  );
}
