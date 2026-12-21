"use client";

import { useState } from "react";

type Key = "title" | "resultTitle" | "jobLabel" | "replyLabel" | "waiting" | "created" | "ready" | "approve" | "again" | "note" | "link";
type Props = {
  text: Record<Key, string>;
  message: { before: string; marked: string }[];
  facts: { name: string; value: string }[];
  href: string;
};

// AI reads, a person approves, then the software does the repetitive steps.
// The reading is prepared in advance: no model is called from this page.
export default function RequestExample({ text: t, message, facts, href }: Props) {
  const [approved, setApproved] = useState(false);

  return (
    <div className="jobs">
      <div>
        <h4>{t.title}</h4>
        {message.map((m) => <p key={m.marked} className="ex-line">{m.before} <mark>{m.marked}</mark></p>)}
      </div>
      <div className="jobs-office">
        <h4>{t.resultTitle}</h4>
        <dl>{facts.map((f) => <div key={f.name}><dt>{f.name}</dt><dd>{f.value}</dd></div>)}</dl>
        <dl className="ex-after" aria-live="polite">
          <div data-done={approved || undefined}><dt>{t.jobLabel}</dt><dd>{approved ? t.created : t.waiting}</dd></div>
          <div data-done={approved || undefined}><dt>{t.replyLabel}</dt><dd>{approved ? t.ready : t.waiting}</dd></div>
        </dl>
        <button type="button" className="ex-approve" onClick={() => setApproved(!approved)}>{approved ? t.again : t.approve}</button>
      </div>
      <p className="jobs-note">{t.note} <a href={href}>{t.link}</a></p>
    </div>
  );
}
