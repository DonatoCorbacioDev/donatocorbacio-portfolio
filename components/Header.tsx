"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/dictionaries";
import { languageNames, switcherOrder, type Locale } from "@/lib/i18n";
import { person, site } from "@/content/profile";
import Social from "@/components/Social";
import Flag from "@/components/Flag";

// `path` is the page below the language folder ("" for the homepage, "bcm/" for the case study).
// `contactOnPage` is true when the page has its own #contact section.
type Props = { dict: Dictionary; lang: Locale; path?: string; contactOnPage?: boolean };

// Fixed header. It reads the section underneath it: over a light section it
// turns white, over the blue ones it stays blue with a blur.
export default function Header({ dict, lang, path = "", contactOnPage = false }: Props) {
  const ref = useRef<HTMLElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const top = ref.current!;
    let ticking = false;
    const update = () => {
      const under = document.elementFromPoint(innerWidth / 2, 70);
      const light = !!under?.closest('[data-surface="light"]');
      top.classList.toggle("solid", light);
      top.classList.toggle("over", !light && scrollY > 8);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    update();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    // Tab or Shift+Tab out of the header closes the menu, so it never covers
    // the element that receives focus.
    const top = ref.current!;
    const onFocusOut = (e: FocusEvent) => {
      if (!top.contains(e.relatedTarget as Node | null)) setOpen(false);
    };
    // Widening the window to the desktop layout closes the menu, so the panel
    // never stays open under the desktop navigation.
    const desktop = matchMedia("(min-width:1024px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    addEventListener("keydown", onKey);
    top.addEventListener("focusout", onFocusOut);
    desktop.addEventListener("change", onDesktop);
    return () => {
      removeEventListener("keydown", onKey);
      top.removeEventListener("focusout", onFocusOut);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const items = [
    { href: `/${lang}/#work`, label: dict.nav.work },
    { href: `/${lang}/#how`, label: dict.nav.how },
    { href: `/${lang}/#about`, label: dict.nav.about },
    { href: `/${lang}/#services`, label: dict.nav.services },
    { href: contactOnPage ? "#contact" : `/${lang}/#contact`, label: dict.nav.contact },
  ];
  const langLink = (
    <span className="langs">
      {switcherOrder.map((l) =>
        l === lang ? (
          <span key={l} className="lang is-current" title={languageNames[l]}>
            <Flag code={l} />
            <span className="sr-only">{languageNames[l]}</span>
          </span>
        ) : (
          <a key={l} className="lang" href={`/${l}/${path}`} hrefLang={l} lang={l} title={languageNames[l]}>
            <Flag code={l} />
            <span className="sr-only">{languageNames[l]}</span>
          </a>
        ),
      )}
    </span>
  );

  return (
    <header ref={ref} className={`top${open ? " menu-open" : ""}`}>
      <div className="wrap">
        <a className="brand" href={`/${lang}/`}>
          <svg className="mark" viewBox="4 8 56 48" aria-hidden="true" focusable="false">
            <mask id="mark-cut">
              <rect x="0" y="0" width="64" height="64" fill="#fff" />
              <path d="M48 20.5a14 14 0 1 0 0 23" fill="none" stroke="#000" strokeWidth="13" />
            </mask>
            <path d="M8 12h14a20 20 0 0 1 0 40H8z" mask="url(#mark-cut)" />
            <path className="mark-c" d="M48 20.5a14 14 0 1 0 0 23" />
          </svg>
          {person.name}
        </a>
        <nav className="nav" aria-label={dict.mainNav}>
          {items.map((i) => (
            <a key={i.href} href={i.href}>
              {i.label}
            </a>
          ))}
          {langLink}
          {site.cv && (
            <a className="cv" href={site.cv}>
              {dict.cv}
            </a>
          )}
        </nav>
        <Social lang={lang} className="social top-social" />
        <button
          ref={btn}
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="mnav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="bars" aria-hidden="true" />
          {dict.menu}
        </button>
      </div>
      <nav className="mnav" id="mnav" aria-label={dict.mainNav} hidden={!open} onClick={(e) => (e.target as Element).closest("a") && setOpen(false)}>
        {items.map((i) => (
          <a key={i.href} href={i.href}>
            {i.label}
          </a>
        ))}
        {langLink}
        {site.cv && <a href={site.cv}>{dict.cv}</a>}
        <Social lang={lang} className="social mnav-social" />
      </nav>
      {/* Without JavaScript the Menu button can't open anything: on small screens
          the header then scrolls with the page and shows the links as a list.
          The override sits in @layer base because Tailwind hides [hidden] with a
          layered !important, which beats any unlayered rule. */}
      <noscript>
        <style>{"@media (max-width:1023px){.top{position:relative;background:var(--hero)}.menu-btn{display:none}}@layer base{@media (max-width:1023px){.mnav[hidden]{display:grid!important}}}"}</style>
      </noscript>
    </header>
  );
}
