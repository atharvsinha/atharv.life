import { contractGroup, contractRoles, fullTimeRoles, type CaseStudy, type Role } from "../lib/content";
import CaseStudyDialog from "./case-study-dialog";
import { SectionHeading } from "./decor";

function toDate(ym: string) {
  return `${ym}-01`;
}

function CaseStudyBody({ cs }: { cs: CaseStudy }) {
  const h = "font-mono text-[11px] uppercase tracking-[0.25em] text-lagoon-deep";
  return (
    <div className="space-y-7 text-[15px] leading-relaxed text-ink">
      <section>
        <h4 className={h}>Context</h4>
        <p className="mt-2">{cs.context}</p>
      </section>
      {cs.problem && (
        <section>
          <h4 className={h}>The problem</h4>
          <p className="mt-2">{cs.problem}</p>
        </section>
      )}
      <section>
        <h4 className={h}>What I did</h4>
        <ul className="mt-2 space-y-2">
          {cs.actions.map((a) => (
            <li key={a} className="flex gap-3">
              <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rotate-45 bg-sun" />
              <span>{a}</span>
            </li>
          ))}
        </ul>
      </section>
      {cs.incident && (
        <section className="border-l-4 border-coral bg-paper px-4 py-3">
          <h4 className={`${h} text-coral`}>{cs.incident.title}</h4>
          <p className="mt-1.5">{cs.incident.body}</p>
        </section>
      )}
      <section>
        <h4 className={h}>Results</h4>
        <ul className="mt-2 space-y-2">
          {cs.results.map((r) => (
            <li key={r} className="flex gap-3 font-medium">
              <span aria-hidden className="text-lagoon">✓</span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function RoleEntry({ role, nested = false }: { role: Role; nested?: boolean }) {
  return (
    <article
      aria-labelledby={`role-${role.id}`}
      className={`relative ${nested ? "pl-6 md:pl-8" : ""}`}
    >
      {nested && (
        <span aria-hidden className="absolute left-0 top-2.5 h-2.5 w-2.5 rounded-full border-2 border-lagoon bg-paper" />
      )}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h3 id={`role-${role.id}`} className="font-display text-2xl font-semibold text-ink">
          {role.company}
          <span className="font-sans text-base font-normal text-ink-soft"> · {role.role}</span>
        </h3>
        <p className="shrink-0 font-mono text-xs uppercase tracking-[0.15em] text-ink-faint">
          <time dateTime={toDate(role.start)}>{role.period.split(" – ")[0]}</time>
          {" – "}
          {role.end ? <time dateTime={toDate(role.end)}>{role.period.split(" – ")[1]}</time> : "Present"}
          {nested ? "" : ` · ${role.location}`}
        </p>
      </div>
      <p className="mt-1.5 italic text-ink-soft">{role.about}</p>
      <ul className="mt-4 space-y-2.5">
        {role.bullets.map((b) => (
          <li key={b} className="flex gap-3 text-[16px] leading-relaxed text-ink">
            <span aria-hidden className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rotate-45 bg-sun" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <ul aria-label="Stack" className="flex flex-wrap gap-1.5">
          {role.stack.map((s) => (
            <li
              key={s}
              className="rounded-sm border border-ink/15 bg-snow/70 px-2 py-0.5 font-mono text-[11px] text-ink-soft"
            >
              {s}
            </li>
          ))}
        </ul>
        {role.caseStudy && (
          <CaseStudyDialog company={role.company} title={`${role.role} · ${role.period}`}>
            <CaseStudyBody cs={role.caseStudy} />
          </CaseStudyDialog>
        )}
      </div>
    </article>
  );
}

export default function Experience() {
  return (
    <section aria-labelledby="experience" className="px-5 py-20 md:px-8 md:py-28">
      <SectionHeading
        id="experience"
        label="Logbook"
        title="Experience"
        intro="Since mid-2024 I've worked as an independent contractor with US and UK startups. Before that, full-time roles in insurtech, digital identity and edtech."
      />

      <div className="mx-auto max-w-4xl space-y-8">
        {/* Contract work, grouped under one heading */}
        <div className="rounded-sm border border-ink/15 bg-snow/60 p-6 shadow-[6px_6px_0_0_var(--color-sand)] md:p-9">
          <div className="flex flex-col gap-1 border-b border-dashed border-ink/20 pb-5 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-2xl font-semibold text-pine md:text-[1.7rem]">{contractGroup.title}</h3>
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-ink-faint">
              <time dateTime={toDate(contractGroup.start)}>Jun 2024</time> – Present · {contractGroup.location}
            </p>
          </div>
          <p className="mt-3 italic text-ink-soft">{contractGroup.about}</p>
          <div className="relative mt-8 space-y-10 border-l border-dashed border-lagoon/50 pl-0">
            {contractRoles.map((r) => (
              <div key={r.id} className="-ml-[5px]">
                <RoleEntry role={r} nested />
              </div>
            ))}
          </div>
        </div>

        {fullTimeRoles.map((r) => (
          <div
            key={r.id}
            className="rounded-sm border border-ink/15 bg-snow/60 p-6 shadow-[6px_6px_0_0_var(--color-sand)] md:p-9"
          >
            <RoleEntry role={r} />
          </div>
        ))}
      </div>
    </section>
  );
}
