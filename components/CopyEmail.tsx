"use client";

import { useEffect, useRef, useState } from "react";

type Props = { email: string; label: string; done: string };

// For visitors whose browser has no mail app behind mailto links. If the
// clipboard is blocked, the address itself is shown so it can be selected.
export default function CopyEmail({ email, label, done }: Props) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
      timer.current = setTimeout(() => setState("idle"), 2500);
    } catch {
      setState("failed");
    }
  }

  return (
    <div className="copy-mail">
      {state === "failed" ? (
        <span>{email}</span>
      ) : (
        <button type="button" onClick={copy}>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {state === "copied" ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M9 9h11v11H9zM15 9V4H4v11h5" />}
          </svg>
          {state === "copied" ? done : label}
        </button>
      )}
      <span className="sr-only" role="status">
        {state === "copied" ? done : state === "failed" ? email : ""}
      </span>
    </div>
  );
}
