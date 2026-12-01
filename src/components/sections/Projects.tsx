import type { Dictionary } from "@/content";
import { projects } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TraceSection } from "@/components/ui/TraceSection";
import { ProjectCard } from "./ProjectCard";

export function Projects({
  dict,
  node,
  layers,
}: {
  dict: Dictionary["work"];
  node: Dictionary["nodes"]["work"];
  layers: Dictionary["layers"];
}) {
  return (
    <TraceSection id="trabajo" labelledBy="work-title" node={node}>
      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-2">
          <SectionHeading id="work-title">{dict.title}</SectionHeading>
          <p className="text-muted">{dict.lead}</p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              dict={dict}
              layers={layers}
              index={index}
            />
          ))}
        </div>
      </div>
    </TraceSection>
  );
}
