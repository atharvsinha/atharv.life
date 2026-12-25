import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { allRoles, prettyUrl, selectedWork, type Role } from "../lib/content";
import Rich from "./rich";

export const findRole = (slug: string) => allRoles.find((r) => r.id === slug);
export const findWork = (slug: string) => selectedWork.find((w) => w.href === `/work/${slug}`);

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line py-7 md:grid-cols-[11rem_1fr] md:gap-8 md:py-8">
      <h3 className="text-lg font-semibold leading-snug">{title}</h3>
      <div className="text-lg leading-relaxed text-soft">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3.5">
      {items.map((item) => (
        <li key={item}>
          <Rich>{item}</Rich>
        </li>
      ))}
    </ul>
  );
}

// One job in full. Shown over the home page (app/@modal) and as its own page
// (app/work/[slug]) when someone opens the link directly.
export default function JobDetail({ role, titleId }: { role: Role; titleId?: string }) {
  const work = findWork(role.id);
  const cs = role.caseStudy;
  const next = allRoles[(allRoles.indexOf(role) + 1) % allRoles.length];

  return (
    <article>
      <header className="bg-signal px-6 pb-8 pt-7 text-coal md:px-10 md:pb-10 md:pt-9">
        <h2 id={titleId} className="pr-28 text-xl font-semibold leading-snug">
          {role.company}
          <span className="block text-lg font-normal">{role.role}</span>
        </h2>
        <p className="wide mt-8 text-[clamp(2.1rem,6.6vw,4.25rem)] leading-none">{work?.result ?? role.highlight.value}</p>
        <p className="mt-3 text-lg">{work?.measure ?? role.highlight.label}</p>
        {work && <p className="text-lg font-semibold">{work.also}</p>}
      </header>

      <div className="px-6 pb-8 md:px-10">
        <dl className="grid gap-x-10 gap-y-4 py-7 sm:grid-cols-2 md:grid-cols-[auto_auto_1fr] md:py-8">
          {[
            ["When", role.period],
            ["Where", role.location],
            ["Built with", role.stack.join(", ")],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-semibold">{k}</dt>
              <dd className="text-soft">{v}</dd>
            </div>
          ))}
        </dl>

        <Block title="The product">{cs?.context ?? role.about}</Block>
        {cs?.problem && <Block title="The problem">{cs.problem}</Block>}
        {cs?.decisions && (
          <Block title="The calls I made">
            <List items={cs.decisions} />
          </Block>
        )}
        <Block title={cs?.decisions ? "What I built" : "What I did"}>
          <List items={cs?.actions ?? role.bullets ?? []} />
        </Block>
        {cs?.incident && <Block title={cs.incident.title}>{cs.incident.body}</Block>}
        {cs && (
          <Block title="What changed">
            <div className="font-semibold text-ink">
              <List items={cs.results} />
            </div>
          </Block>
        )}

        <div className="flex flex-wrap justify-between gap-3 border-t border-line pt-7">
          {role.url && (
            <a href={role.url} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              {prettyUrl(role.url)}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          )}
          {/* In the modal, Back should return to the page underneath, not the last job */}
          <Link href={`/work/${next.id}`} replace={!!titleId} scroll={false} className="btn btn-solid ml-auto">
            Next: {next.company}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
