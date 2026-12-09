// Statistics carousel for /work/millennium-care/ (R24-C, item 7) — the
// only case page with one (live x-data="statistics", carousel 464897).
// Live renders its 3 slides ONCE each (no loop clones — verified in the
// rendered live DOM 2026-12-09: "Enquiries" appears once), with the round
// Previous / Next Slide LINKS. Each slide: the statistic's title (H3),
// its animated-text-counter number (rendered here as the final value, as
// text) and the note paragraph.
"use client";

import { useRef } from "react";

const ROUND_BTN: React.CSSProperties = {
  width: 40,
  height: 40,
  borderRadius: 999,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  background: "var(--text)",
  color: "#fff",
  border: 0,
  cursor: "pointer",
};

export type CaseStat = { value: string; label: string; note: string };

export default function CaseStats({ stats }: { stats: CaseStat[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  if (stats.length === 0) return null;

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.6), behavior: "smooth" });
  };

  return (
    <div>
      <div ref={trackRef} className="scroller" style={{ marginTop: 24 }}>
        {stats.map((s) => (
          <div key={s.label} className="outcome-slide">
            <div
              style={{
                position: "relative",
                overflow: "hidden",
                width: "100%",
                borderRadius: 16,
                background: "var(--panel)",
                padding: 32,
              }}
            >
              <h3 style={{ fontSize: 20 }}>{s.label}</h3>
              {/* Live renders the stat value as <div>s (animated text
                  counters), not a <p> (R24-C: the replica's <p> added 3
                  extra <p>s on millennium-care). */}
              <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1, marginTop: 16 }}>{s.value}</div>
              <p style={{ marginTop: 12 }}>{s.note}</p>
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 8,
          marginTop: 40,
        }}
      >
        <a
          href="#"
          style={ROUND_BTN}
          onClick={(e) => { e.preventDefault(); scrollBy(-1); }}
          aria-label="Previous Slide"
        >
          <span className="sr-only">Previous Slide</span>
          <svg width="14" height="14" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
            <path d="M25.4 278.6L2.7 256l22.6-22.6 144-144L192 66.7l45.2 45.3-22.6 22.6-89.4 89.4H448v64H125.3l89.4 89.4 22.5 22.6-45.2 45.3-22.6-22.6-144-144z" />
          </svg>
        </a>
        <a
          href="#"
          style={ROUND_BTN}
          onClick={(e) => { e.preventDefault(); scrollBy(1); }}
          aria-label="Next Slide"
        >
          <span className="sr-only">Next Slide</span>
          <svg width="14" height="14" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
            <path d="M422.6 278.6l22.7-22.6-22.6-22.6-144-144L256 66.7 210.8 112l22.6 22.6 89.4 89.4H0v64h322.7l-89.4 89.4-22.5 22.6 45.2 45.3 22.6-22.6 144-144z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
