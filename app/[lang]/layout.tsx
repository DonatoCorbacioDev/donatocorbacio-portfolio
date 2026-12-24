import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { askText, questions, type AskText } from "@/content/ask";
import { demoUrl, person, site } from "@/content/profile";
import { description, googleVerification, ogImage, siteUrl } from "@/content/seo";
import { alternates, hasLocale, locales, ogLocale, t } from "@/lib/i18n";
import Ask from "@/components/Ask";
import GridGlow from "@/components/GridGlow";
import "../globals.css";

// Downloaded at build time and served from this site: visitors never contact Google.
const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-plex",
  display: "swap",
});

// Build one version of every page per language: /en/, /it/, /de/ and /fr/.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Any other value (e.g. /es/) is not generated and returns 404.
export const dynamicParams = false;

// Phones: the browser bar takes the site's navy, and on iPhones in landscape the
// page reaches under the notch (the CSS keeps text inside the safe area).
// Zoom stays allowed.
export const viewport: Viewport = {
  themeColor: "#0F2D52",
  colorScheme: "light",
  viewportFit: "cover",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const title = `${person.name} | ${t(person.headline, lang)}`;
  return {
    metadataBase: new URL(siteUrl),
    verification: { google: googleVerification },
    title,
    description: t(description, lang),
    // Canonical URL, and every language declared as a translation of the others.
    alternates: {
      canonical: `/${lang}/`,
      languages: alternates(),
    },
    // Preview when the link is shared on LinkedIn, WhatsApp and similar.
    openGraph: {
      type: "profile",
      url: `/${lang}/`,
      siteName: person.name,
      title,
      description: t(description, lang),
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      images: [{ url: ogImage[lang], width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description: t(description, lang), images: [ogImage[lang]] },
    robots: { index: true, follow: true },
  };
}

// Root layout for the localized pages: it owns <html>, so `lang` can be set per language.
export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} className={plex.variable}>
      <body>
        {children}
        <Ask
          text={Object.fromEntries(Object.entries(askText).map(([k, v]) => [k, t(v, lang)])) as AskText<string>}
          questions={questions.map(({ id, q, a, link }) => ({
            id,
            q: t(q, lang),
            a: t(a, lang),
            link: link && { label: t(link.label, lang), href: link.href === "demo" ? demoUrl(lang) : `/${lang}/${link.href}` },
          }))}
          whatsapp={site.whatsapp}
          contactHref={`/${lang}/#contact`}
        />
        <GridGlow />
      </body>
    </html>
  );
}
