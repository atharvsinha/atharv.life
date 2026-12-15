import { contractGroup, contractRoles, fullTimeRoles, type CaseStudy, type Role } from "../lib/content";
import CaseStudyDialog from "./case-study-dialog";
import { BigStar, NightSky, SectionHeading, Swirl } from "./decor";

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

function Period({ role, withLocation }: { role: Role; withLocation: boolean }) {
  const [from, to] = role.period.split(" – ");
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint">
      <time dateTime={toDate(role.start)}>{from}</time>
      {" – "}
      {role.end ? <time dateTime={toDate(role.end)}>{to}</time> : <span className="text-lagoon-deep">Present</span>}
      {withLocation && <span className="block pt-0.5">{role.location}</span>}
    </p>
  );
}

function RoleEntry({ role, nested = false }: { role: Role; nested?: boolean }) {
  return (
    <article aria-labelledby={`role-${role.id}`} className="grid gap-5 md:grid-cols-[170px_1fr] md:gap-9">
      {/* Left rail: the headline number */}
      <div className="flex items-end gap-4 border-b border-dashed border-ink/15 pb-4 md:block md:border-b-0 md:border-r md:pb-0 md:pr-6">
        <div>
          <p className="bg-gradient-to-br from-lagoon-deep via-lagoon to-sun bg-clip-text font-display text-[2.6rem] font-semibold leading-none tracking-tight text-transparent">
            {role.highlight.value}
          </p>
          <p className="mt-2 max-w-[11rem] text-[13px] leading-snug text-ink-soft">{role.highlight.label}</p>
        </div>
        <div className="ml-auto md:ml-0 md:mt-5">
          <Period role={role} withLocation={!nested} />
        </div>
      </div>

      {/* Right: the story */}
      <div>
        <h3 id={`role-${role.id}`} className="font-display text-2xl font-semibold text-ink md:text-[1.7rem]">
          {role.company}
          <span className="block font-sans text-base font-normal text-ink-soft sm:inline"> · {role.role}</span>
        </h3>
        <p className="mt-1.5 italic text-ink-soft">{role.about}</p>
        <ul className="mt-4 space-y-2.5">
          {role.bullets.map((b) => (
            <li key={b} className="flex gap-3 text-[16px] leading-relaxed text-ink">
              <span aria-hidden className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rotate-45 bg-sun" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <ul aria-label="Stack" className="flex flex-wrap gap-1.5">
            {role.stack.map((s) => (
              <li
                key={s}
                className="rounded-full border border-ink/15 bg-paper/60 px-2.5 py-0.5 font-mono text-[11px] text-ink-soft"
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
      </div>
    </article>
  );
}

const card =
  "group/card relative overflow-hidden rounded-md border border-ink/12 bg-[var(--card-glass)] p-6 backdrop-blur-md transition-[transform,box-shadow] duration-300 shadow-[6px_6px_0_0_var(--card-offset)] hover:-translate-y-1 hover:shadow-[10px_10px_0_0_var(--card-offset)] md:p-9";

const accentBar =
  "pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-lagoon via-sun to-coral opacity-80";

export default function Experience() {
  return (
    <section aria-labelledby="experience" className="sec-experience relative overflow-hidden px-5 py-20 md:px-8 md:py-28">
      <NightSky
        stars={[
          { top: "3%", left: "86%", size: 64 },
          { top: "38%", left: "3%", size: 40 },
          { top: "70%", left: "93%", size: 48 },
        ]}
      />
      <Swirl className="night-only pointer-events-none absolute left-0 top-[18%] h-56 w-full opacity-70" />
      <Swirl className="night-only pointer-events-none absolute left-0 top-[62%] h-48 w-full -scale-x-100 opacity-50" />
      {/* Day: mist bands across the valley */}
      <div aria-hidden className="day-only pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-[22%] h-40 w-[70%] rounded-full bg-white/40 blur-3xl" />
        <div className="absolute right-[-10%] top-[58%] h-48 w-[60%] rounded-full bg-lagoon-pale/60 blur-3xl" />
      </div>

      <SectionHeading
        id="experience"
        label="Logbook"
        title="Experience"
        intro="Since mid-2024 I've worked as an independent contractor with US and UK startups. Before that, full-time roles in insurtech, digital identity and edtech."
      />

      <div className="relative mx-auto max-w-5xl space-y-10">
        {/* Contract work, grouped under one heading */}
        <div className={card}>
          <span aria-hidden className={accentBar} />
          <div className="flex flex-col gap-1 border-b border-dashed border-ink/20 pb-5 sm:flex-row sm:items-baseline sm:justify-between">
            <div className="flex items-center gap-3">
              <BigStar className="night-only h-8 w-8 shrink-0" />
              <h3 className="font-display text-2xl font-semibold text-pine md:text-[1.9rem]">{contractGroup.title}</h3>
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-ink-faint">
              <time dateTime={toDate(contractGroup.start)}>Jun 2024</time> –{" "}
              <span className="text-lagoon-deep">Present</span> · {contractGroup.location}
            </p>
          </div>
          <p className="mt-3 italic text-ink-soft">{contractGroup.about}</p>
          <div className="mt-8 divide-y divide-dashed divide-ink/15">
            {contractRoles.map((r) => (
              <div key={r.id} className="py-8 first:pt-0 last:pb-0">
                <RoleEntry role={r} nested />
              </div>
            ))}
          </div>
        </div>

        {fullTimeRoles.map((r) => (
          <div key={r.id} className={card}>
            <span aria-hidden className={accentBar} />
            <RoleEntry role={r} />
          </div>
        ))}
      </div>
    </section>
  );
}
