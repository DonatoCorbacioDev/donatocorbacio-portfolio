import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { person } from "@/content/profile";
import { hasLocale, locales, t } from "@/lib/i18n";
import "../globals.css";

// Downloaded at build time and served from this site: visitors never contact Google.
const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-plex",
  display: "swap",
});

// Build one version of every page per language: /en/ and /it/.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Any other value (e.g. /fr/) is not generated and returns 404.
export const dynamicParams = false;

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: `${person.name} | ${t(person.headline, lang)}`,
    description: t(person.availability, lang),
    // Tells search engines that /en/ and /it/ are translations of each other.
    alternates: {
      languages: { en: "/en/", it: "/it/", "x-default": "/" },
    },
  };
}

// Root layout for the localized pages: it owns <html>, so `lang` can be set per language.
export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} className={plex.variable}>
      <body>{children}</body>
    </html>
  );
}
