"use client";

import { useState, type ReactNode } from "react";

type Item = { id: string; kind: string; name: string; intro: string; panel: ReactNode };

// All the panels stay mounted, so each one keeps its state when the visitor
// looks at another and comes back.
export default function Examples({ label, items }: { label: string; items: Item[] }) {
  const [active, setActive] = useState(items[0].id);

  return (
    <>
      <div className="ex-pick" role="group" aria-label={label}>
        {items.map((i) => (
          <button key={i.id} type="button" aria-pressed={active === i.id} aria-controls={`example-${i.id}`} onClick={() => setActive(i.id)}><small>{i.kind}</small>{i.name}</button>
        ))}
      </div>
      {items.map((i) => (
        <div key={i.id} id={`example-${i.id}`} hidden={active !== i.id}>
          <p className="ex-intro">{i.intro}</p>
          {i.panel}
        </div>
      ))}
    </>
  );
}
