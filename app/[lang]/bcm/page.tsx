import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Icon } from "@/components/Social";
import CopyEmail from "@/components/CopyEmail";
import TocSpy from "@/components/TocSpy";
import { BrowserChrome } from "@/components/BrowserChrome";
import { getDictionary } from "@/content/dictionaries";
import { ai, architecture, intro, limits, meta, operations, outro, problem, product, security, toc } from "@/content/bcm";
import { contact, hero } from "@/content/home";
import { demoLanguageNote, demoUrl, person, site } from "@/content/profile";
import { ogImage, siteUrl } from "@/content/seo";
import { type Locale, alternates, hasLocale, ogLocale, t } from "@/lib/i18n";
import imgContracts from "@/assets/img/bcm-contracts.webp";
import imgAi from "@/assets/img/bcm-ai-panel.webp";

const RESEARCH = "https://github.com/DonatoCorbacioDev/bcm-v2-ml/tree/main/research/contract-terms";

export async function generateMetadata({ params }: PageProps<"/[lang]/bcm">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const title = `${t(meta.title, lang)} | ${person.name}`;
  return {
    title,
    description: t(meta.description, lang),
    alternates: {
      canonical: `/${lang}/bcm/`,
      languages: alternates("bcm/"),
    },
    openGraph: {
      type: "article",
      url: `/${lang}/bcm/`,
      siteName: person.name,
      title,
      description: t(meta.description, lang),
      locale: ogLocale[lang],
      images: [{ url: ogImage[lang], width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description: t(meta.description, lang), images: [ogImage[lang]] },
  };
}

function articleLd(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: t(intro.title, lang),
    description: t(meta.description, lang),
    inLanguage: lang,
    url: `${siteUrl}/${lang}/bcm/`,
    dateModified: "2026-12-16",
    author: { "@id": `${siteUrl}/#person`, "@type": "Person", name: person.name },
    about: { "@type": "SoftwareApplication", name: "BCM", url: site.liveDemo },
  };
}

// A list of label and text pairs, used by several sections.
function Rows({ rows, lang }: { rows: { k: Parameters<typeof t>[0]; v: Parameters<typeof t>[0] | string }[]; lang: Locale }) {
  return (
    <dl className="kv">
      {rows.map((r, i) => (
        <div key={i}>
          <dt>{t(r.k, lang)}</dt>
          <dd>{typeof r.v === "string" ? r.v : t(r.v, lang)}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function BcmCaseStudy({ params }: PageProps<"/[lang]/bcm">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd(lang)).replace(/</g, "\\u003c") }} />
      <a className="skip" href="#main">{dict.skipToContent}</a>
      <Header dict={dict} lang={lang} path="bcm/" contactOnPage />
      <main id="main">
        <section className="cs-hero" data-glow aria-labelledby="cs-t">
          <div className="grid" aria-hidden="true" />
          <div className="grid-hot" aria-hidden="true" />
          <div className="wrap cs-hero-in">
            <a className="back" href={`/${lang}/#work`}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M13 8H3M7 4 3 8l4 4" /></svg>
              {t(intro.back, lang)}
            </a>
            <p className="kicker">{t(intro.kicker, lang)}</p>
            <h1 id="cs-t">{t(intro.title, lang)}</h1>
            <p className="lede">{t(intro.lede, lang)}</p>
            <div className="actions">
              <a className="btn b1" href={demoUrl(lang)}>{t(intro.demo, lang)}</a>
              <a className="btn b2" href={`${site.github}/bcm-v2-backend`}>{t(intro.code, lang)}</a>
            </div>
            <dl className="facts">
              {intro.facts.map((f, i) => (
                <div key={i}>
                  <dt>{t(f.k, lang)}</dt>
                  <dd>{t(f.v, lang)}</dd>
                </div>
              ))}
              <div className="facts-code">
                <dt>{t(intro.codeLabel, lang)}</dt>
                <dd className="repos">
                  {intro.repos.map((r) => (
                    <a key={r.repo} href={`${site.github}/${r.repo}`}>{t(r.name, lang)}</a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <div className="wrap cs-body" data-surface="light">
          <nav className="toc" aria-label={t(toc.label, lang)}>
            <p>{t(toc.label, lang)}</p>
            <ol>
              {toc.items.map((i) => (
                <li key={i.id}><a href={`#${i.id}`}>{t(i.label, lang)}</a></li>
              ))}
            </ol>
          </nav>

          <div className="cs-content">
            <section id="problem" className="cs-sec" aria-labelledby="problem-t">
              <h2 id="problem-t">{t(problem.title, lang)}</h2>
              <ul className="risks">
                {problem.items.map((p, i) => (
                  <li key={i}><b>{t(p.t, lang)}</b>{t(p.d, lang)}</li>
                ))}
              </ul>
            </section>

            <section id="product" className="cs-sec" aria-labelledby="product-t">
              <h2 id="product-t">{t(product.title, lang)}</h2>
              <p>{t(product.intro, lang)}</p>
              <figure className="frame cs-shot">
                <BrowserChrome />
                <Image src={imgContracts} alt={t(product.shotAlt, lang)} />
              </figure>
              <Rows rows={product.rows.map((r) => ({ k: r.t, v: r.d }))} lang={lang} />
              <p className="note">{t(product.extra, lang)}</p>
            </section>

            <section id="ai" className="cs-sec" aria-labelledby="ai-t">
              <h2 id="ai-t">{t(ai.title, lang)}</h2>
              <p>{t(ai.why, lang)}</p>
              <h3>{t(ai.stepsTitle, lang)}</h3>
              <ol className="cs-steps">
                {ai.steps.map((s, i) => <li key={i}>{t(s, lang)}</li>)}
              </ol>
              <figure className="frame cs-shot cs-shot-ai">
                <Image src={imgAi} alt={t(hero.alts.ai, lang)} />
              </figure>
              <h3>{t(ai.evalTitle, lang)}</h3>
              {ai.eval.map((p, i) => <p key={i}>{t(p, lang)}</p>)}
              <p className="note">
                {t(ai.evalDate, lang)} <a href={RESEARCH}>{t(ai.research, lang)}</a>
              </p>
              <p className="callout">{t(ai.privacy, lang)}</p>
            </section>

            <section id="architecture" className="cs-sec" aria-labelledby="arch-t">
              <h2 id="arch-t">{t(architecture.title, lang)}</h2>
              <p>{t(architecture.intro, lang)}</p>
              <p><a className="inline-link" href={`/${lang}/#how`}>{t(architecture.traceLink, lang)}</a></p>
              <Rows rows={architecture.layers} lang={lang} />
              <h3>{t(architecture.adrTitle, lang)}</h3>
              <p>{t(architecture.adrIntro, lang)}</p>
              <ul className="dash">
                {architecture.adrs.map((a, i) => <li key={i}>{t(a, lang)}</li>)}
              </ul>
            </section>

            <section id="security" className="cs-sec" aria-labelledby="sec-t">
              <h2 id="sec-t">{t(security.title, lang)}</h2>
              <p>{t(security.intro, lang)}</p>
              <Rows rows={security.rows} lang={lang} />
            </section>

            <section id="operations" className="cs-sec" aria-labelledby="ops-t">
              <h2 id="ops-t">{t(operations.title, lang)}</h2>
              <Rows rows={operations.rows} lang={lang} />
              <h3>{t(operations.reviewTitle, lang)}</h3>
              <p>{t(operations.review, lang)}</p>
            </section>

            <section id="limits" className="cs-sec" aria-labelledby="lim-t">
              <h2 id="lim-t">{t(limits.title, lang)}</h2>
              <ul className="dash">
                {limits.items.map((l, i) => <li key={i}>{t(l, lang)}</li>)}
              </ul>
              <p className="note">{t(limits.license, lang)}</p>
            </section>
          </div>
        </div>

        <section className="sec contact" data-glow id="contact" aria-labelledby="contact-t">
          <div className="grid" aria-hidden="true" />
          <div className="grid-hot" aria-hidden="true" />
          <div className="wrap contact-in">
            <h2 id="contact-t">{t(outro.title, lang)}</h2>
            <p>{t(outro.text, lang)}{lang !== "it" && ` ${t(demoLanguageNote, lang)}`}</p>
            <div className="actions">
              <a className="btn b1" href={demoUrl(lang)}>{t(outro.demo, lang)}</a>
              <a className="btn b2" href={`mailto:${site.email}`}><Icon name="Email" />{t(contact.email, lang)}</a>
              <a className="btn b2" href={site.linkedin}><Icon name="LinkedIn" />{t(outro.linkedin, lang)}</a>
            </div>
            <CopyEmail email={site.email} label={t(contact.copy, lang)} done={t(contact.copied, lang)} />
          </div>
        </section>
      </main>
      <Footer lang={lang} />
      <TocSpy />
    </>
  );
}
