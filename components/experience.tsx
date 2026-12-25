import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { contractGroup, contractRoles, fullTimeRoles, type Role } from "../lib/content";
import { h2 } from "./sections";

// The whole row opens the job over the page (app/@modal).
function Job({ role }: { role: Role }) {
  return (
    <li id={role.id} className="border-b border-line">
      <Link
        href={`/work/${role.id}`}
        scroll={false}
        className="job group grid gap-x-8 gap-y-4 py-6 md:grid-cols-[1fr_14rem_auto] md:items-center md:py-7"
      >
        <span>
          <span className="wide block text-[1.75rem] leading-none md:text-[2.1rem]">{role.company}</span>
          <span className="mt-2.5 block text-lg leading-snug text-ink">{role.role}</span>
          <span className="block text-soft">{role.period}</span>
        </span>
        <span>
          <span className="wide block text-2xl leading-none">{role.highlight.value}</span>
          <span className="mt-1.5 block leading-snug text-soft">{role.highlight.label}</span>
        </span>
        <ArrowRight
          aria-hidden
          strokeWidth={2.25}
          className="hidden h-7 w-7 transition-transform duration-300 group-hover:translate-x-1.5 md:block"
        />
      </Link>
    </li>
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
    </section>
  );
}
