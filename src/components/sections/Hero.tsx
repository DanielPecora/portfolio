import type { CSSProperties } from "react";
import type { Dictionary } from "@/content";
import { siteConfig } from "@/config/site";
import { stats } from "@/data/portfolio";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { StatCard } from "@/components/ui/StatCard";
import { TraceSection } from "@/components/ui/TraceSection";
import { HeroTrace } from "./HeroTrace";

export function Hero({
  dict,
  node,
  layers,
}: {
  dict: Dictionary["hero"];
  node: Dictionary["nodes"]["hero"];
  layers: Dictionary["layers"];
}) {
  return (
    <TraceSection labelledBy="hero-title" node={node}>
      <div className="relative flex flex-col gap-12">
        {/* Static decorative glow behind the hero. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-4 -top-32 -z-10 h-[520px] bg-[radial-gradient(50%_60%_at_72%_30%,rgb(139_108_255/0.16),transparent_70%)]"
        />
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          <div className="flex min-w-0 flex-col gap-6">
            <p
              data-reveal
              className="font-mono text-[13px] text-muted"
            >
              {dict.eyebrow}
            </p>
            <h1
              id="hero-title"
              data-reveal
              style={{ "--i": 1 } as CSSProperties}
              className="text-4xl font-bold leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-[56px]"
            >
              {dict.title}
            </h1>
            <p
              data-reveal
              style={{ "--i": 2 } as CSSProperties}
              className="max-w-[560px] text-lg leading-relaxed text-muted"
            >
              {dict.lead}
            </p>
            <div
              data-reveal
              style={{ "--i": 3 } as CSSProperties}
              className="flex flex-wrap gap-3"
            >
              <ButtonLink href="#contacto" variant="primary">
                {dict.contactCta}
              </ButtonLink>
              {siteConfig.cvUrl ? (
                <ButtonLink href={siteConfig.cvUrl} download>
                  {dict.cvCta}
                </ButtonLink>
              ) : null}
            </div>
          </div>
          <HeroTrace dict={dict.trace} layers={layers} />
        </div>
        <dl
          aria-label={dict.statsLabel}
          className="grid min-w-0 grid-cols-2 gap-3 md:grid-cols-4 md:gap-4"
        >
          {stats.map(({ id, value, highlight }, i) => (
            <StatCard
              key={id}
              value={value}
              label={dict.stats[id]}
              highlight={highlight}
              index={i}
            />
          ))}
        </dl>
      </div>
    </TraceSection>
  );
}
