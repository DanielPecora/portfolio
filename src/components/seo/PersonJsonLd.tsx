import type { Dictionary } from "@/content";
import { siteConfig, siteUrl } from "@/config/site";
import type { Locale } from "@/i18n/config";

export function PersonJsonLd({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary["meta"];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "Full-Stack Developer",
    description: dict.description,
    url: `${siteUrl}/${lang}`,
    email: `mailto:${siteConfig.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      addressCountry: siteConfig.location.country,
    },
    sameAs: [siteConfig.linkedin, siteConfig.github],
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so the payload can never close the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
