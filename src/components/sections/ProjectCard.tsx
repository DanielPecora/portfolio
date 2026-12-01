import Image from "next/image";
import type { CSSProperties } from "react";
import { LayerPills } from "@/components/ui/LayerPills";
import { TechChip } from "@/components/ui/TechChip";
import type { Dictionary } from "@/content";
import { projectAnchor, type Project } from "@/data/portfolio";

export function ProjectCard({
  project,
  dict,
  layers,
  index = 0,
}: {
  project: Project;
  dict: Dictionary["work"];
  layers: Dictionary["layers"];
  /** Position in the grid, used for the staggered reveal. */
  index?: number;
}) {
  const item = dict.items[project.id];
  const { featured, image, url } = project;

  return (
    <article
      id={projectAnchor(project.id)}
      data-reveal
      style={{ "--i": index } as CSSProperties}
      className={`flex scroll-mt-6 flex-col overflow-hidden rounded-[18px] border border-line bg-surface ${featured ? "md:col-span-2" : ""}`}
    >
      {image ? (
        <div
          className="relative w-full bg-surface-3"
          style={{ aspectRatio: `${image.width} / ${image.height}` }}
        >
          <Image
            src={image.src}
            alt={dict.imageAlt(item.name)}
            fill
            sizes="(min-width: 1120px) 700px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="font-mono text-xs text-subtle">{item.context}</p>
        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
          <h3
            className={`font-semibold ${featured ? "text-2xl" : "text-[22px]"}`}
          >
            {item.name}
          </h3>
          {url ? (
            <a
              href={url.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-sm text-accent hover:text-accent-hover"
            >
              {url.label} <span aria-hidden="true">&nbsp;↗</span>
            </a>
          ) : null}
        </div>
        {"story" in item ? (
          <dl className="flex flex-col gap-3 text-sm leading-relaxed">
            {(["problem", "solution", "result"] as const).map((key) => (
              <div key={key} className="flex flex-col gap-0.5">
                <dt className="font-mono text-xs text-accent">
                  {dict.labels[key]}
                </dt>
                <dd className="text-muted">{item.story[key]}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-sm leading-relaxed text-muted">
            {item.description}
          </p>
        )}
        <LayerPills
          active={project.layers}
          names={layers}
          label={dict.layersLabel}
        />
        <ul className="mt-auto flex list-none flex-wrap gap-2 p-0 pt-1">
          {project.stack.map((techId) => (
            <TechChip key={techId} id={techId} />
          ))}
        </ul>
      </div>
    </article>
  );
}
