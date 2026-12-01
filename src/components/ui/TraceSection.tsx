import type { ReactNode } from "react";

/**
 * A main section laid out as a trace row: [gutter node | content]. The vertical
 * line itself is drawn by the `.trace` wrapper in globals.css. Under ~820px the
 * line is hidden and the node sits inline above the content.
 */
export function TraceSection({
  id,
  labelledBy,
  node,
  tone = "accent",
  children,
}: {
  id?: string;
  labelledBy: string;
  node: { label: string; sub: string };
  tone?: "accent" | "ok";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className="trace-row grid grid-cols-1 gap-y-6 py-14 min-[821px]:grid-cols-[150px_minmax(0,1fr)] min-[821px]:gap-x-12 min-[821px]:py-20"
    >
      <div
        aria-hidden="true"
        className="flex items-center gap-2.5 min-[821px]:sticky min-[821px]:top-24 min-[821px]:items-start min-[821px]:self-start"
      >
        <span
          data-tone={tone}
          className="trace-dot size-4 shrink-0 rounded-full border-2"
        />
        {/* Labels sit to the right of the line, never on top of it. */}
        <span className="flex items-center gap-2.5 min-[821px]:flex-col min-[821px]:items-start min-[821px]:gap-1">
          <span data-tone={tone} className="trace-label font-mono text-xs">
            {node.label}
          </span>
          <span className="font-mono text-[11px] text-subtle">{node.sub}</span>
        </span>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
