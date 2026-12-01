import type { CSSProperties } from "react";
import type { Dictionary } from "@/content";
import { processSteps } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TraceSection } from "@/components/ui/TraceSection";

const idx = (i: number) => ({ "--i": i }) as CSSProperties;

export function Process({
  dict,
  node,
}: {
  dict: Dictionary["process"];
  node: Dictionary["nodes"]["process"];
}) {
  return (
    <TraceSection id="proceso" labelledBy="process-title" node={node}>
      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-2">
          <SectionHeading id="process-title">{dict.title}</SectionHeading>
          <p className="max-w-[640px] leading-relaxed text-muted">{dict.lead}</p>
        </div>
        <ol className="m-0 grid list-none grid-cols-1 gap-3 p-0 font-mono text-sm min-[480px]:grid-cols-2 xl:grid-cols-3">
          {processSteps.map((step, i) => (
            <li
              key={step}
              data-reveal
              style={idx(i)}
              className="flex min-h-14 items-center gap-2.5 rounded-xl border border-line bg-surface p-4"
            >
              <span aria-hidden="true" className="text-ok">
                ✓
              </span>
              {dict.steps[step]}
              <span className="sr-only"> · {dict.passed}</span>
            </li>
          ))}
          <li
            data-reveal
            style={idx(processSteps.length)}
            className="flex min-h-14 items-center gap-2.5 rounded-xl border border-ok/40 bg-ok/10 p-4 text-ok"
          >
            <span aria-hidden="true">→</span>
            {dict.deploy}
          </li>
        </ol>
      </div>
    </TraceSection>
  );
}
