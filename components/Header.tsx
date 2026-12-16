"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/dictionaries";
import type { Locale } from "@/lib/i18n";
import { person, site } from "@/content/profile";

type Props = { dict: Dictionary; lang: Locale };

// Fixed header. It reads the section underneath it: over a light section it
// turns white, over the blue ones it stays blue with a blur.
export default function Header({ dict, lang }: Props) {
  const ref = useRef<HTMLElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const other = lang === "en" ? "it" : "en";

  useEffect(() => {
    const top = ref.current!;
    let ticking = false;
    const update = () => {
      const under = document
        .elementsFromPoint(innerWidth / 2, 70)
        .find((el) => el.matches("section, footer"));
      const light = !!under?.matches('[data-surface="light"]');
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
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const items = [
    { href: "#work", label: dict.nav.work },
    { href: "#how", label: dict.nav.how },
    { href: "#about", label: dict.nav.about },
    { href: "#contact", label: dict.nav.contact },
  ];
  const langLink = (
    <a href={`/${other}/`} hrefLang={other} lang={other} aria-label={dict.languageSwitch.ariaLabel}>
      {dict.languageSwitch.label}
    </a>
  );

  return (
    <header ref={ref} className={`top${open ? " menu-open" : ""}`}>
      <div className="wrap">
        <a className="brand" href={`/${lang}/`}>
          <span className="mark" aria-hidden="true">
            <span>DC</span>
          </span>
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
      </nav>
    </header>
  );
}
