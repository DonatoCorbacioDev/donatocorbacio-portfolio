"use client";

import { useEffect } from "react";

// Hero motion, all optional: the markup is complete without it.
// - the grid lights up under the pointer
// - the screenshots tilt flat as you scroll, and follow the pointer a little
// - the three cards play out a contract being read, while they are on screen
// Nothing moves when the system asks for reduced motion.
export default function HeroMotion() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    const stage = document.querySelector<HTMLElement>(".stage");
    const tilt = document.getElementById("tilt");
    const feed = document.getElementById("feed");
    if (!hero || !stage || !tilt || !feed) return;

    const cards = [...feed.querySelectorAll(".card")];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      cards.forEach((c) => c.classList.add("on"));
      return;
    }
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(target: Window | HTMLElement, type: K, fn: (e: WindowEventMap[K]) => void, opts?: AddEventListenerOptions) => {
      target.addEventListener(type, fn as EventListener, opts);
      cleanups.push(() => target.removeEventListener(type, fn as EventListener));
    };

    // tilt and parallax on scroll, desktop only
    let ticking = false;
    const onScroll = () => {
      if (innerWidth > 1100) {
        const k = Math.min(scrollY / 420, 1);
        tilt.style.setProperty("--rx", (16 * (1 - k)).toFixed(2) + "deg");
        tilt.style.setProperty("--sc", (0.94 + 0.06 * k).toFixed(3));
        stage.style.setProperty("--sy", Math.min(scrollY / 900, 1).toFixed(3));
      } else {
        tilt.style.removeProperty("--rx");
        tilt.style.removeProperty("--sc");
      }
      ticking = false;
    };
    on(window, "scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    }, { passive: true });
    on(window, "resize", onScroll);
    onScroll();

    // grid glow under the pointer
    on(hero, "pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", e.clientX - r.left + "px");
      hero.style.setProperty("--my", e.clientY - r.top + "px");
    });
    on(hero, "pointerleave", () => hero.style.setProperty("--mx", "-999px"));

    // pointer parallax, mouse and pen only
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      on(hero, "pointermove", (e) => {
        stage.style.setProperty("--px", (e.clientX / innerWidth * 2 - 1).toFixed(3));
        stage.style.setProperty("--py", (e.clientY / innerHeight * 2 - 1).toFixed(3));
      });
      on(hero, "pointerleave", () => {
        stage.style.setProperty("--px", "0");
        stage.style.setProperty("--py", "0");
      });
    }

    // the three cards, in a loop, only while visible
    let i = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const step = () => {
      if (i < cards.length) {
        cards[i].classList.add("on");
        i++;
        timer = setTimeout(step, i === cards.length ? 4200 : 1500);
      } else {
        cards.forEach((c) => c.classList.remove("on"));
        i = 0;
        timer = setTimeout(step, 900);
      }
    };
    const io = new IntersectionObserver((es) => {
      clearTimeout(timer);
      if (es[0].isIntersecting) timer = setTimeout(step, i ? 600 : 1700);
    });
    io.observe(feed);

    return () => {
      cleanups.forEach((f) => f());
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return null;
}
