// TODO: set NEXT_PUBLIC_SITE_URL to the real custom domain once it is decided.
// Until then the URL resolves, in order, to:
//   1. NEXT_PUBLIC_SITE_URL (explicit override, expected to include the protocol);
//   2. VERCEL_PROJECT_PRODUCTION_URL (provided by Vercel without protocol, so
//      https:// is prepended);
//   3. http://localhost:3000 for local development.
const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelProductionUrl ? `https://${vercelProductionUrl}` : "http://localhost:3000")
).replace(/\/$/, "");

export const siteConfig = {
  name: "Daniel Pecora",
  initials: "DP",
  email: "axelpecora@gmail.com",
  linkedin: "https://www.linkedin.com/in/daniel-pecora-dev",
  github: "https://github.com/DanielPecora",
  linkedinActivity:
    "https://www.linkedin.com/in/daniel-pecora-dev/recent-activity/all/",
  githubUser: "DanielPecora",
  linkedinHeadline:
    "Full-Stack · React · Next.js · TypeScript · Node.js · Supabase",
  location: { city: "Mar del Plata", country: "AR", countryName: "Argentina" },
  /**
   * Public path of the CV PDF (e.g. "/cv-daniel-pecora.pdf" after dropping the
   * file into `public/`). While null, the CV button is hidden.
   */
  cvUrl: "/cv/daniel-pecora-cv.pdf" as string | null,
};
