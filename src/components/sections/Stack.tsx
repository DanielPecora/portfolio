import type { Dictionary } from "@/content";
import { stackLanes } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechTile } from "@/components/ui/TechChip";
import { TraceSection } from "@/components/ui/TraceSection";

export function Stack({
  dict,
  node,
}: {
  dict: Dictionary["stack"];
  node: Dictionary["nodes"]["stack"];
}) {
  return (
    <TraceSection id="stack" labelledBy="stack-title" node={node}>
      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-2">
          <SectionHeading id="stack-title">{dict.title}</SectionHeading>
          <p className="text-muted">{dict.lead}</p>
        </div>
        <ol className="m-0 flex list-none flex-col overflow-hidden rounded-2xl border border-line bg-surface p-0">
          {stackLanes.map(({ id, techs }, laneIndex) => (
            <li
              key={id}
              className="grid grid-cols-1 gap-4 border-b border-line px-5 py-5 last:border-b-0 md:grid-cols-[200px_minmax(0,1fr)] md:gap-6 md:px-6"
            >
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[13px] text-accent">
                  {String(laneIndex + 1).padStart(2, "0")} · {dict.lanes[id].name}
                </span>
                <span className="text-[13px] text-subtle">
                  {dict.lanes[id].hint}
                </span>
              </div>
              <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 min-[420px]:grid-cols-2 lg:grid-cols-3">
                {techs.map((techId, i) => (
                  <TechTile key={techId} id={techId} index={i} />
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </TraceSection>
  );
}
