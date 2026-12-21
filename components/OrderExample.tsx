"use client";

import { useState } from "react";

type Key = "title" | "customerLabel" | "customer" | "itemLabel" | "item" | "qtyLabel" | "less" | "more" | "resultTitle" | "stockLabel" | "deliveryLabel" | "invoiceLabel" | "note";
type Props = { text: Record<Key, string>; priceCents: number; stock: number; locale: string };

// One quantity, three places that follow it. Invented data.
export default function OrderExample({ text: t, priceCents, stock, locale }: Props) {
  const [qty, setQty] = useState(24);
  const euro = (cents: number) => (cents / 100).toLocaleString(locale, { style: "currency", currency: "EUR" });

  return (
    <div className="jobs">
      <div>
        <h4>{t.title}</h4>
        <dl>
          <div><dt>{t.customerLabel}</dt><dd>{t.customer}</dd></div>
          <div><dt>{t.itemLabel}</dt><dd>{t.item}, {euro(priceCents)}</dd></div>
        </dl>
        <div className="ex-qty" role="group" aria-label={t.qtyLabel}>
          <span>{t.qtyLabel}</span>
          <button type="button" aria-label={t.less} disabled={qty <= 1} onClick={() => setQty(qty - 1)}>−</button>
          <strong>{qty}</strong>
          <button type="button" aria-label={t.more} disabled={qty >= stock} onClick={() => setQty(qty + 1)}>+</button>
        </div>
      </div>
      <div className="jobs-office">
        <h4>{t.resultTitle}</h4>
        <dl className="ex-figures" aria-live="polite">
          <div><dt>{t.stockLabel}</dt><dd>{stock - qty}</dd></div>
          <div><dt>{t.deliveryLabel}</dt><dd>{qty}</dd></div>
          <div><dt>{t.invoiceLabel}</dt><dd>{euro(qty * priceCents)}</dd></div>
        </dl>
      </div>
      <p className="jobs-note">{t.note}</p>
    </div>
  );
}
