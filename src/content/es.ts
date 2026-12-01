import type { Dictionary } from "./types";

export const es: Dictionary = {
  meta: {
    title: "Daniel Pecora · Full-Stack Developer",
    description:
      "Full-Stack Developer en Mar del Plata, Argentina. Construyo SaaS multi-tenant con Next.js, NestJS y Supabase. Cofundador de Zato Devs.",
  },
  footer: "Daniel Pecora · Mar del Plata, AR",
  nodes: {
    hero: { label: "→ request", sub: "GET /" },
    work: { label: "trabajo", sub: "capas por proyecto" },
    stack: { label: "capas", sub: "el stack, en orden" },
    process: { label: "ci", sub: "antes del deploy" },
    experience: { label: "historial", sub: "desde 2021" },
    contact: { label: "← 200 OK", sub: "respuesta" },
  },
  layers: { frontend: "frontend", api: "api", data: "datos", infra: "infra", ci: "ci" },
  skipToContent: "Saltar al contenido",
  header: {
    homeLabel: "Daniel Pecora, inicio",
    navLabel: "Principal",
    work: "Trabajo",
    stack: "Stack",
    process: "Proceso",
    experience: "Trayectoria",
    contact: "Contacto",
    languageLabel: "Idioma",
  },
  hero: {
    eyebrow: "// full-stack developer · mar del plata, AR",
    title: "Código que llega a producción y se mantiene ahí.",
    lead: "Construyo SaaS multi-tenant con Next.js, NestJS y Supabase: del navegador a la base de datos, con tests y CI en el medio. Cofundador de Zato Devs y desarrollador freelance en ChallenPay.",
    contactCta: "Escribime",
    cvCta: "CV en PDF",
    trace: {
      label: "Recorrido de un request por el stack",
      title: "trace · GET /",
      status: "200 OK",
      footer: "← en producción",
      ciSummary: "5/5 checks",
    },
    statsLabel: "Números destacados",
    stats: {
      weight: "peso por tarjeta en Cual Pinta",
      commits: "commits en FyteStudios",
      products: "productos propios en producción",
      since: "programando productos reales",
    },
  },
  work: {
    title: "Trabajo seleccionado",
    lead: "Cada proyecto marca qué capas del recorrido toqué.",
    layersLabel: "Capas",
    visit: "Visitar",
    imageAlt: (project) => `Imagen de presentación de ${project}`,
    labels: { problem: "Problema", solution: "Solución", result: "Resultado" },
    items: {
      miagendita: {
        name: "MiAgendita",
        context: "Zato Devs · Cofundador",
        story: {
          problem:
            "Un turno cancelado sin aviso es una silla vacía, y cada WhatsApp cuesta plata.",
          solution:
            "Avisos por mail y push al reagendar o cancelar, turnos fijos que liberan su horario y un plan de créditos de WhatsApp con Twilio.",
          result:
            "El negocio se entera al instante y el producto no pierde plata con cada turno.",
        },
      },
      cualpinta: {
        name: "Cual Pinta",
        context: "Zato Devs · Cofundador",
        story: {
          problem:
            "Un catálogo de eventos casi todo de imágenes, que se usa desde el celular.",
          solution:
            "Optimicé la carga multimedia y el mapa «Pinta cerca» carga solo la zona visible.",
          result: "77% menos peso por tarjeta (101 KB → 23 KB) y 73% menos datos enviados.",
        },
      },
      ketocontrol: {
        name: "KetoControl",
        context: "Proyecto personal",
        story: {
          problem:
            "Seguir una dieta keto implica llevar a mano macros, comidas, ayuno y progreso semanal en planillas.",
          solution:
            "Una sola app que calcula macros desde una base de alimentos y recetas, registra el día en pocos toques y aísla los datos de cada usuario con RLS en Supabase.",
          result:
            "402 alimentos y 48 recetas con macros automáticos; 6 tablas protegidas con RLS.",
        },
      },
      fytestudios: {
        name: "FyteStudios",
        context: "ChallenPay · Principal contribuidor",
        story: {
          problem:
            "Cada estudio necesita su propia tienda: catálogo, precios, promociones y paywall.",
          solution:
            "Plataforma multi-tenant con consola de superadmin, i18n ES/EN y tests E2E con Playwright.",
          result:
            "Más de 750 commits camino al MVP, con accesibilidad y rendimiento controlados en CI.",
        },
      },
      zatored: {
        name: "zato-red",
        context: "Zato Devs · Herramienta interna",
        story: {
          problem: "Usar agentes de IA para publicar sin perder el control.",
          solution:
            "El agente propone y una persona aprueba; la regla vive en Postgres, no en la buena voluntad. Servidor MCP propio.",
          result: "Herramienta interna en uso por el equipo de Zato Devs.",
        },
      },
      fytefans: {
        name: "Fytefans",
        context: "ChallenPay · Full-Stack (freelance)",
        description:
          "Plataforma de contenido en video con usuarios reales. Pipeline de video sobre AWS (S3, MediaConvert, CloudFront).",
      },
    },
  },
  stack: {
    title: "Stack",
    lead: "El recorrido de un request, capa por capa, con lo que uso en cada una.",
    lanes: {
      frontend: { name: "Frontend", hint: "lo que ve el usuario" },
      api: { name: "API", hint: "reglas de negocio" },
      data: { name: "Datos", hint: "dónde vive la verdad" },
      infra: { name: "Infra", hint: "deploy e integraciones" },
      quality: { name: "Calidad", hint: "lo que frena un bug" },
    },
  },
  process: {
    title: "Cinco filtros antes de producción",
    lead: "Ninguno es opcional y ninguno depende de que alguien se acuerde. Uso agentes de IA a diario: el criterio de qué entra lo pongo yo.",
    steps: {
      unit: "Unit tests",
      storybook: "Storybook",
      e2e: "E2E con Playwright",
      a11y: "Accesibilidad en CI",
      size: "Tamaño de página en CI",
    },
    deploy: "deploy a producción",
    passed: "aprobado",
  },
  experience: {
    title: "Trayectoria",
    present: "hoy",
    now: "Ahora",
    remote: "Remoto",
    rejoined: "Volví al equipo",
    freelance: "Freelance",
    siteLabel: "Sitio:",
    projectsLabel: "Proyectos:",
    firstCommit: "2021 · Primer commit profesional",
    months: [
      "ene.",
      "feb.",
      "mar.",
      "abr.",
      "may.",
      "jun.",
      "jul.",
      "ago.",
      "sep.",
      "oct.",
      "nov.",
      "dic.",
    ],
    duration: (total) => {
      const years = Math.floor(total / 12);
      const months = total % 12;
      const y = `${years} ${years === 1 ? "año" : "años"}`;
      const m = `${months} ${months === 1 ? "mes" : "meses"}`;
      if (years === 0) return m;
      return months === 0 ? y : `${y} ${m}`;
    },
    roles: {
      zato: {
        title: "Cofundador y Desarrollador Full-Stack",
        scope:
          "Cofundé el estudio con dos colegas: producto, arquitectura y desarrollo full-stack, con code review en cada cambio.",
      },
      "challenpay-fullstack": {
        title: "Desarrollador Full-Stack",
        scope:
          "Trabajo en los productos de la empresa. Hoy, principal contribuidor de FyteStudios.",
      },
      "challenpay-web": {
        title: "Desarrollador web",
        scope:
          "Equipo del MVP: páginas, componentes reutilizables y flujos conectados a APIs y bases de datos.",
      },
      cfa: {
        title: "Desarrollador web (prácticas)",
        scope:
          "Mi primer trabajo: landings y sitios corporativos con Gatsby y Tailwind.",
      },
    },
    education: {
      label: "Formación",
      institution: "Universidad Tecnológica Nacional (UTN), Mar del Plata",
      program: "Tecnicatura Universitaria en Programación",
      period: "Primer cuatrimestre cursado (feb. — jul. 2026) · en pausa",
    },
    languages: {
      label: "Idiomas",
      items: [
        { name: "Español", level: "nativo" },
        { name: "Inglés", level: "básico, lectura técnica" },
      ],
    },
  },
  contact: {
    title: "Busco mi próximo equipo.",
    lead: "Remoto, híbrido o presencial.",
    status: "HTTP/1.1 200 OK · disponible",
    directLabel: "Contacto directo",
    cards: {
      latestPost: "Último posteo",
      postExcerpt:
        "Mandar un WhatsApp cuesta plata. Si un sistema manda recordatorios ilimitados sin cobrarlos, alguien termina pagando la cuenta.",
      postCta: "Leer en LinkedIn",
      languagesLabel: "Lenguajes en mis repos públicos",
      availability: "Remoto · UTC-3 · Disponible ahora",
      cvLabel: "CV",
      cvCta: "Descargar PDF",
      marqueeLabel: "Redes, proyectos y contacto",
      pause: "Pausar animación",
      play: "Reanudar animación",
      viewProfile: "Ver perfil",
      repos: (count) => `${count} repositorios públicos`,
      githubFallback: "Mi código y proyectos en GitHub.",
      linkedinTopicsLabel: "Escribo sobre",
      linkedinTopics:
        "producto y SaaS, testing, rendimiento, desarrollo con agentes de IA",
      emailLabel: "Email",
      emailCta: "Escribime",
      copy: "Copiar",
      copied: "Copiado",
    },
  },
  notFound: { title: "Página no encontrada", back: "Volver al inicio" },
};
