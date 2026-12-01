import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Daniel Pecora · Full-Stack Developer",
    description:
      "Full-Stack Developer based in Mar del Plata, Argentina. I build multi-tenant SaaS with Next.js, NestJS and Supabase. Cofounder of Zato Devs.",
  },
  footer: "Daniel Pecora · Mar del Plata, AR",
  nodes: {
    hero: { label: "→ request", sub: "GET /" },
    work: { label: "work", sub: "layers per project" },
    stack: { label: "layers", sub: "the stack, in order" },
    process: { label: "ci", sub: "before deploy" },
    experience: { label: "history", sub: "since 2021" },
    contact: { label: "← 200 OK", sub: "response" },
  },
  layers: { frontend: "frontend", api: "api", data: "data", infra: "infra", ci: "ci" },
  skipToContent: "Skip to content",
  header: {
    homeLabel: "Daniel Pecora, home",
    navLabel: "Main",
    work: "Work",
    stack: "Stack",
    process: "Process",
    experience: "Experience",
    contact: "Contact",
    languageLabel: "Language",
  },
  hero: {
    eyebrow: "// full-stack developer · mar del plata, AR",
    title: "Code that ships to production and stays there.",
    lead: "I build multi-tenant SaaS with Next.js, NestJS and Supabase: from the browser to the database, with tests and CI in between. Cofounder of Zato Devs and freelance developer at ChallenPay.",
    contactCta: "Get in touch",
    cvCta: "CV (Spanish, PDF)",
    trace: {
      label: "A request’s path through the stack",
      title: "trace · GET /",
      status: "200 OK",
      footer: "← in production",
      ciSummary: "5/5 checks",
    },
    statsLabel: "Highlights",
    stats: {
      weight: "weight per card in Cual Pinta",
      commits: "commits in FyteStudios",
      products: "own products in production",
      since: "building real products",
    },
  },
  work: {
    title: "Selected work",
    lead: "Each project shows which layers of the request path I touched.",
    layersLabel: "Layers",
    visit: "Visit",
    imageAlt: (project) => `${project} preview image`,
    labels: { problem: "Problem", solution: "Solution", result: "Result" },
    items: {
      miagendita: {
        name: "MiAgendita",
        context: "Zato Devs · Cofounder",
        story: {
          problem:
            "A cancelled appointment with no notice is an empty chair, and every WhatsApp message costs money.",
          solution:
            "Email and push notices on reschedule or cancellation, fixed appointments that free their slot, and a WhatsApp credits plan with Twilio.",
          result:
            "The business finds out instantly and the product doesn't lose money on every appointment.",
        },
      },
      cualpinta: {
        name: "Cual Pinta",
        context: "Zato Devs · Cofounder",
        story: {
          problem:
            "An events catalog that is mostly images and is used from a phone.",
          solution:
            "I optimized media loading, and the \"Pinta cerca\" map loads only the visible area.",
          result: "77% less weight per card (101 KB → 23 KB) and 73% less data sent.",
        },
      },
      ketocontrol: {
        name: "KetoControl",
        context: "Personal project",
        story: {
          problem:
            "Following a keto diet means manually tracking macros, meals, fasting and weekly progress across spreadsheets.",
          solution:
            "A single app that calculates macros from a food base and recipes, logs the day in a few taps, and keeps each user's data isolated with RLS in Supabase.",
          result:
            "402 foods and 48 recipes with automatic macros; 6 tables protected with RLS.",
        },
      },
      fytestudios: {
        name: "FyteStudios",
        context: "ChallenPay · Main contributor",
        story: {
          problem:
            "Every studio needs its own store: catalog, pricing, promotions and paywall.",
          solution:
            "A multi-tenant platform with a superadmin console, ES/EN i18n and Playwright E2E tests.",
          result:
            "750+ commits on the way to the MVP, with accessibility and performance checked in CI.",
        },
      },
      zatored: {
        name: "zato-red",
        context: "Zato Devs · Internal tool",
        story: {
          problem: "Using AI agents to publish without losing control.",
          solution:
            "The agent proposes and a human approves; the rule lives in Postgres, not in goodwill. Own MCP server.",
          result: "Internal tool used by the Zato Devs team.",
        },
      },
      fytefans: {
        name: "Fytefans",
        context: "ChallenPay · Full-Stack (freelance)",
        description:
          "Video content platform with real users. Video pipeline on AWS (S3, MediaConvert, CloudFront).",
      },
    },
  },
  stack: {
    title: "Stack",
    lead: "A request’s path, layer by layer, with what I use in each one.",
    lanes: {
      frontend: { name: "Frontend", hint: "what the user sees" },
      api: { name: "API", hint: "business rules" },
      data: { name: "Data", hint: "where the truth lives" },
      infra: { name: "Infra", hint: "deploy and integrations" },
      quality: { name: "Quality", hint: "what stops a bug" },
    },
  },
  process: {
    title: "Five filters before production",
    lead: "None of them is optional and none depends on someone remembering. I use AI agents daily: I decide what gets in.",
    steps: {
      unit: "Unit tests",
      storybook: "Storybook",
      e2e: "E2E with Playwright",
      a11y: "Accessibility in CI",
      size: "Page size in CI",
    },
    deploy: "deploy to production",
    passed: "passed",
  },
  experience: {
    title: "Experience",
    present: "present",
    now: "Now",
    remote: "Remote",
    rejoined: "Rejoined the team",
    freelance: "Freelance",
    siteLabel: "Site:",
    projectsLabel: "Projects:",
    firstCommit: "2021 · First professional commit",
    months: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    duration: (total) => {
      const years = Math.floor(total / 12);
      const months = total % 12;
      const y = `${years} ${years === 1 ? "yr" : "yrs"}`;
      const m = `${months} ${months === 1 ? "mo" : "mos"}`;
      if (years === 0) return m;
      return months === 0 ? y : `${y} ${m}`;
    },
    roles: {
      zato: {
        title: "Cofounder & Full-Stack Developer",
        scope:
          "Cofounded the studio with two colleagues: product, architecture and full-stack development, with code review on every change.",
      },
      "challenpay-fullstack": {
        title: "Full-Stack Developer",
        scope:
          "I work on the company's products. Today, main contributor to FyteStudios.",
      },
      "challenpay-web": {
        title: "Web Developer",
        scope:
          "MVP team: pages, reusable components and flows connected to APIs and databases.",
      },
      cfa: {
        title: "Web Developer (Internship)",
        scope:
          "My first job: landing pages and corporate sites with Gatsby and Tailwind.",
      },
    },
    education: {
      label: "Education",
      institution: "Universidad Tecnológica Nacional (UTN), Mar del Plata",
      program: "University Technical Degree in Programming",
      period: "Attended first term (Feb — Jul 2026) · on hold",
    },
    languages: {
      label: "Languages",
      items: [
        { name: "Spanish", level: "native" },
        { name: "English", level: "basic — technical reading" },
      ],
    },
  },
  contact: {
    title: "I'm looking for my next team.",
    lead: "Remote, hybrid or on-site.",
    status: "HTTP/1.1 200 OK · available",
    directLabel: "Direct contact",
    cards: {
      latestPost: "Latest post",
      postExcerpt:
        "Sending a WhatsApp message costs money. If a system sends unlimited reminders without charging for them, someone ends up paying the bill.",
      postCta: "Read on LinkedIn",
      languagesLabel: "Languages in my public repos",
      availability: "Remote · UTC-3 · Available now",
      cvLabel: "CV",
      cvCta: "Download PDF (Spanish)",
      marqueeLabel: "Profiles, projects and contact",
      pause: "Pause animation",
      play: "Resume animation",
      viewProfile: "View profile",
      repos: (count) => `${count} public repositories`,
      githubFallback: "My code and projects on GitHub.",
      linkedinTopicsLabel: "I post about",
      linkedinTopics:
        "product and SaaS, testing, performance, development with AI agents",
      emailLabel: "Email",
      emailCta: "Email me",
      copy: "Copy",
      copied: "Copied",
    },
  },
  notFound: { title: "Page not found", back: "Back to home" },
};
