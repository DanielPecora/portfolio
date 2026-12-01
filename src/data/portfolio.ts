// Language-independent content data. Translatable copy lives in src/content/.

import type { TechId } from "./tech";

/** Layers of the request path, in order. Used by project pills and the hero trace. */
export const layerIds = ["frontend", "api", "data", "infra", "ci"] as const;
export type Layer = (typeof layerIds)[number];

export type ProjectId =
  | "miagendita"
  | "cualpinta"
  | "ketocontrol"
  | "fytestudios"
  | "zatored"
  | "fytefans";

export type Project = {
  id: ProjectId;
  /** Public site, when one exists. */
  url?: { href: string; label: string };
  /** Optional screenshot in `public/`; the card renders without an image area when absent. */
  image?: { src: string; width: number; height: number };
  /** Rendered as the large card at the top of the grid. */
  featured?: boolean;
  stack: TechId[];
  /** Layers of the request path this project touched. */
  layers: Layer[];
};

/** Anchor id of a project card, shared by the card and the timeline links. */
export const projectAnchor = (id: ProjectId) => "proyecto-" + id;

export const projects: Project[] = [
  {
    id: "miagendita",
    url: { href: "https://miagendita.online", label: "miagendita.online" },
    featured: true,
    image: { src: "/projects/miagendita.png", width: 1200, height: 630 },
    stack: ["nextjs", "supabase", "twilio", "mercadopago"],
    layers: ["frontend", "data", "infra"],
  },
  {
    id: "cualpinta",
    url: { href: "https://www.cualpinta.com", label: "cualpinta.com" },
    image: { src: "/projects/cualpinta.png", width: 2400, height: 1260 },
    stack: ["nextjs", "nestjs", "supabase", "expo"],
    layers: ["frontend", "api", "data"],
  },
  {
    id: "ketocontrol",
    url: {
      href: "https://github.com/DanielPecora/KetoControl",
      label: "github.com/DanielPecora/KetoControl",
    },
    stack: ["nextjs", "typescript", "supabase", "tailwind"],
    layers: ["frontend", "data"],
  },
  {
    id: "fytestudios",
    url: { href: "https://www.fytestudios.com", label: "fytestudios.com" },
    stack: ["nextjs", "prisma", "supabase", "aws", "storybook"],
    layers: ["frontend", "data", "infra", "ci"],
  },
  { id: "zatored", stack: ["mcp", "postgresql"], layers: ["api", "data"] },
  {
    id: "fytefans",
    stack: ["s3", "mediaconvert", "cloudfront"],
    layers: ["frontend", "infra"],
  },
];

export type StatId = "weight" | "commits" | "products" | "since";

export const stats: { id: StatId; value: string; highlight?: boolean }[] = [
  { id: "weight", value: "−77%", highlight: true },
  { id: "commits", value: "750+" },
  { id: "products", value: "3" },
  { id: "since", value: "2021" },
];

export type ExperienceId =
  | "zato"
  | "challenpay-fullstack"
  | "challenpay-web"
  | "cfa";

export type YearMonth = { year: number; month: number }; // month: 1-12

export const experience: {
  id: ExperienceId;
  company: string;
  start: YearMonth;
  /** null means "present". */
  end: YearMonth | null;
  /** Shows the "Freelance" tag. */
  freelance?: boolean;
  /** Shows the "rejoined the team" tag. */
  rejoined?: boolean;
  /** Projects built in this role; rendered as in-page links to their cards. */
  projects?: ProjectId[];
  stack: TechId[];
  /** Public site built or owned in this role. */
  url?: { href: string; label: string };
}[] = [
  {
    id: "zato",
    company: "Zato Devs",
    start: { year: 2026, month: 2 },
    end: null,
    projects: ["miagendita", "cualpinta", "zatored"],
    stack: ["nextjs", "nestjs", "supabase", "twilio", "mercadopago", "playwright"],
  },
  {
    id: "challenpay-fullstack",
    company: "ChallenPay",
    start: { year: 2025, month: 10 },
    end: null,
    freelance: true,
    rejoined: true,
    projects: ["fytestudios", "fytefans"],
    stack: ["nextjs", "prisma", "supabase", "aws", "storybook"],
  },
  {
    id: "challenpay-web",
    company: "ChallenPay",
    start: { year: 2022, month: 3 },
    end: { year: 2023, month: 3 },
    freelance: true,
    url: { href: "https://www.challenpay.com", label: "challenpay.com" },
    stack: ["react", "rest"],
  },
  {
    id: "cfa",
    company: "CFA Agency",
    start: { year: 2021, month: 12 },
    end: { year: 2022, month: 10 },
    url: { href: "https://cfaprod.com", label: "cfaprod.com" },
    stack: ["gatsby", "react", "tailwind"],
  },
];

export const processSteps = [
  "unit",
  "storybook",
  "e2e",
  "a11y",
  "size",
] as const;
export type ProcessStepId = (typeof processSteps)[number];

/** Lanes of the stack section, in request order. */
export type StackLaneId = "frontend" | "api" | "data" | "infra" | "quality";

export const stackLanes: { id: StackLaneId; techs: TechId[] }[] = [
  { id: "frontend", techs: ["react", "nextjs", "typescript", "tailwind", "gatsby", "expo"] },
  { id: "api", techs: ["nodejs", "nestjs", "rest", "mcp"] },
  { id: "data", techs: ["postgresql", "supabase", "prisma"] },
  { id: "infra", techs: ["vercel", "aws", "s3", "mediaconvert", "cloudfront", "twilio", "mercadopago", "docker"] },
  { id: "quality", techs: ["jest", "vitest", "playwright", "storybook"] },
];

/**
 * Rows of the hero "trace" card. Techs come from the registry; span is a
 * decorative waterfall bar (offset and width, in percent of the track).
 */
export const heroTrace: {
  layer: Layer;
  techs: TechId[];
  offset: number;
  width: number;
  color: "accent" | "lang-2" | "lang-3" | "lang-4" | "ok";
}[] = [
  { layer: "frontend", techs: ["nextjs", "react", "typescript"], offset: 0, width: 100, color: "accent" },
  { layer: "api", techs: ["nestjs", "nodejs"], offset: 14, width: 66, color: "lang-2" },
  { layer: "data", techs: ["postgresql", "supabase"], offset: 32, width: 44, color: "lang-3" },
  { layer: "infra", techs: ["vercel", "aws"], offset: 52, width: 30, color: "lang-4" },
  { layer: "ci", techs: [], offset: 68, width: 32, color: "ok" },
];
