# Portfolio

Personal developer portfolio for Daniel Pecora. Next.js (App Router), Tailwind CSS, TypeScript. Bilingual (ES default, EN), dark-only.

## Run

```bash
npm install
npm run dev      # http://localhost:3000 (redirects to /es or /en)
npm run lint
npm run build && npm start
```

## Where things live

- `src/content/{es,en}.ts` - all translatable copy. Both implement the `Dictionary` type in `types.ts`, so a missing key fails type checking.
- `src/data/portfolio.ts` - language-independent data: projects, stats, experience, process steps.
- `src/config/site.ts` - `siteUrl`, contact links, `cvUrl`.
- `src/proxy.ts` - redirects `/` (and any path without a locale) to `/es` or `/en` using `Accept-Language`.
- `src/app/[lang]/` - the localized page, layout, metadata and OG image.
- `src/components/{sections,ui,seo}` - presentational components.
- `src/app/globals.css` - color and font tokens (Tailwind theme).

## Before deploying

`siteUrl` in `src/config/site.ts` is a placeholder (`https://portfolio.vercel.app`). Set the real domain there or via `NEXT_PUBLIC_SITE_URL`.

## Add the CV PDF

1. Put the file in `public/`, e.g. `public/cv-daniel-pecora.pdf`.
2. Set `cvUrl: "/cv-daniel-pecora.pdf"` in `src/config/site.ts`.

The "CV" button is hidden while `cvUrl` is `null`.

## Add project images

1. Put the screenshot in `public/projects/`, e.g. `public/projects/miagendita.png`.
2. Add `image: { src: "/projects/miagendita.png", width: 1600, height: 900 }` to the project in `src/data/portfolio.ts`.

Cards render without an image area when `image` is absent.
