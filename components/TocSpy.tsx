"use client";

import { useEffect } from "react";

// Highlights, in the table of contents, the section being read.
export default function TocSpy() {
  useEffect(() => {
    const links = new Map<string, HTMLAnchorElement>();
    document.querySelectorAll<HTMLAnchorElement>(".toc a").forEach((a) => links.set(a.hash.slice(1), a));
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        const first = [...links.keys()].find((id) => visible.has(id));
        links.forEach((a, id) => {
          const on = id === first;
          a.classList.toggle("on", on);
          if (on) a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-90px 0px -55% 0px" },
    );
    document.querySelectorAll(".cs-sec").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return null;
}
