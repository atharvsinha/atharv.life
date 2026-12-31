import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { contractGroup, contractRoles, fullTimeRoles, projects, type Role } from "../lib/content";
import JobRow from "./job-row";
import { h2 } from "./sections";

// A click anywhere on the row opens the job over the page (app/@modal); dragging
// selects its text.
function Job({ role }: { role: Role }) {
  const href = `/work/${role.id}`;
  return (
    <JobRow
      id={role.id}
      className="job group grid gap-x-8 gap-y-4 border-b border-line py-6 md:grid-cols-[1fr_14rem_auto] md:items-center md:py-7"
    >
      <div>
        <h4 className="wide text-[1.75rem] leading-none md:text-[2.1rem]">
          <Link href={href} scroll={false}>
            {role.company}
          </Link>
        </h4>
        <p className="mt-2.5 text-lg leading-snug text-ink">{role.role}</p>
        <p className="text-soft">{role.period}</p>
      </div>
      <div>
        <p className="wide text-2xl leading-none">{role.highlight.value}</p>
        <p className="mt-1.5 leading-snug text-soft">{role.highlight.label}</p>
      </div>
      <Link
        href={href}
        scroll={false}
        aria-label={`See details: ${role.company}`}
        className="inline-flex min-h-11 items-center gap-2 justify-self-start font-semibold"
      >
        See details
        <ArrowRight aria-hidden className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </JobRow>
  );
}

function Group({ title, note, roles }: { title: string; note: string; roles: Role[] }) {
  return (
    <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-[15rem_1fr] lg:gap-12">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-soft">{note}</p>
      </div>
      <ul className="border-t-2 border-ink">
        {roles.map((r) => (
          <Job key={r.id} role={r} />
        ))}
      </ul>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="shell pb-24 md:pb-36">
      <h2 id="experience-title" className={h2}>
        Experience
      </h2>
      <Group title="Contract" note={contractGroup.period} roles={contractRoles} />
      <Group title="Full-time" note="Jan 2021 – Jun 2024" roles={fullTimeRoles} />
      <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-[15rem_1fr] lg:gap-12">
        <h3 className="text-xl font-semibold">Projects</h3>
        <ul className="border-t-2 border-ink">
          {projects.map((p) => (
            <li key={p.name} className="border-b border-line py-6 md:py-7">
              <h4 className="wide text-[1.75rem] leading-none md:text-[2.1rem]">{p.name}</h4>
              <p className="mt-2.5 text-lg leading-snug text-ink">{p.kind}</p>
              <p className="mt-1 text-soft">{p.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
