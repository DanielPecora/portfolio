import type { CSSProperties } from "react";
import type { Dictionary } from "@/content";
import { experience, projectAnchor, type YearMonth } from "@/data/portfolio";
import { TechChip } from "@/components/ui/TechChip";
import { TraceSection } from "@/components/ui/TraceSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Dict = Dictionary["experience"];

const monthIndex = ({ year, month }: YearMonth) => year * 12 + (month - 1);

function formatDate(date: YearMonth, dict: Dict) {
  return `${dict.months[date.month - 1]} ${date.year}`;
}

function Node({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute -left-[30px] top-1.5 size-3 rounded-full border-2 sm:-left-[38px] ${active ? "border-accent bg-accent" : "border-line-strong bg-bg"}`}
    />
  );
}

export function Experience({
  dict,
  work,
  node,
}: {
  dict: Dict;
  work: Dictionary["work"];
  node: Dictionary["nodes"]["experience"];
}) {
  // Evaluated at build/revalidation time; durations count both end months.
  const today = new Date();
  const nowIndex = monthIndex({
    year: today.getFullYear(),
    month: today.getMonth() + 1,
  });

  return (
    <TraceSection id="trayectoria" labelledBy="experience-title" node={node}>
      <div className="flex flex-col gap-7">
      <SectionHeading id="experience-title">{dict.title}</SectionHeading>
      <ol className="ml-1.5 list-none border-l border-line pl-6 sm:pl-8">
        {experience.map(({ id, company, start, end, freelance, rejoined, projects, stack, url }) => {
          const role = dict.roles[id];
          const current = end === null;
          const months =
            (end ? monthIndex(end) : nowIndex) - monthIndex(start) + 1;
          return (
            <li
              key={id}
              data-reveal
              style={{ "--i": 0 } as CSSProperties}
              className="relative pb-10"
            >
              <Node active={current} />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-lg font-semibold">
                  {role.title} · {company}
                </h3>
                {current ? (
                  <span className="rounded-full border border-accent px-2.5 py-0.5 text-xs font-medium text-accent">
                    {dict.now}
                  </span>
                ) : null}
                {freelance ? (
                  <span className="rounded-full border border-line-strong px-2.5 py-0.5 text-xs text-muted">
                    {dict.freelance}
                  </span>
                ) : null}
                {rejoined ? (
                  <span className="rounded-full border border-line-strong px-2.5 py-0.5 text-xs text-muted">
                    {dict.rejoined}
                  </span>
                ) : null}
              </div>
              <p className="mt-1 font-mono text-[13px] text-subtle">
                {formatDate(start, dict)} — {end ? formatDate(end, dict) : dict.present}{" "}
                · {dict.duration(months)} · {dict.remote}
              </p>
              <p className="mt-3 leading-relaxed">{role.scope}</p>
              <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">
                {stack.map((techId) => (
                  <TechChip key={techId} id={techId} />
                ))}
              </ul>
              {url ? (
                <p className="mt-2 flex flex-wrap items-center gap-x-3 text-sm">
                  <span className="text-subtle">{dict.siteLabel}</span>
                  <a
                    href={url.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center font-medium text-accent hover:text-accent-hover"
                  >
                    {url.label} <span aria-hidden="true">&nbsp;↗</span>
                  </a>
                </p>
              ) : null}
              {projects ? (
                <p className="mt-2 flex flex-wrap items-center gap-x-3 text-sm">
                  <span className="text-subtle">{dict.projectsLabel}</span>
                  {projects.map((projectId) => (
                    <a
                      key={projectId}
                      href={"#" + projectAnchor(projectId)}
                      className="inline-flex min-h-11 items-center font-medium text-accent hover:text-accent-hover"
                    >
                      {work.items[projectId].name}
                    </a>
                  ))}
                </p>
              ) : null}
            </li>
          );
        })}
        <li
          data-reveal
          style={{ "--i": 0 } as CSSProperties}
          className="relative"
        >
          <Node active={false} />
          <p className="font-mono text-sm text-muted">{dict.firstCommit}</p>
        </li>
      </ol>
      <div className="grid gap-6 border-t border-line pt-7 sm:grid-cols-2">
        <div data-reveal style={{ "--i": 0 } as CSSProperties}>
          <h3 className="font-mono text-[13px] text-subtle">
            {dict.education.label}
          </h3>
          <p className="mt-2 font-semibold">{dict.education.program}</p>
          <p className="text-sm text-muted">{dict.education.institution}</p>
          <p className="mt-1 font-mono text-[13px] text-subtle">
            {dict.education.period}
          </p>
        </div>
        <div data-reveal style={{ "--i": 0 } as CSSProperties}>
          <h3 className="font-mono text-[13px] text-subtle">
            {dict.languages.label}
          </h3>
          <ul className="mt-2 list-none p-0">
            {dict.languages.items.map(({ name, level }) => (
              <li key={name}>
                <span className="font-semibold">{name}</span>{" "}
                <span className="text-sm text-muted">({level})</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      </div>
    </TraceSection>
  );
}
