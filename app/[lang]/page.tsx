import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import { mailto } from "@/components/Social";
import ContactForm from "@/components/ContactForm";
import Examples from "@/components/Examples";
import Hero from "@/components/Hero";
import Jobs from "@/components/Jobs";
import OrderExample from "@/components/OrderExample";
import RequestExample from "@/components/RequestExample";
import Tour from "@/components/Tour";
import Trace from "@/components/Trace";
import { getDictionary } from "@/content/dictionaries";
import { about, contact, examples, form, jobsExample, orderExample, pillars, requestExample, services, steps, tour, trace, type NodeId } from "@/content/home";
import { demoLanguageNote, demoUrl, education, experiences, site, type Period } from "@/content/profile";
import { dateLocale, hasLocale, t, type Locale } from "@/lib/i18n";
import { jsonLd } from "@/content/seo";
import imgHome from "@/assets/img/bcm-home.webp";
import imgContracts from "@/assets/img/bcm-contracts.webp";
import imgInvoices from "@/assets/img/bcm-invoices-iban.webp";
import imgAi from "@/assets/img/bcm-ai-panel.webp";

const tourImages = { home: { img: imgHome }, contracts: { img: imgContracts }, invoices: { img: imgInvoices, fit: true }, ai: { img: imgAi, fit: true } };

// "Feb – May 2026" within one year, "Oct 2025 – Jun 2026" across years.
// Month and year stay on the same line.
const span = (p: Period, now: string, lang: Locale) => {
  const part = (ym: string, opts: Intl.DateTimeFormatOptions) =>
    new Date(`${ym}-01T00:00:00Z`).toLocaleDateString(dateLocale[lang], { ...opts, timeZone: "UTC" });
  const full = (ym: string) => part(ym, { month: "short", year: "numeric" }).replace(/ /g, "\u00a0");
  if (!p.end) return `${full(p.start)} – ${now}`;
  const sameYear = p.start.slice(0, 4) === p.end.slice(0, 4);
  return `${sameYear ? part(p.start, { month: "short" }) : full(p.start)} – ${full(p.end)}`;
};

const PillarIcon = ({ kind }: { kind: "server" | "nodes" }) =>
  kind === "server" ? (
    <svg className="pil-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="4" width="18" height="6" rx="1.5" /><rect x="3" y="14" width="18" height="6" rx="1.5" /><path d="M7 7h.01M7 17h.01" /></svg>
  ) : (
    <svg className="pil-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M7.5 7.3 10.8 16M16.5 7.3 13.2 16M8 6h8" /></svg>
  );

// Timeline: BCM, then verified work and study from profile.ts, newest first by
// end date. The diploma and unverified entries are left out of the homepage.
function timeline(lang: Locale) {
  const now = t(about.now, lang);
  const work = experiences.filter((e) => e.verified).map((e) => ({
    id: e.id, period: e.period, title: t(e.role, lang), points: e.highlights.map((h) => t(h, lang)), kind: `${t(e.role.en.includes("Intern") ? about.kinds.internship : about.kinds.work, lang)}, ${e.organization}`, link: undefined as { label: string; href: string } | undefined, past: e.id === "japan-car",
  }));
  const study = education.filter((e) => e.verified && e.id !== "diploma" && e.period).map((e) => ({
    id: e.id, period: e.period as Period, title: t(e.title, lang), points: (e.highlights ?? []).map((h) => t(h, lang)), link: e.link ? { label: t(e.link.label, lang), href: e.link.href } : undefined, kind: `${t(about.kinds.study, lang)}, ${e.institution}`, past: false,
  }));
  const rows = [...work, ...study].sort((a, b) => (b.period.end ?? "9999").localeCompare(a.period.end ?? "9999"));
  return [
    { id: "bcm", when: span({ start: "2025-10", end: "2026-12" }, now, lang), title: t(about.bcm.title, lang), kind: t(about.kinds.project, lang), points: [t(about.bcm.text, lang)], link: undefined, past: false },
    ...rows.map((r) => ({ id: r.id, when: span(r.period, now, lang), title: r.title, kind: r.kind, points: r.points, link: r.link, past: r.past })),
  ];
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  const tourTabs = tour.tabs.map((tab) => ({
    id: tab.id, title: t(tab.title, lang), text: t(tab.text, lang), alt: t(tab.alt, lang), ...tourImages[tab.id as keyof typeof tourImages],
  }));
  const scenarios = trace.scenarios.map((s) => ({
    id: s.id, label: t(s.label, lang), steps: s.steps.map((st) => ({ at: t(st.at, lang), hops: st.hops, text: t(st.text, lang) })),
  }));
  const nodes = Object.fromEntries(
    Object.entries(trace.nodes).map(([k, [a, b]]) => [k, [t(a, lang), t(b, lang)]]),
  ) as Record<NodeId, [string, string]>;

  const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString(dateLocale[lang], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <>
      {/* Structured data for search engines and AI assistants. "<" is escaped so the JSON cannot close the script tag. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)).replace(/</g, "\\u003c") }} />
      <a className="skip" href="#main">{dict.skipToContent}</a>
      <Header dict={dict} lang={lang} />
      <main id="main">
        <Hero lang={lang} />

        <section className="sec tour" id="work" data-surface="light" aria-labelledby="work-t">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="work-t">{t(tour.title, lang)}</h2>
              <p>{t(tour.intro, lang)}</p>
            </div>
            <Tour label={t(tour.tabsLabel, lang)} tabs={tourTabs} note={lang === "it" ? t(tour.note, lang) : `${t(tour.note, lang)} ${t(demoLanguageNote, lang)}`} openLabel={t(tour.openImage, lang)} />
            <div className="row-links">
              <a className="btn b-ink" href={`/${lang}/bcm/`}>{t(tour.caseStudy, lang)}</a>
              <a className="btn b-line" href={demoUrl(lang)}>{t(tour.demo, lang)}</a>
            </div>
            <div className="more">
              <h3>{t(tour.more.title, lang)}</h3>
              <div className="more-grid">
                {tour.more.items.map((item) => (
                  <a className="more-card" key={item.href} href={item.href}>
                    <b>{item.name}</b>
                    <span>{t(item.text, lang)}</span>
                    <small>{item.tech}</small>
                    <em>{t(tour.more.open, lang)}</em>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="sec services" id="services" data-surface="light" aria-labelledby="srv-t">
          <div className="wrap srv-grid">
            <div className="srv-head">
              <h2 id="srv-t">{t(services.title, lang)}</h2>
              <p>{t(services.intro, lang)}</p>
              <p>{t(services.method, lang)}</p>
              <p>{t(services.partners, lang)}</p>
            </div>
            <ul className="srv-list">
              {services.items.map((s, i) => (
                <li key={i}>
                  <h3>{t(s.title, lang)}</h3>
                  <p>{t(s.text, lang)}</p>
                  <p className="srv-proof"><b>{t(s.label, lang)}:</b> {t(s.proof, lang)}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="wrap srv-more" id="examples">
            <h3>{t(examples.title, lang)}</h3>
            <p>{t(examples.intro, lang)}</p>
            <Examples
              label={t(examples.title, lang)}
              items={[
                {
                  id: "jobs", kind: t(examples.software, lang), name: t(examples.jobs, lang), intro: t(jobsExample.intro, lang),
                  panel: (
                    <Jobs
                      phone={t(jobsExample.phone, lang)}
                      office={t(jobsExample.office, lang)}
                      done={t(jobsExample.done, lang)}
                      jobs={jobsExample.jobs.map((j) => ({
                        id: j.id, customer: t(j.customer, lang), work: t(j.work, lang),
                        planned: `${t(jobsExample.planned, lang)} ${day(j.date)}`, next: `${t(jobsExample.next, lang)} ${day(j.next)}`,
                      }))}
                    />
                  ),
                },
                {
                  id: "order", kind: t(examples.software, lang), name: t(examples.order, lang), intro: t(orderExample.intro, lang),
                  panel: <OrderExample locale={dateLocale[lang]} priceCents={orderExample.priceCents} stock={orderExample.stock} text={{
                    title: t(orderExample.title, lang), customerLabel: t(orderExample.customerLabel, lang), customer: t(orderExample.customer, lang),
                    itemLabel: t(orderExample.itemLabel, lang), item: t(orderExample.item, lang), qtyLabel: t(orderExample.qtyLabel, lang),
                    less: t(orderExample.less, lang), more: t(orderExample.more, lang), resultTitle: t(orderExample.resultTitle, lang),
                    stockLabel: t(orderExample.stockLabel, lang), deliveryLabel: t(orderExample.deliveryLabel, lang),
                    invoiceLabel: t(orderExample.invoiceLabel, lang), note: t(orderExample.note, lang),
                  }} />,
                },
                {
                  id: "request", kind: t(examples.withAi, lang), name: t(examples.request, lang), intro: t(requestExample.intro, lang),
                  panel: <RequestExample
                    href={`/${lang}/bcm/`}
                    message={requestExample.message.map((m) => ({ before: t(m.before, lang), marked: t(m.marked, lang) }))}
                    facts={requestExample.facts.map((f) => ({ name: t(f.name, lang), value: t(f.value, lang) }))}
                    text={{
                      title: t(requestExample.title, lang), resultTitle: t(requestExample.resultTitle, lang), jobLabel: t(requestExample.jobLabel, lang),
                      replyLabel: t(requestExample.replyLabel, lang), waiting: t(requestExample.waiting, lang), created: t(requestExample.created, lang),
                      ready: t(requestExample.ready, lang), approve: t(requestExample.approve, lang), again: t(requestExample.again, lang),
                      note: t(requestExample.note, lang), link: t(requestExample.link, lang),
                    }}
                  />,
                },
              ]}
            />
          </div>

          <div className="wrap srv-more">
            <h3>{t(steps.title, lang)}</h3>
            <p>{t(steps.intro, lang)}</p>
            <ol className="phases">
              {steps.items.map((s, i) => (
                <li key={i}>
                  <h4>{t(s.name, lang)}</h4>
                  <p>{t(s.text, lang)}</p>
                </li>
              ))}
            </ol>
            <div className="srv-end">
              <p>{t(services.ctaText, lang)}</p>
              <a className="btn b-ink" href="#contact" data-topic="project">{t(services.cta, lang)}</a>
              <p className="srv-free">{t(services.free, lang)}</p>
            </div>
          </div>
        </section>

        <section className="sec trace" data-glow id="how" aria-labelledby="how-t">
          <div className="grid" aria-hidden="true" />
          <div className="grid-hot" aria-hidden="true" />
          <div className="wrap">
            <div className="sec-head">
              <h2 id="how-t">{t(trace.title, lang)}</h2>
              <p>{t(trace.intro, lang)}</p>
            </div>
            <Trace scenarios={scenarios} nodes={nodes} actionsLabel={t(trace.actionsLabel, lang)} mapLabel={t(trace.mapLabel, lang)} replayLabel={t(trace.replay, lang)} />
          </div>
        </section>

        <section className="sec pillars" data-surface="light" aria-labelledby="pil-t">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="pil-t">{t(pillars.title, lang)}</h2>
              <p>{t(pillars.intro, lang)}</p>
            </div>
            <div className="pil-grid">
              {pillars.items.map((p) => (
                <article className="pil" key={p.icon}>
                  <PillarIcon kind={p.icon} />
                  <h3>{t(p.title, lang)}</h3>
                  <p>{t(p.text, lang)}</p>
                  <h4>{t(pillars.evidenceTitle, lang)}</h4>
                  <ul className="ev">
                    {p.evidence.map((e, i) => (
                      <li key={i}><b>{t(e.name, lang)}</b>{t(e.text, lang)}</li>
                    ))}
                  </ul>
                  <p className="tech">{t(p.tech, lang)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec about" id="about" data-surface="light" aria-labelledby="about-t">
          <div className="wrap about-grid">
            <div className="about-text">
              {site.photo && (
                // Plain <img>: the photo is a small file served from public/.
                // eslint-disable-next-line @next/next/no-img-element
                <img className="photo" src={site.photo} alt={t(about.photoAlt, lang)} width={112} height={112} loading="lazy" />
              )}
              <h2 id="about-t">{t(about.title, lang)}</h2>
              {about.paragraphs.map((p, i) => <p key={i}>{t(p, lang)}</p>)}
            </div>
            <ol className="tl" aria-label={t(about.timelineLabel, lang)}>
              {timeline(lang).map((r) => (
                <li key={r.id} className={r.past ? "past" : undefined}>
                  <span className="when">{r.when}</span>
                  <div>
                    <b>{r.title}</b>
                    <span className="kind">{r.kind}</span>
                    {r.points.length === 1 && <p>{r.points[0]}</p>}
                    {r.points.length > 1 && <ul>{r.points.map((p, i) => <li key={i}>{p}</li>)}</ul>}
                    {r.link && <a className="tl-link" href={r.link.href}>{r.link.label}</a>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec contact" data-glow id="contact" aria-labelledby="contact-t">
          <div className="grid" aria-hidden="true" />
          <div className="grid-hot" aria-hidden="true" />
          <div className="wrap contact-in">
            <h2 id="contact-t">{t(contact.title, lang)}</h2>
            <p>{t(contact.text, lang)}</p>
            <p className="contact-more">
              <span>{t(contact.direct, lang)}</span>
              <a href={site.whatsapp}><Icon name="WhatsApp" />WhatsApp</a>
              <a href={site.linkedin}><Icon name="LinkedIn" />LinkedIn</a>
              <a href={mailto(lang)}><Icon name="Email" />{site.email}</a>
              {site.cv && <a href={site.cv}>{t(contact.cv, lang)}</a>}
            </p>
            <ContactForm
              locale={dateLocale[lang]}
              text={Object.fromEntries(Object.entries(form).map(([k, v]) => [k, t(v, lang)])) as Record<keyof typeof form, string>}
              privacyHref={`/${lang}/privacy/`}
              email={site.email}
              emailHref={mailto(lang)}
            />
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
