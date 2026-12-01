import type { CSSProperties } from "react";

export function StatCard({
  value,
  label,
  highlight = false,
  index = 0,
}: {
  value: string;
  label: string;
  highlight?: boolean;
  /** Position in its group, used for the staggered reveal. */
  index?: number;
}) {
  // DOM order is term then description; the value is shown on top visually.
  return (
    <div
      data-reveal
      style={{ "--i": index } as CSSProperties}
      className="flex flex-col-reverse justify-end gap-1.5 rounded-[14px] border border-line bg-surface p-5"
    >
      <dt className="text-[13px] text-muted">{label}</dt>
      <dd
        className={`font-mono text-3xl font-semibold tracking-[-0.02em] sm:text-4xl ${highlight ? "text-accent" : ""}`}
      >
        {value}
      </dd>
    </div>
  );
}
