import type { CSSProperties } from "react";
import { brandHoverColor, tech, type TechId } from "@/data/tech";
import { TechIcon } from "./TechIcon";

/** Small chip (icon + visible label) used in project cards and the timeline. */
export function TechChip({ id }: { id: TechId }) {
  const brand = brandHoverColor(id);
  return (
    <li
      style={brand ? ({ "--brand": brand } as CSSProperties) : undefined}
      className="group/tech inline-flex items-center gap-1.5 rounded-md border border-line-strong px-2 py-0.5 font-mono text-xs text-muted"
    >
      <TechIcon id={id} />
      {tech[id].name}
    </li>
  );
}

/** Larger tile used in the Stack section; `index` staggers its reveal. */
export function TechTile({ id, index = 0 }: { id: TechId; index?: number }) {
  const brand = brandHoverColor(id);
  return (
    <li
      data-reveal
      style={
        { "--i": index, ...(brand ? { "--brand": brand } : {}) } as CSSProperties
      }
      className="group/tech flex min-h-14 items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-medium text-fg"
    >
      <span className="flex text-muted">
        <TechIcon id={id} size={24} />
      </span>
      {tech[id].name}
    </li>
  );
}
