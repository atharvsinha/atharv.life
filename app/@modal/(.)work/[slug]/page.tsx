import { notFound } from "next/navigation";
import JobDetail, { findRole } from "../../../../components/job-detail";
import Modal from "../../../../components/modal";
import { allRoles } from "../../../../lib/content";

export function generateStaticParams() {
  return allRoles.map((r) => ({ slug: r.id }));
}

// /work/… opened from a link on the site: shown over the page you were on.
export default async function WorkModal({ params }: { params: Promise<{ slug: string }> }) {
  const role = findRole((await params).slug);
  if (!role) notFound();
  return (
    <Modal labelledBy="job-title">
      <JobDetail role={role} titleId="job-title" />
    </Modal>
  );
}
