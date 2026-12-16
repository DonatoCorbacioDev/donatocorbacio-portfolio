"use client";

import { useEffect } from "react";

// The blueprint grid lights up under the pointer, in every blue section that
// has a .grid-hot layer (marked with data-glow). Mouse and pen only: on touch
// screens there is no pointer to follow.
export default function GridGlow() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let current: HTMLElement | null = null;
    const off = (el: HTMLElement | null) => el?.style.setProperty("--mx", "-999px");

    const onMove = (e: PointerEvent) => {
      const section = (e.target as Element).closest?.<HTMLElement>("[data-glow]") ?? null;
      if (current && current !== section) off(current);
      current = section;
      if (!section) return;
      const r = section.getBoundingClientRect();
      section.style.setProperty("--mx", `${e.clientX - r.left}px`);
      section.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const onLeave = () => {
      off(current);
      current = null;
    };

    addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
