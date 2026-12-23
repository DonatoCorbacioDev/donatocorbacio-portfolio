"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/dictionaries";
import { languageNames, switcherOrder, type Locale } from "@/lib/i18n";
import { person, site } from "@/content/profile";
import Icon from "@/components/Icon";
import Flag from "@/components/Flag";
import Logo from "@/components/Logo";

// `path` is the page below the language folder ("" for the homepage, "bcm/" for the case study).
type Props = { dict: Dictionary; lang: Locale; path?: string };

// Fixed header. It reads the section underneath it: over a light section it
// turns white, over the blue ones it stays blue with a blur.
export default function Header({ dict, lang, path = "" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const top = ref.current!;
    const bar = top.querySelector<HTMLElement>(".wrap")!;
    let ticking = false;
    const update = () => {
      const under = document.elementFromPoint(innerWidth / 2, bar.offsetHeight + 2);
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
    // The bar grows when the visitor enlarges the text: its real height also
    // sets where the page stops when a link jumps to a section.
    const size = new ResizeObserver(() => {
      document.documentElement.style.setProperty("--bar", `${bar.offsetHeight}px`);
      onScroll();
    });
    size.observe(bar);
    update();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      size.disconnect();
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
    { href: `/${lang}/#services`, label: dict.nav.services },
    { href: `/${lang}/#how`, label: dict.nav.how },
    { href: `/${lang}/#about`, label: dict.nav.about },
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
          <Logo />
          <span className="sr-only">{person.name}</span>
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
        <span className="social top-social">
          <a href={site.whatsapp} title="WhatsApp"><Icon name="WhatsApp" /><span className="sr-only">WhatsApp</span></a>
          <a href={site.linkedin} title="LinkedIn"><Icon name="LinkedIn" /><span className="sr-only">LinkedIn</span></a>
          <a href={site.github} title="GitHub"><Icon name="GitHub" /><span className="sr-only">GitHub</span></a>
          <a href={site.instagram} title="Instagram"><Icon name="Instagram" /><span className="sr-only">Instagram</span></a>
        </span>
        <a className="top-cta" href={`/${lang}/#contact`}>{dict.nav.write}</a>
        <button
          ref={btn}
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="mnav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="bars" aria-hidden="true" />
          <span className="menu-t">{dict.menu}</span>
        </button>
      </div>
      <nav className="mnav" id="mnav" aria-label={dict.mainNav} hidden={!open} onClick={(e) => (e.target as Element).closest("a") && setOpen(false)}>
        {items.map((i) => (
          <a key={i.href} href={i.href}>
            {i.label}
          </a>
        ))}
        <a href={`/${lang}/#contact`}>{dict.nav.contact}</a>
        {langLink}
        {site.cv && <a href={site.cv}>{dict.cv}</a>}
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
