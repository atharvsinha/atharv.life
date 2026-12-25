import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Footer from "../../../components/footer";
import JobDetail, { findRole, findWork } from "../../../components/job-detail";
import Nav from "../../../components/nav";
import SkipLink from "../../../components/skip-link";
import { allRoles } from "../../../lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return allRoles.map((r) => ({ slug: r.id }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const role = findRole(slug);
  if (!role) return {};
  const title = role.caseStudy ? `${role.company} case study` : `${role.role}, ${role.company}`;
  const description = findWork(slug)?.summary ?? role.about;
  const url = `/work/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    // Only the case studies have enough on them to stand alone in search
    ...(role.caseStudy ? {} : { robots: { index: false, follow: true } }),
    openGraph: { type: "article", url, title: `${title} | Atharv Sinha`, description, images: "/opengraph-image.jpg" },
  };
}

// The full page, for anyone who opens the link directly.
export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const role = findRole((await params).slug);
  if (!role) notFound();

  return (
    <>
      <SkipLink />
      <Nav />
      <main id="main" className="mx-auto max-w-[62rem] px-4 pb-24 pt-8 md:pb-32">
        <h1 className="sr-only">
          {role.role}, {role.company}
        </h1>
        <Link href="/#experience" className="btn btn-line mb-6">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          All experience
        </Link>
        <div className="overflow-hidden shadow-[var(--mat-shadow)]">
          <JobDetail role={role} />
        </div>
      </main>
      <Footer />
    </>
  );
}
