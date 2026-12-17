import Image from "next/image";
import { hero } from "@/content/home";
import { demoUrl } from "@/content/profile";
import { t, type Locale } from "@/lib/i18n";
import HeroMotion from "@/components/HeroMotion";
import { BrowserChrome } from "@/components/BrowserChrome";
import home from "@/assets/img/bcm-home.webp";
import aiPanel from "@/assets/img/bcm-ai-panel.webp";
import phone from "@/assets/img/bcm-mobile-home.webp";

const icons = [
  <svg key="doc" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M9 1.5H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V5.5z" /><path d="M9 1.5v4h4" /></svg>,
  <svg key="star" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M8 1.5l1.6 3.6 3.9.4-2.9 2.6.8 3.9L8 10l-3.4 2 .8-3.9L2.5 5.5l3.9-.4z" /></svg>,
  <svg key="check" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>,
];

export default function Hero({ lang }: { lang: Locale }) {
  return (
    <section className="hero" data-glow aria-labelledby="t">
      <div className="grid" aria-hidden="true" />
      <div className="grid-hot" aria-hidden="true" />
      <div className="wrap hero-text">
        <p className="status in-fade">
          <span className="dot" aria-hidden="true" />
          {t(hero.status, lang)}
        </p>
        <h1 id="t">
          {hero.lines.map((line, i) => (
            <span className="ln" key={i}>
              <span>{t(line, lang)}</span>{" "}
            </span>
          ))}
        </h1>
        <p className="lede in-fade" style={{ animationDelay: ".35s" }}>
          {t(hero.lede, lang)} <b>{t(hero.ledeStrong, lang)}</b>
        </p>
        <div className="actions in-fade" style={{ animationDelay: ".45s" }}>
          <a className="btn b1" href="#work">
            {t(hero.primary, lang)}
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4" /></svg>
          </a>
          <a className="btn b2" href={demoUrl(lang)}>{t(hero.demo, lang)}</a>
        </div>
      </div>
      <div className="stage" role="group" aria-label={t(hero.stageLabel, lang)}>
        <div className="tilt" id="tilt">
          <figure className="frame browser">
            <BrowserChrome />
            <Image src={home} alt={t(hero.alts.home, lang)} preload loading="eager" fetchPriority="high" />
          </figure>
          <figure className="frame ai">
            <Image src={aiPanel} alt={t(hero.alts.ai, lang)} />
          </figure>
          <figure className="frame phone">
            <Image src={phone} alt={t(hero.alts.phone, lang)} />
          </figure>
        </div>
        <ol className="feed" id="feed" aria-label={t(hero.feedLabel, lang)}>
          {hero.feed.map((card, i) => (
            <li className="card" key={i}>
              <span className="ic">{icons[i]}</span>
              <span>
                <b>{t(card.title, lang)}</b>
                {"text" in card && card.text && t(card.text, lang)}
                {"quote" in card && card.quote && <q>{t(card.quote, lang)}</q>}
              </span>
            </li>
          ))}
        </ol>
      </div>
      {/* Without JavaScript the cards would stay hidden: show them as they are. */}
      <noscript>
        <style>{".feed .card{opacity:1;transform:none}"}</style>
      </noscript>
      <HeroMotion />
    </section>
  );
}
