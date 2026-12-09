// Expandable FAQ accordion, like the live contact page: each question is
// a button that expands its answer.
"use client";

import { useState } from "react";
import { ArrowIcon } from "../components/GooeyButton";

export default function FaqAccordion({
  faqs,
}: {
  faqs: { q: string; a: React.ReactNode }[];
}) {
  // All FAQs load collapsed on the live contact page (none expanded).
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      {/* Round 24 (item 15): live /contact/ FAQ cards (fresh live HTML +
          live-render measurement 2026-12-09): each item is a grey
          (bg-gray-50 = #f5f5f5) card, rounded-2xl | lg:rounded-3xl
          (16px, 24px at desktop), mb-4; the toggle button is
          flex/justify-between/w-full/p-6; the h3 is text-lg | 4xl:text-xl
          (18px, 20px at >=1800px), weight 400, tracking-tight,
          leading-tighter (1.15), pr-10, #010202; the icon is a 32px
          #010202 circle with the live diagonal arrow (12px, white) that
          rotates 180deg when open; the answer panel is pl-6 pb-6 pr-6 |
          lg:pr-28, with 16px/300/28px #010202 paragraphs. Scoped here so
          globals.css is untouched. */}
      <style
        dangerouslySetInnerHTML={{
          __html:
            ".r24-faq-item{background:#f5f5f5;border-radius:16px;margin-bottom:16px}@media(min-width:1024px){.r24-faq-item{border-radius:24px}}.r24-faq-toggle{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;background:none;border:0;padding:24px;cursor:pointer;text-align:left;font-family:inherit;color:inherit}.r24-faq-toggle h3{font-size:18px;font-weight:400;letter-spacing:-0.025em;line-height:1.15;color:#010202;margin:0;padding-right:40px}@media(min-width:1800px){.r24-faq-toggle h3{font-size:20px}}.r24-faq-circle{flex-shrink:0;width:32px;height:32px;background:#010202;border-radius:999px;display:flex;align-items:center;justify-content:center;color:#fff;transition:transform .25s ease}.r24-faq-answer{padding:0 24px 24px}@media(min-width:1024px){.r24-faq-answer{padding-right:112px}}.r24-faq-answer-text{font-size:16px;font-weight:300;line-height:28px;color:#010202}.r24-faq-answer-text ul{margin-top:8px;padding-left:20px}.r24-faq-answer-text p{margin:0 0 24px}.r24-faq-answer-text p:last-of-type{margin-bottom:0}",
        }}
      />
      <div>
        {faqs.map((f, i) => (
          <div key={f.q} className="r24-faq-item">
            {/* Live FAQ buttons carry NO aria-expanded / aria-controls
                (fresh live /contact/ HTML 2026-12-09: zero aria-expanded on
                the page — plain <button x-on:click="active != …"> toggling
                an Alpine x-show panel), so this one carries none either. */}
            <button
              type="button"
              className="r24-faq-toggle"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <h3>{f.q}</h3>
              <span
                className="r24-faq-circle"
                aria-hidden="true"
                style={open === i ? { transform: "rotate(180deg)" } : undefined}
              >
                <ArrowIcon />
              </span>
            </button>
            {open === i && (
              <div className="r24-faq-answer">
                <div className="r24-faq-answer-text">{f.a}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
