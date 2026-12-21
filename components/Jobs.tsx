"use client";

import { useState } from "react";

type Job = { id: string; customer: string; work: string; planned: string; next: string };
type Props = { phone: string; office: string; done: string; note: string; jobs: Job[] };

// The technician closes a job on the phone and the office sees it. Invented data.
export default function Jobs({ phone, office, done, note, jobs }: Props) {
  const [closed, setClosed] = useState<string[]>([]);
  const toggle = (id: string) => setClosed((c) => (c.includes(id) ? c.filter((d) => d !== id) : [...c, id]));

  return (
    <div className="jobs">
      <div className="jobs-phone">
        <h4>{phone}</h4>
        <ul>
          {jobs.map((j) => (
            <li key={j.id}>
              <p><b>{j.customer}</b>{j.work}</p>
              <button type="button" aria-pressed={closed.includes(j.id)} aria-label={`${done}: ${j.customer}`} onClick={() => toggle(j.id)}>{done}</button>
            </li>
          ))}
        </ul>
      </div>
      <div className="jobs-office">
        <h4>{office}</h4>
        <dl aria-live="polite">
          {jobs.map((j) => (
            <div key={j.id} data-done={closed.includes(j.id) || undefined}>
              <dt>{j.customer}</dt>
              <dd>{closed.includes(j.id) ? j.next : j.planned}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="jobs-note">{note}</p>
    </div>
  );
}
