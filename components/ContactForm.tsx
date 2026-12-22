"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { form } from "@/content/home";
import { callDays, callTimes } from "@/lib/callDays";

type Props = { text: Record<keyof typeof form, string>; privacyHref: string; locale: string; email: string; emailHref: string };

const never = () => () => {};
const todayInItaly = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Rome" });
const longDay = (d: Date, locale: string) => d.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

// Sends the message to worker/index.mjs. If it fails, the text stays in the
// fields and the visitor is told to use email instead.
export default function ContactForm({ text: t, privacyHref, locale, email, emailHref }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [hint, setHint] = useState<"hint" | "projectHint" | "cvHint">("hint");
  const message = useRef<HTMLTextAreaElement>(null);
  const [day, setDay] = useState("");
  // The page is built in advance, so the days are worked out in the browser.
  const today = useSyncExternalStore(never, todayInItaly, () => "");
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
    const { callDay, callTime, ...data } = Object.fromEntries(new FormData(e.currentTarget));
    if (callDay) data.call = `${longDay(new Date(String(callDay)), "it-IT")}, ${callTime || "qualsiasi orario"} (ora italiana)`;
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
      {/* Without JavaScript the message cannot be sent: show only the email address. */}
      <noscript>
        <style>{".form-card>:not(noscript){display:none}"}</style>
        <p>{t.noScript} <a href={emailHref}>{email}</a>.</p>
      </noscript>
      <label htmlFor="f-message">{t.message}</label>
      <p id="f-hint">{t[hint]}</p>
      <textarea ref={message} id="f-message" name="message" rows={4} maxLength={3000} aria-describedby="f-hint" required />
      <label htmlFor="f-email">{t.email}</label>
      <input id="f-email" name="email" type="email" autoComplete="email" maxLength={254} required />
      <label htmlFor="f-name">{t.name}</label>
      <input id="f-name" name="name" type="text" autoComplete="name" maxLength={70} />
      <fieldset aria-describedby="f-call-hint">
        <legend>{t.call}</legend>
        <p id="f-call-hint">{t.callHint}</p>
        <div className="call">
          <div>
            <label htmlFor="f-day">{t.callDay}</label>
            <select id="f-day" name="callDay" value={day} onChange={(e) => setDay(e.target.value)}>
              <option value="">{t.callNone}</option>
              {today && callDays(today).map((d) => {
                const value = d.toISOString().slice(0, 10);
                return <option key={value} value={value}>{longDay(d, locale)}</option>;
              })}
            </select>
          </div>
          {day && (
            <div>
              <label htmlFor="f-time">{t.callTime}</label>
              <select id="f-time" name="callTime">
                <option value="">{t.callAny}</option>
                {callTimes.map((time) => <option key={time}>{time}</option>)}
              </select>
            </div>
          )}
        </div>
      </fieldset>
      <div className="trap" aria-hidden="true">
        <label htmlFor="f-website">{t.trap}</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p>{t.privacy} <a href={privacyHref}>{t.privacyLink}</a></p>
      <button type="submit" className="btn" aria-disabled={state === "sending"}>
        {state === "sending" ? t.sending : t.send}
      </button>
      <p className="form-error" role="alert">{state === "failed" ? t.failed : ""}</p>
    </form>
  );
}
