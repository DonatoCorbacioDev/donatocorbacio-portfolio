"use client";

import { useEffect, useRef, useState } from "react";
import type { AskText } from "@/content/ask";
import Icon from "@/components/Icon";
import { inReplyHours } from "@/lib/callDays";

type Question = { id: string; q: string; a: string; link?: { label: string; href: string } };
type Props = { text: AskText<string>; questions: Question[]; whatsapp: string; contactHref: string };

// Panel in the corner with answers written in advance. What the visitor picks
// stays in the page: nothing is sent or stored. In working hours the footer
// says a reply usually comes the same day.
export default function Ask({ text: t, questions, whatsapp, contactHref }: Props) {
  const [open, setOpen] = useState(false);
  const [asked, setAsked] = useState<string[]>([]);
  const [soon, setSoon] = useState(false);
  const [covered, setCovered] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const last = useRef<HTMLDivElement>(null);

  // Over the contact form and the footer, and on phones over the main buttons,
  // it would hide things to click.
  useEffect(() => {
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      setCovered(seen.size > 0);
    });
    const phone = window.matchMedia("(max-width:600px)").matches;
    document.querySelectorAll(phone ? "#contact, .foot, .actions" : "#contact, .foot").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    last.current?.scrollIntoView({ block: "nearest" });
  }, [asked]);

  function close() {
    setOpen(false);
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
  }

  // A link inside the page: close the panel, or it would cover the destination.
  const follow = () => setOpen(false);

  function ask(id: string) {
    setAsked((a) => [...a, id]);
    // The button just pressed disappears, so the focus goes back to the panel.
    panel.current?.focus({ preventScroll: true });
  }

  const left = questions.filter((q) => !asked.includes(q.id));

  if (!open) {
    return (
      <button type="button" ref={opener} className="ask-open" data-covered={covered || undefined} aria-expanded={false} onClick={() => { setSoon(inReplyHours(new Date())); setOpen(true); }}>
        <Icon name="Chat" />
        <span>{t.open}</span>
      </button>
    );
  }

  return (
    <div className="ask" ref={panel} role="dialog" aria-labelledby="ask-t" tabIndex={-1}>
      <div className="ask-head">
        <h2 id="ask-t">{t.title}</h2>
        <button type="button" onClick={close} aria-label={t.close}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <div className="ask-body">
        <p className="ask-a">{t.intro}</p>
        <div role="log" aria-label={t.log}>
          {asked.map((id, i) => {
            const item = questions.find((q) => q.id === id)!;
            return (
              <div key={id} ref={i === asked.length - 1 ? last : undefined}>
                <p className="ask-q"><span className="sr-only">{t.you} </span>{item.q}</p>
                <p className="ask-a">
                  {item.a}
                  {item.link && <a href={item.link.href} onClick={follow}>{item.link.label}</a>}
                </p>
              </div>
            );
          })}
        </div>
        {left.length > 0 && (
          <ul className="ask-list" aria-label={t.list}>
            {left.map((q) => (
              <li key={q.id}><button type="button" onClick={() => ask(q.id)}>{q.q}</button></li>
            ))}
          </ul>
        )}
      </div>
      <div className="ask-foot">
        <p><b>{t.write}</b> {soon ? t.writeSoon : t.writeText}</p>
        <div>
          <a className="btn" href={whatsapp}><Icon name="WhatsApp" />WhatsApp</a>
          <a className="btn" href={contactHref} onClick={follow}><Icon name="Email" />{t.message}</a>
        </div>
      </div>
    </div>
  );
}
