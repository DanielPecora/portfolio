import type {
  ExperienceId,
  Layer,
  ProcessStepId,
  ProjectId,
  StackLaneId,
  StatId,
} from "@/data/portfolio";

export type TraceNodeId =
  | "hero"
  | "work"
  | "stack"
  | "process"
  | "experience"
  | "contact";

export type Dictionary = {
  meta: { title: string; description: string };
  skipToContent: string;
  footer: string;
  /** Labels of the sticky nodes in the trace gutter. */
  nodes: Record<TraceNodeId, { label: string; sub: string }>;
  /** Names of the request layers (project pills, hero trace). */
  layers: Record<Layer, string>;
  header: {
    homeLabel: string;
    navLabel: string;
    work: string;
    stack: string;
    process: string;
    experience: string;
    contact: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    contactCta: string;
    cvCta: string;
    trace: {
      label: string;
      title: string;
      status: string;
      footer: string;
      ciSummary: string;
    };
    statsLabel: string;
    stats: Record<StatId, string>;
  };
  work: {
    title: string;
    lead: string;
    layersLabel: string;
    visit: string;
    imageAlt: (project: string) => string;
    labels: { problem: string; solution: string; result: string };
    items: Record<
      ProjectId,
      {
        name: string;
        /** Company and role, shown above the card title. */
        context: string;
      } & (
        | { story: { problem: string; solution: string; result: string } }
        | { description: string }
      )
    >;
  };
  stack: {
    title: string;
    lead: string;
    lanes: Record<StackLaneId, { name: string; hint: string }>;
  };
  process: {
    title: string;
    lead: string;
    steps: Record<ProcessStepId, string>;
    deploy: string;
    passed: string;
  };
  experience: {
    title: string;
    present: string;
    now: string;
    remote: string;
    rejoined: string;
    /** Employment-type tag shown on freelance roles. */
    freelance: string;
    siteLabel: string;
    projectsLabel: string;
    firstCommit: string;
    /** Twelve short month names, January first. */
    months: string[];
    /** Formats a number of months, e.g. 10 -> "10 meses". */
    duration: (months: number) => string;
    roles: Record<ExperienceId, { title: string; scope: string }>;
    education: {
      label: string;
      institution: string;
      program: string;
      period: string;
    };
    languages: {
      label: string;
      items: { name: string; level: string }[];
    };
  };
  contact: {
    title: string;
    lead: string;
    status: string;
    /** Accessible name of the static contact block. */
    directLabel: string;
    cards: {
      latestPost: string;
      postExcerpt: string;
      postCta: string;
      languagesLabel: string;
      availability: string;
      cvLabel: string;
      cvCta: string;
      marqueeLabel: string;
      pause: string;
      play: string;
      viewProfile: string;
      repos: (count: number) => string;
      githubFallback: string;
      linkedinTopicsLabel: string;
      linkedinTopics: string;
      emailLabel: string;
      emailCta: string;
      copy: string;
      copied: string;
    };
  };
  notFound: { title: string; back: string };
};
