import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary } from "@/content/dictionaries";
import { brevoPolicy, cloudflarePolicy, privacy, updated, whatsappPolicy, zohoPolicy } from "@/content/privacy";
import { person, site } from "@/content/profile";
import { ogImage } from "@/content/seo";
import { alternates, dateLocale, hasLocale, ogLocale, t } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const title = `${t(privacy.metaTitle, lang)} | ${person.name}`;
  const description = t(privacy.metaDescription, lang);
  return {
    title,
    description,
    openGraph: {
      type: "website",
      url: `/${lang}/privacy/`,
      siteName: person.name,
      title,
      description,
      locale: ogLocale[lang],
      images: [{ url: ogImage[lang], width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary", title, description },
    alternates: {
      canonical: `/${lang}/privacy/`,
      languages: alternates("privacy/"),
    },
  };
}

export default async function Privacy({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const date = new Date(updated).toLocaleDateString(dateLocale[lang], { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <a className="skip" href="#main">{dict.skipToContent}</a>
      <Header dict={dict} lang={lang} path="privacy/" />
      <main id="main">
        <section className="cs-hero" data-glow aria-labelledby="pv-t">
          <div className="grid" aria-hidden="true" />
          <div className="grid-hot" aria-hidden="true" />
          <div className="wrap cs-hero-in">
            <a className="back" href={`/${lang}/`}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M13 8H3M7 4 3 8l4 4" /></svg>
              {t(privacy.back, lang)}
            </a>
            <h1 id="pv-t">{t(privacy.title, lang)}</h1>
            <p className="lede">{t(privacy.lede, lang)}</p>
          </div>
        </section>

        <div className="wrap legal" data-surface="light">
          {privacy.sections.map((s, i) => (
            <section className="cs-sec" key={i} aria-labelledby={`pv-${i}`}>
              <h2 id={`pv-${i}`}>{t(s.title, lang)}</h2>
              {s.body.map((p, j) => <p key={j}>{t(p, lang)}</p>)}
              {"email" in s && <p><a href={`mailto:${site.email}`}>{site.email}</a></p>}
              {"zoho" in s && <p><a href={zohoPolicy}>{t(privacy.zohoLink, lang)}</a></p>}
              {"brevo" in s && <p><a href={brevoPolicy}>{t(privacy.brevoLink, lang)}</a></p>}
              {"whatsapp" in s && <p><a href={whatsappPolicy}>{t(privacy.whatsappLink, lang)}</a></p>}
              {"cloudflare" in s && <p><a href={cloudflarePolicy}>{t(privacy.cloudflareLink, lang)}</a></p>}
            </section>
          ))}
          <p className="note">{t(privacy.updatedLabel, lang)}: <time dateTime={updated}>{date}</time></p>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}
