import { Geist } from "next/font/google";
import Link from "next/link";
import { getDictionary } from "@/content";
import { locales } from "@/i18n/config";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

// Receives no props and bypasses the [lang] layout, so it shows every locale.
export default function GlobalNotFound() {
  return (
    <html lang="es" className={`${geistSans.variable} antialiased`}>
      <head>
        <title>404</title>
      </head>
      <body className="min-h-screen">
        <main
          id="main"
          className="mx-auto flex min-h-screen max-w-[1120px] flex-col items-start justify-center gap-6 px-6"
        >
          {locales.map((locale) => {
            const { notFound } = getDictionary(locale);
            return (
              <div key={locale} lang={locale} className="flex flex-col gap-1">
                <h1 className="text-3xl font-semibold">{notFound.title}</h1>
                <Link
                  href={`/${locale}`}
                  className="inline-flex min-h-11 items-center text-accent hover:text-accent-hover"
                >
                  {notFound.back}
                </Link>
              </div>
            );
          })}
        </main>
      </body>
    </html>
  );
}
