"use client";

import { useEffect, useRef } from "react";

// Custom cursor and magnetic buttons, for mouse and pen only, never with
// reduced motion. The ring changes with what is under it: a filled circle on
// links and buttons, a rounded square on screenshots, a caret on text.
export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const ring = ringRef.current!;
    const dot = dotRef.current!;
    const root = document.documentElement;
    let x = -100, y = -100, rx = x, ry = y, started = false, mode = "", raf = 0, running = false;
    root.classList.add("cur-on");

    const setMode = (m: string) => {
      if (m === mode) return;
      ring.classList.remove("hot", "shot", "text");
      if (m) ring.classList.add(m);
      mode = m;
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate(${x}px,${y}px)`;
      if (!started) {
        rx = x;
        ry = y;
        started = true;
      }
      const el = e.target as Element;
      if (el.closest("a,button,[role=tab]")) setMode("hot");
      else if (el.closest(".frame")) setMode("shot");
      else if (el.closest("h1,h2,h3,.lede,.card b,.card q,p,.ev li,.tl b")) {
        setMode("text");
        ring.style.setProperty("--th", Math.round(parseFloat(getComputedStyle(el).fontSize) * 1.1) + "px");
      } else setMode("");
      const light = !!el.closest('.frame,.card,[data-surface="light"]');
      root.style.setProperty("--cur", light ? "var(--accent-on-white)" : "var(--accent)");
      root.classList.remove("cur-out");
      wake();
    };
    const onLeave = () => root.classList.add("cur-out");
    const onDown = () => {
      ring.classList.add("down");
      const r = document.createElement("div");
      r.className = "cur-ripple";
      r.setAttribute("aria-hidden", "true");
      r.style.transform = `translate(${x}px,${y}px)`;
      document.body.appendChild(r);
      r.addEventListener("animationend", () => r.remove());
    };
    const onUp = () => ring.classList.remove("down");
    const loop = () => {
      const k = mode === "text" ? 0.35 : 0.2;
      rx += (x - rx) * k;
      ry += (y - ry) * k;
      const dx = x - rx, dy = y - ry, d = Math.hypot(dx, dy);
      let tf = `translate(${rx.toFixed(1)}px,${ry.toFixed(1)}px)`;
      if (!mode && d > 1) {
        const st = Math.min(d / 140, 0.28);
        tf += ` rotate(${Math.atan2(dy, dx)}rad) scale(${1 + st},${1 - st})`;
      }
      ring.style.transform = tf;
      // stop when the ring has caught up; the next pointer move restarts it
      if (d < 0.1) running = false;
      else raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);

    // magnetic buttons
    const btns = [...document.querySelectorAll<HTMLElement>(".btn")];
    const magnet = (e: PointerEvent) => {
      const b = e.currentTarget as HTMLElement;
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    };
    const release = (e: PointerEvent) => ((e.currentTarget as HTMLElement).style.transform = "");
    btns.forEach((b) => {
      b.addEventListener("pointermove", magnet);
      b.addEventListener("pointerleave", release);
    });

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("cur-on");
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
      btns.forEach((b) => {
        b.removeEventListener("pointermove", magnet);
        b.removeEventListener("pointerleave", release);
      });
    };
  }, []);

  return (
    <>
      <div className="cur-ring" ref={ringRef} aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="50" y1="-14" x2="50" y2="-4" />
          <line x1="104" y1="50" x2="114" y2="50" />
          <line x1="50" y1="104" x2="50" y2="114" />
          <line x1="-14" y1="50" x2="-4" y2="50" />
        </svg>
      </div>
      <div className="cur-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
}
