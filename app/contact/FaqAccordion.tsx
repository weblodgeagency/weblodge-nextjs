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
          <button
            type="button"
            className="faq-toggle"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
          >
            <h3>{f.q}</h3>
            <span className="faq-icon" aria-hidden="true">+</span>
          </button>
          {open === i && <div className="faq-answer"><p>{f.a}</p></div>}
        </div>
      ))}
    </div>
  );
}
