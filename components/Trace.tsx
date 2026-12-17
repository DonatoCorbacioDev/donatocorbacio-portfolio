"use client";

import { useEffect, useRef, useState } from "react";
import type { NodeId } from "@/content/home";

type Step = { at: string; hops: NodeId[]; text: string };
type Scenario = { id: string; label: string; steps: Step[] };
type Props = {
  scenarios: Scenario[];
  nodes: Record<NodeId, [string, string]>;
  actionsLabel: string;
  mapLabel: string;
  replayLabel: string;
};

// Node centres in the SVG (viewBox 760 x 370). Every node is 128 x 48.
const POS: Record<NodeId, [number, number]> = {
  browser: [74, 190], caddy: [240, 190], web: [420, 80], api: [420, 270],
  redis: [640, 40], mysql: [640, 112], files: [640, 184], clamav: [640, 256], ollama: [640, 328],
};

// Hand-routed connections, as drawn from BCM's production compose file.
const EDGES: Record<string, string> = {
  "browser-caddy": "M138 190 H176",
  "caddy-web": "M304 190 H330 V80 H356",
  "caddy-api": "M304 190 H330 V270 H356",
  "api-redis": "M484 270 H540 V40 H576",
  "api-mysql": "M484 270 H540 V112 H576",
  "api-files": "M484 270 H540 V184 H576",
  "api-clamav": "M484 270 H540 V256 H576",
  "api-ollama": "M484 270 H540 V328 H576",
};

type Status = "now" | "done" | "";

// "Follow a request": a signal travels the architecture one step at a time.
// It starts once when the section comes into view; after that the visitor
// chooses. With reduced motion the whole path is shown at once, without movement.
export default function Trace({ scenarios, nodes, actionsLabel, mapLabel, replayLabel }: Props) {
  const [cur, setCur] = useState(0);
  const [runId, setRunId] = useState(0);
  const [steps, setSteps] = useState<Status[]>([]);
  const [lit, setLit] = useState<{ nodes: Set<NodeId>; edges: Set<string>; now: NodeId | null }>({ nodes: new Set(), edges: new Set(), now: null });
  const [finished, setFinished] = useState(false);
  const mapRef = useRef<SVGSVGElement>(null);
  const sigRef = useRef<SVGCircleElement>(null);
  const pathRefs = useRef<Record<string, SVGPathElement | null>>({});
  const sectionStarted = useRef(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const startRef = useRef(() => {});
  // The first run, started by scrolling, shows the finished path without motion
  // (WCAG 2.2.2). Motion plays only when someone picks an action.
  const animate = useRef(false);

  const scenario = scenarios[cur];
  const used = new Set(scenario.steps.flatMap((s) => s.hops));

  // Start once, when the section is on screen.
  useEffect(() => {
    const el = wrapRef.current!;
    const io = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting && !sectionStarted.current) startRef.current();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const list = scenarios[cur].steps;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const map = mapRef.current!;
    const sig = sigRef.current!;
    let cancelled = false;
    const litNodes = new Set<NodeId>();
    const litEdges = new Set<string>();
    const push = (now: NodeId | null) => setLit({ nodes: new Set(litNodes), edges: new Set(litEdges), now });
    const edgeOf = (a: NodeId, b: NodeId) => (EDGES[`${a}-${b}`] ? { key: `${a}-${b}`, rev: false } : EDGES[`${b}-${a}`] ? { key: `${b}-${a}`, rev: true } : null);

    if (runId === 0) return; // not started yet: show the empty diagram and the list

    const showAll = () => {
      list.forEach((s) => s.hops.forEach((h, i) => {
        litNodes.add(h);
        if (i) {
          const e = edgeOf(s.hops[i - 1], h);
          if (e) litEdges.add(e.key);
        }
      }));
      push(null);
      setSteps(list.map(() => "done"));
      setFinished(true);
    };
    if (reduce || !animate.current) {
      showAll();
      return;
    }

    const visible = getComputedStyle(map).display !== "none";
    // Pending pauses are cleared when the run stops, so an old run can never
    // touch the signal of a new one.
    const timers: number[] = [];
    const wait = (ms: number) => new Promise((r) => timers.push(window.setTimeout(r, ms)));
    // Where the signal is now. Edges stop at the border of each box, so the
    // signal crosses the box in a straight line before taking the next edge,
    // all at one constant speed: it never jumps from one side to the other.
    let at: [number, number] = POS[list[0].hops[0]];
    const SPEED = 0.6; // SVG units per millisecond
    const travel = (a: NodeId, b: NodeId) =>
      new Promise<void>((res) => {
        const e = edgeOf(a, b);
        const p = e && pathRefs.current[e.key];
        if (!e || !p) return res();
        litEdges.add(e.key);
        push(a);
        const len = p.getTotalLength();
        const from = at;
        const st = p.getPointAtLength(e.rev ? len : 0);
        const gap = Math.hypot(st.x - from[0], st.y - from[1]);
        const total = gap + len;
        const dur = total / SPEED;
        const t0 = performance.now();
        const frame = (now: number) => {
          if (cancelled) return res();
          const k = Math.min((now - t0) / dur, 1);
          const d = k * total;
          let x: number, y: number;
          if (d < gap) {
            x = from[0] + ((st.x - from[0]) * d) / gap;
            y = from[1] + ((st.y - from[1]) * d) / gap;
          } else {
            const pt = p.getPointAtLength(e.rev ? len - (d - gap) : d - gap);
            x = pt.x;
            y = pt.y;
          }
          sig.setAttribute("cx", String(x));
          sig.setAttribute("cy", String(y));
          if (k < 1) requestAnimationFrame(frame);
          else {
            at = [x, y];
            res();
          }
        };
        requestAnimationFrame(frame);
      });

    (async () => {
      const [sx, sy] = POS[list[0].hops[0]];
      sig.setAttribute("cx", String(sx));
      sig.setAttribute("cy", String(sy));
      sig.classList.toggle("on", visible);
      for (let i = 0; i < list.length; i++) {
        if (cancelled) return;
        const s = list[i];
        setSteps(list.map((_, j) => (j < i ? "done" : j === i ? "now" : "")));
        litNodes.add(s.hops[0]);
        push(s.hops[0]);
        if (visible) {
          for (let h = 1; h < s.hops.length; h++) {
            await travel(s.hops[h - 1], s.hops[h]);
            if (cancelled) return;
            litNodes.add(s.hops[h]);
            push(s.hops[h]);
          }
          // A gentle pulse while the step is read, so the pause looks like work.
          sig.classList.add("wait");
          await wait(s.hops.length === 1 ? 1300 : 750);
          sig.classList.remove("wait");
        } else {
          await wait(2200);
        }
      }
      if (cancelled) return;
      setSteps(list.map(() => "done"));
      push(null);
      sig.classList.remove("on", "wait");
      setFinished(true);
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      sig.classList.remove("wait");
    };
  }, [cur, runId, scenarios]);

  // Every run starts from a clean state; the effect above then plays it.
  const start = (i: number, motion = true) => {
    sectionStarted.current = true;
    animate.current = motion;
    sigRef.current?.classList.remove("on");
    setFinished(false);
    setSteps([]);
    setLit({ nodes: new Set(), edges: new Set(), now: null });
    setCur(i);
    setRunId((r) => r + 1);
  };

  useEffect(() => {
    startRef.current = () => start(cur, false);
  });

  return (
    <div ref={wrapRef}>
      <div className="scen" role="group" aria-label={actionsLabel}>
        {scenarios.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={cur === i} onClick={() => start(i)}>
            {s.label}
          </button>
        ))}
      </div>
      <div className="trace-grid">
        <svg className="map" ref={mapRef} viewBox="0 0 760 370" role="img" aria-label={mapLabel}>
          <g className="edges">
            {Object.entries(EDGES).map(([k, d]) => (
              <path
                key={k}
                d={d}
                ref={(el) => {
                  pathRefs.current[k] = el;
                }}
                className={lit.edges.has(k) ? "lit" : undefined}
              />
            ))}
          </g>
          <g className="nodes">
            {(Object.keys(POS) as NodeId[]).map((id) => {
              const cls = [lit.nodes.has(id) && "lit", lit.now === id && "now", !used.has(id) && "dim"].filter(Boolean).join(" ");
              return (
                <g key={id} transform={`translate(${POS[id][0]} ${POS[id][1]})`} className={cls || undefined}>
                  <rect x="-64" y="-24" width="128" height="48" rx="10" />
                  <text y="-3">{nodes[id][0]}</text>
                  <text className="sub" y="14">{nodes[id][1]}</text>
                </g>
              );
            })}
          </g>
          <circle className="sig" ref={sigRef} r="6" cx="-20" cy="-20" />
        </svg>
        <div className="steps-wrap">
          <ol className="steps">
            {scenario.steps.map((s, i) => (
              <li key={`${scenario.id}-${i}`} className={steps[i] || undefined} aria-current={steps[i] === "now" ? "step" : undefined}>
                <b>{s.at}</b>
                {s.text}
              </li>
            ))}
          </ol>
          <button className={`replay${finished ? " show" : ""}`} type="button" onClick={() => {
              // The button hides while the run plays, so focus moves to the
              // action being replayed instead of staying on a hidden control.
              wrapRef.current?.querySelector<HTMLButtonElement>('.scen [aria-pressed="true"]')?.focus();
              start(cur);
            }}
            tabIndex={finished ? 0 : -1}
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" />
              <path d="M2.5 2.5v3h3" />
            </svg>
            {replayLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
