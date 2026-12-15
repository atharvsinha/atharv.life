import { contractGroup, contractRoles, fullTimeRoles, type CaseStudy, type Role } from "../lib/content";
import CaseStudyDialog from "./case-study-dialog";
import { SectionHeading } from "./decor";

function toDate(ym: string) {
  return `${ym}-01`;
}

function CaseStudyBody({ cs }: { cs: CaseStudy }) {
  const h = "font-display text-lg text-ink";
  return (
    <div className="space-y-7 text-[16px] leading-relaxed text-ink">
      <section>
        <h4 className={h}>Context</h4>
        <p className="mt-1.5">{cs.context}</p>
      </section>
      {cs.problem && (
        <section>
          <h4 className={h}>The problem</h4>
          <p className="mt-1.5">{cs.problem}</p>
        </section>
      )}
      <section>
        <h4 className={h}>What I did</h4>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-ink-faint">
          {cs.actions.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>
      {cs.incident && (
        <section>
          <h4 className={h}>{cs.incident.title}</h4>
          <p className="mt-1.5">{cs.incident.body}</p>
        </section>
      )}
      <section>
        <h4 className={h}>Results</h4>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-ink-faint">
          {cs.results.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Period({ role, withLocation }: { role: Role; withLocation: boolean }) {
  const [from, to] = role.period.split(" – ");
  return (
    <p className="text-sm text-ink-faint">
      <time dateTime={toDate(role.start)}>{from}</time>
      {" – "}
      {role.end ? <time dateTime={toDate(role.end)}>{to}</time> : "present"}
      {withLocation && `, ${role.location}`}
    </p>
  );
}

function RoleEntry({ role, nested = false }: { role: Role; nested?: boolean }) {
  return (
    <article aria-labelledby={`role-${role.id}`} className="grid gap-4 py-10 md:grid-cols-[200px_1fr] md:gap-10">
      <div>
        <p className="font-display text-[2.4rem] leading-none text-ink">
          <span className="stroke-under">{role.highlight.value}</span>
        </p>
        <p className="mt-3 max-w-[14rem] text-sm text-ink-soft">{role.highlight.label}</p>
      </div>

      <div>
        <h3 id={`role-${role.id}`} className="font-display text-2xl text-ink md:text-[1.7rem]">
          {role.company}
        </h3>
        <p className="mt-1 text-base text-ink">{role.role}</p>
        <Period role={role} withLocation={!nested} />
        <p className="mt-4 text-base italic text-ink-soft">{role.about}</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-ink marker:text-ink-faint">
          {role.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink-faint">
          <span className="sr-only">Stack: </span>
          {role.stack.join(", ")}
        </p>
        {role.caseStudy && (
          <div className="mt-4">
            <CaseStudyDialog company={role.company} title={`${role.role}, ${role.period}`}>
              <CaseStudyBody cs={role.caseStudy} />
            </CaseStudyDialog>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Experience() {
  return (
    <section aria-labelledby="experience" className="sec-experience px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="experience"
          title="Experience"
          intro="Since mid-2024 I've worked as an independent contractor with US and UK startups. Before that, full-time roles in insurtech, digital identity and edtech."
        />

        <div className="border-t border-rule">
          <div className="pt-10">
            <h3 className="font-display text-2xl text-ink md:text-3xl">{contractGroup.title}</h3>
            <p className="mt-1 text-sm text-ink-faint">
              <time dateTime={toDate(contractGroup.start)}>Jun 2024</time> – present, {contractGroup.location.toLowerCase()}.{" "}
              {contractGroup.about}
            </p>
          </div>
          <div className="divide-y divide-rule md:ml-10 md:border-l md:border-rule md:pl-10">
            {contractRoles.map((r) => (
              <RoleEntry key={r.id} role={r} nested />
            ))}
          </div>
        </div>

        <div className="divide-y divide-rule border-t border-rule">
          {fullTimeRoles.map((r) => (
            <RoleEntry key={r.id} role={r} />
          ))}
        </div>
      </div>
    </section>
  );
}
