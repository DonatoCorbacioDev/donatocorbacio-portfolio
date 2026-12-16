"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { BrowserChrome } from "@/components/BrowserChrome";

type Tab = { id: string; title: string; text: string; alt: string; img: StaticImageData; fit?: boolean };

// Tabs that follow the WAI-ARIA pattern: arrow keys move between them, only the
// selected one is in the tab order, and one panel crossfades its screenshot.
export default function Tour({ label, tabs, note, openLabel }: { label: string; tabs: Tab[]; note: string; openLabel: string }) {
  const [sel, setSel] = useState(0);
  // The tabs are a column on wide screens and a scrolling row below 1100px.
  const [row, setRow] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(max-width: 1100px)");
    const update = () => setRow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number, focus = false) => {
    setSel(i);
    if (focus) {
      const b = refs.current[i];
      b?.focus();
      b?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    const n = tabs.length;
    const move: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key in move) select((i + move[e.key] + n) % n, true);
    else if (e.key === "Home") select(0, true);
    else if (e.key === "End") select(n - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <div className="tour-grid">
      <div className="tabs" role="tablist" aria-label={label} aria-orientation={row ? "horizontal" : "vertical"}>
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`tab-${tab.id}`}
            aria-controls="tour-panel"
            aria-selected={sel === i}
            tabIndex={sel === i ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <b>{tab.title}</b>
            <span>{tab.text}</span>
          </button>
        ))}
      </div>
      <div className="tour-shot" role="tabpanel" id="tour-panel" aria-labelledby={`tab-${tabs[sel].id}`} tabIndex={0}>
        <figure className="frame shot-frame">
          <BrowserChrome />
          <div className="shots">
            {tabs.map((tab, i) => (
              <Image
                key={tab.id}
                src={tab.img}
                alt={tab.alt}
                aria-hidden={sel !== i}
                className={`${tab.fit ? "fit " : ""}${sel === i ? "on" : ""}`}
              />
            ))}
          </div>
        </figure>
        <p className="tour-note">
          {note}{" "}
          <a href={tabs[sel].img.src} target="_blank" rel="noopener">{openLabel}</a>
        </p>
      </div>
    </div>
  );
}
