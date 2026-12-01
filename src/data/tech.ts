import {
  siDocker,
  siExpo,
  siGatsby,
  siJest,
  siMercadopago,
  siModelcontextprotocol,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siStorybook,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVitest,
  type SimpleIcon,
} from "simple-icons";

/**
 * Single source of truth for every technology named on the site.
 * `icon` is absent when simple-icons has no logo (Twilio, Playwright, AWS
 * services, REST): those render as a text label only, never an invented logo.
 */
type TechEntry = { name: string; icon?: SimpleIcon };

const defs = {
  react: { name: "React", icon: siReact },
  nextjs: { name: "Next.js", icon: siNextdotjs },
  typescript: { name: "TypeScript", icon: siTypescript },
  tailwind: { name: "Tailwind CSS", icon: siTailwindcss },
  gatsby: { name: "Gatsby", icon: siGatsby },
  expo: { name: "Expo", icon: siExpo },
  nodejs: { name: "Node.js", icon: siNodedotjs },
  nestjs: { name: "NestJS", icon: siNestjs },
  rest: { name: "REST" },
  prisma: { name: "Prisma", icon: siPrisma },
  supabase: { name: "Supabase", icon: siSupabase },
  postgresql: { name: "PostgreSQL", icon: siPostgresql },
  playwright: { name: "Playwright" },
  jest: { name: "Jest", icon: siJest },
  vitest: { name: "Vitest", icon: siVitest },
  storybook: { name: "Storybook", icon: siStorybook },
  twilio: { name: "Twilio" },
  mercadopago: { name: "Mercado Pago", icon: siMercadopago },
  aws: { name: "AWS" },
  s3: { name: "AWS S3" },
  mediaconvert: { name: "MediaConvert" },
  cloudfront: { name: "CloudFront" },
  vercel: { name: "Vercel", icon: siVercel },
  docker: { name: "Docker", icon: siDocker },
  mcp: { name: "MCP", icon: siModelcontextprotocol },
} satisfies Record<string, TechEntry>;

export type TechId = keyof typeof defs;
export const tech: Record<TechId, TechEntry> = defs;

// Surfaces the chips and tiles sit on (see theme tokens in globals.css).
const SURFACES = ["#17131f", "#100d17"];

function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Brand color for hover, only when it reaches 3:1 on every surface; else undefined. */
export function brandHoverColor(id: TechId): string | undefined {
  const icon = tech[id].icon;
  if (!icon) return undefined;
  const hex = icon.hex;
  return SURFACES.every((s) => contrast(hex, s.slice(1)) >= 3)
    ? `#${hex}`
    : undefined;
}
