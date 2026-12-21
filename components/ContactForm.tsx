"use client";

import { useEffect, useRef, useState } from "react";
import type { form } from "@/content/home";

type Props = { text: Record<keyof typeof form, string>; privacyHref: string };

// Sends the message to worker/index.mjs. If it fails, the text stays in the
// fields and the visitor is told to use email instead.
export default function ContactForm({ text: t, privacyHref }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [hint, setHint] = useState<"hint" | "projectHint" | "cvHint">("hint");
  const message = useRef<HTMLTextAreaElement>(null);
  const done = useRef<HTMLDivElement>(null);

  // Some buttons change the hint, so visitors know what to write about. The CV
  // button also writes the message, unless there is already some text.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const button = (e.target as Element).closest<HTMLElement>("[data-topic]");
      if (!button) return;
      const cv = button.dataset.topic === "cv";
      setHint(cv ? "cvHint" : "projectHint");
      if (cv && message.current && !message.current.value) message.current.value = t.cvMessage;
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [t.cvMessage]);

  useEffect(() => {
    if (state === "sent") done.current?.focus();
  }, [state]);

  async function submit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setState(res.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  }

  if (state === "sent") {
    return (
      <div className="form-card" ref={done} tabIndex={-1} role="status">
        <h3>{t.sentTitle}</h3>
        <p>{t.sentText}</p>
      </div>
    );
  }

  return (
    <form className="form-card" method="post" action="/api/contact" aria-label={t.label} onSubmit={submit}>
      <label htmlFor="f-message">{t.message}</label>
      <p id="f-hint">{t[hint]}</p>
      <textarea ref={message} id="f-message" name="message" rows={4} maxLength={3000} aria-describedby="f-hint" required />
      <label htmlFor="f-email">{t.email}</label>
      <input id="f-email" name="email" type="email" autoComplete="email" maxLength={254} required />
      <label htmlFor="f-name">{t.name}</label>
      <input id="f-name" name="name" type="text" autoComplete="name" maxLength={70} />
      <label htmlFor="f-call">{t.call}</label>
      <p id="f-call-hint">{t.callHint}</p>
      <input id="f-call" name="call" type="text" autoComplete="off" maxLength={120} aria-describedby="f-call-hint" />
      <div className="trap" aria-hidden="true">
        <label htmlFor="f-website">{t.trap}</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p>{t.privacy} <a href={privacyHref}>{t.privacyLink}</a></p>
      <button type="submit" className="btn" aria-disabled={state === "sending"}>
        {state === "sending" ? t.sending : t.send}
      </button>
      <p className="form-error" role="alert">{state === "failed" ? t.failed : ""}</p>
      <noscript><p>{t.noScript}</p></noscript>
    </form>
  );
}
