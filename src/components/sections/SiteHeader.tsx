import Link from "next/link";
import type { Dictionary } from "@/content";
import { siteConfig } from "@/config/site";
import { locales, type Locale } from "@/i18n/config";

const navLink =
  "inline-flex min-h-11 items-center text-muted transition-colors hover:text-fg";

export function SiteHeader({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary["header"];
}) {
  return (
    <header className="z-40 min-[821px]:sticky min-[821px]:top-0 -mx-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line bg-bg/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
      <Link
        href={`/${lang}`}
        aria-label={dict.homeLabel}
        className="flex min-h-11 items-center gap-3"
      >
        <span
          aria-hidden="true"
          className="flex size-9 items-center justify-center rounded-[10px] bg-accent font-mono font-bold text-bg"
        >
          {siteConfig.initials}
        </span>
        <span className="font-semibold">{siteConfig.name}</span>
      </Link>
      <nav
        aria-label={dict.navLabel}
        className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm"
      >
        <a href="#trabajo" className={navLink}>
          {dict.work}
        </a>
        <a href="#stack" className={navLink}>
          {dict.stack}
        </a>
        <a href="#proceso" className={navLink}>
          {dict.process}
        </a>
        <a href="#trayectoria" className={navLink}>
          {dict.experience}
        </a>
        <ul
          aria-label={dict.languageLabel}
          className="flex rounded-lg border border-line-strong bg-surface-2 text-[13px]"
        >
          {locales.map((locale) => {
            const current = locale === lang;
            return (
              <li key={locale}>
                <Link
                  href={`/${locale}`}
                  hrefLang={locale}
                  lang={locale}
                  aria-current={current ? "true" : undefined}
                  className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-3 font-medium uppercase transition-colors ${current ? "text-accent" : "text-muted hover:text-fg"}`}
                >
                  {locale}
                </Link>
              </li>
            );
          })}
        </ul>
        <a
          href="#contacto"
          className="inline-flex min-h-11 items-center rounded-lg border border-accent px-4 font-medium text-accent transition-colors hover:border-accent-hover hover:text-accent-hover"
        >
          {dict.contact}
        </a>
      </nav>
    </header>
  );
}
