import type { CSSProperties } from "react";
import type { Dictionary } from "@/content";
import { heroTrace } from "@/data/portfolio";
import { tech } from "@/data/tech";

const barColor = {
  accent: "bg-accent",
  "lang-2": "bg-lang-2",
  "lang-3": "bg-lang-3",
  "lang-4": "bg-lang-4",
  ok: "bg-ok",
} as const;

const idx = (i: number) => ({ "--i": i }) as CSSProperties;

/** Decorative "trace · GET /" card: rows appear one after another, status last. */
export function HeroTrace({
  dict,
  layers,
}: {
  dict: Dictionary["hero"]["trace"];
  layers: Dictionary["layers"];
}) {
  return (
    <figure
      aria-label={dict.label}
      className="m-0 overflow-hidden rounded-2xl border border-line bg-surface"
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-xs text-subtle">
        <span>{dict.title}</span>
        <span data-reveal style={idx(heroTrace.length + 1)} className="text-ok">
          {dict.status}
        </span>
      </div>
      <div className="flex flex-col gap-3.5 px-4 py-5 font-mono text-[13px]">
        {heroTrace.map((row, i) => (
          <div
            key={row.layer}
            data-reveal
            style={idx(i)}
            className="grid grid-cols-[72px_minmax(0,1fr)_72px] items-center gap-3 sm:grid-cols-[88px_minmax(0,1fr)_72px]"
          >
            <span className="text-accent">{layers[row.layer]}</span>
            <span className="truncate text-muted">
              {row.techs.length > 0
                ? row.techs.map((id) => tech[id].name).join(" · ")
                : dict.ciSummary}
            </span>
            <span
              aria-hidden="true"
              className="relative block h-1.5 w-[72px] rounded-[3px] bg-line-strong"
            >
              <span
                className={`absolute inset-y-0 rounded-[3px] ${barColor[row.color]}`}
                style={{
                  left: `${row.offset}%`,
                  width: `${Math.min(row.width, 100 - row.offset)}%`,
                }}
              />
            </span>
          </div>
        ))}
        <div
          data-reveal
          style={idx(heroTrace.length + 1)}
          className="border-t border-dashed border-line-strong pt-3.5 text-ok"
        >
          {dict.footer}
        </div>
      </div>
    </figure>
  );
}
