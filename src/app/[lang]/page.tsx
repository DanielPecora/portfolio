import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content";
import { hasLocale, locales } from "@/i18n/config";
import { PersonJsonLd } from "@/components/seo/PersonJsonLd";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { SiteHeader } from "@/components/sections/SiteHeader";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}`])),
        "x-default": "/es",
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `/${lang}`,
      type: "website",
      locale: lang === "es" ? "es_AR" : "en_US",
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
      <PersonJsonLd lang={lang} dict={dict.meta} />
      <SiteHeader lang={lang} dict={dict.header} />
      <main id="main" className="trace">
        <Hero dict={dict.hero} node={dict.nodes.hero} layers={dict.layers} />
        <Projects dict={dict.work} node={dict.nodes.work} layers={dict.layers} />
        <Stack dict={dict.stack} node={dict.nodes.stack} />
        <Process dict={dict.process} node={dict.nodes.process} />
        <Experience
          dict={dict.experience}
          work={dict.work}
          node={dict.nodes.experience}
        />
        <Contact dict={dict.contact} node={dict.nodes.contact} />
      </main>
      <footer className="border-t border-line py-8 font-mono text-xs text-subtle">
        {dict.footer}
      </footer>
    </div>
  );
}
