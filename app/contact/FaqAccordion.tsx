// Expandable FAQ accordion, like the live contact page: each question is
// a button that expands its answer.
"use client";

import { useState } from "react";

export default function FaqAccordion({
  faqs,
}: {
  faqs: { q: string; a: React.ReactNode }[];
}) {
  // All FAQs load collapsed on the live contact page (none expanded).
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="faq-list">
      {faqs.map((f, i) => (
        <div key={f.q} className="faq-item">
          {/* Live FAQ buttons carry NO aria-expanded / aria-controls
              (fresh live /contact/ HTML 2026-12-09: zero aria-expanded on
              the page — plain <button x-on:click="active != …"> toggling
              an Alpine x-show panel), so this one carries none either. */}
          <button
            type="button"
            className="faq-toggle"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <h3>{f.q}</h3>
            {/* Rotation was driven by [aria-expanded="true"] in CSS; with
                the attribute gone (live has none) the open state rotates
                the icon inline instead, so the visual behaviour is
                unchanged. */}
            <span
              className="faq-icon"
              aria-hidden="true"
              style={open === i ? { transform: "rotate(45deg)" } : undefined}
            >
              +
            </span>
          </button>
          {open === i && <div className="faq-answer"><p>{f.a}</p></div>}
        </div>
      ))}
    </div>
  );
}
