"use client";

import { useState, type ReactNode } from "react";
import { PauseIcon, PlayIcon } from "./icons";

/**
 * Infinite CSS marquee. The track holds two copies of `children`; the second is
 * aria-hidden and inert so assistive tech and keyboard see each card once.
 * Pauses on hover, on focus-within, and via the toggle (WCAG 2.2.2). With
 * prefers-reduced-motion it becomes a static wrapping grid.
 */
export function Marquee({
  children,
  label,
  pauseLabel,
  playLabel,
}: {
  children: ReactNode;
  label: string;
  pauseLabel: string;
  playLabel: string;
}) {
  const [paused, setPaused] = useState(false);
  const half =
    "flex shrink-0 gap-4 pr-4 motion-reduce:flex-wrap motion-reduce:pr-0";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4">
        <p id="marquee-label" className="font-mono text-xs uppercase tracking-[0.12em] text-subtle">
          {label}
        </p>
        <button
          type="button"
          aria-pressed={paused}
          aria-label={paused ? playLabel : pauseLabel}
          onClick={() => setPaused((p) => !p)}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface-2 text-fg transition-colors hover:border-accent motion-reduce:hidden"
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
      </div>
      <div
        role="group"
        aria-labelledby="marquee-label"
        className="group overflow-hidden [contain:paint] [mask-image:linear-gradient(to_right,transparent,black_32px,black_calc(100%_-_32px),transparent)] motion-reduce:[mask-image:none]"
      >
        <div
          className={`flex w-max animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none ${paused ? "[animation-play-state:paused]" : ""}`}
        >
          <div className={half}>{children}</div>
          <div
            className={`${half} motion-reduce:hidden`}
            aria-hidden="true"
            inert
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
