// "What next?" / "More good stuff" carousel: a horizontal scroller of work
// cards with Previous/Next Slide controls, like the live case pages and the
// homepage blog carousel.
//
// Round 34 (Worker B, check 33 item 3): live's carousel controls carry an
// Alpine isStart/isEnd binding (fresh live Rise/Gary/Natterjack HTML
// 2026-12-09) — Previous gets 'opacity-30 pointer-events-none' at the
// start, Next gets the same at the end. This is the light (bg-gray-100)
// Previous on case pages like Rise: at the start position it renders
// greyed/disabled on live, not full-strength. No `disabled` attribute
// on live (they are <a href="#"> links, like here); the click listener
// stays attached, so the link keeps its [clickable] AX flag and a click
// at the start is a no-op on both sites, exactly as on live.
"use client";

import { useEffect, useRef, useState } from "react";
import WorkCard from "../components/WorkCard";
import GooeyButton from "../components/GooeyButton";
import type { WorkProject } from "../data/site";

export default function MoreGoodStuff({ projects }: { projects: WorkProject[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  // Start/end position of the track (live's isStart/isEnd). Initial
  // state is at-start: the track renders at scrollLeft 0, so the
  // Previous control is greyed in the static HTML too, as on live.
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEnds = () => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  useEffect(() => {
    updateEnds();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateEnds, { passive: true });
    window.addEventListener("resize", updateEnds);
    return () => {
      el.removeEventListener("scroll", updateEnds);
      window.removeEventListener("resize", updateEnds);
    };
    // Track element only; the projects never change identity.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scroll = (dir: number) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section>
      <div className="container">
        <span className="section-label">
          <span className="dot" /> More good stuff
        </span>
        <h2 className="section-title">What next?</h2>
        <div style={{ display: "flex", gap: 12, marginTop: 16, alignItems: "center", flexWrap: "wrap" }}>
          {/* Live case pages: "Browse more Work" is a lime gooey pill with
              the SVG arrow chip — no arrow character in the link text. */}
          <GooeyButton href="/work/">Browse more Work</GooeyButton>
          <span style={{ display: "flex", gap: 12, marginLeft: "auto" }}>
            {/* Live MoreGoodStuff controls (R24-C, item 7 — verified from
                fresh live HTML of natterjack/area/ymu/rise-at-seven): they
                are <a href="#"> LINKS, not buttons — 40px light-grey
                (bg-gray-100) circles with sr-only "Previous Slide" /
                "Next Slide" and the long-arrow SVG, like the case
                marquees' controls but light. The old "Prev"/"Next" dark
                pill BUTTONS were wrong (wrong element, wrong text). */}
            <a
              href="#"
              style={{ width: 40, height: 40, borderRadius: 999, display: "inline-flex", alignItems: "center", justifyContent: "center", background: "#f3f4f6", color: "var(--text)", cursor: "pointer", textDecoration: "none", ...(atStart ? { opacity: 0.3, pointerEvents: "none" as const } : null) }}
              onClick={(e) => { e.preventDefault(); scroll(-1); }}
              aria-label="Previous Slide"
            >
              <span className="sr-only">Previous Slide</span>
              <svg width="12" height="12" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                <path d="M25.4 278.6L2.7 256l22.6-22.6 144-144L192 66.7l45.2 45.3-22.6 22.6-89.4 89.4H448v64H125.3l89.4 89.4 22.5 22.6-45.2 45.3-22.6-22.6-144-144z" />
              </svg>
            </a>
            <a
              href="#"
              style={{ width: 40, height: 40, borderRadius: 999, display: "inline-flex", alignItems: "center", justifyContent: "center", background: "#f3f4f6", color: "var(--text)", cursor: "pointer", textDecoration: "none", ...(atEnd ? { opacity: 0.3, pointerEvents: "none" as const } : null) }}
              onClick={(e) => { e.preventDefault(); scroll(1); }}
              aria-label="Next Slide"
            >
              <span className="sr-only">Next Slide</span>
              <svg width="12" height="12" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                <path d="M422.6 278.6l22.7-22.6-22.6-22.6-144-144L256 66.7 210.8 112l22.6 22.6 89.4 89.4H0v64h322.7l-89.4 89.4-22.5 22.6 45.2 45.3 22.6-22.6 144-144z" />
              </svg>
            </a>
          </span>
        </div>
        <div ref={trackRef} className="scroller" style={{ marginTop: 24 }}>
          {projects.map((n) => (
            <div key={n.slug} style={{ minWidth: 300, flex: "0 0 auto" }}>
              <WorkCard project={n} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
