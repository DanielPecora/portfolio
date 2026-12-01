import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content";
import { siteUrl } from "@/config/site";
import { hasLocale, locales } from "@/i18n/config";
import { ScrollEffects } from "@/components/ui/ScrollEffects";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
};

export const viewport: Viewport = { themeColor: "#100d17" };

// Runs before first paint: enables the hidden-until-revealed state only when
// the user has not asked for reduced motion. Without it nothing is ever hidden.
const motionScript =
  "try{if(!matchMedia(\"(prefers-reduced-motion: reduce)\").matches)document.documentElement.dataset.motion=\"on\"}catch(e){}";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      // The inline head script sets data-motion before hydration.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body className="min-h-screen">
        <ScrollEffects />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-3 focus:font-semibold focus:text-bg"
        >
          {dict.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
