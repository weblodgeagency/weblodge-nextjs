// "What next?" / "More good stuff" carousel: a horizontal scroller of work
// cards with Previous/Next Slide controls, like the live case pages and the
// homepage blog carousel.
"use client";

import { useRef } from "react";
import WorkCard from "../components/WorkCard";
import GooeyButton, { LongArrowIcon } from "../components/GooeyButton";
import type { WorkProject } from "../data/site";

export default function MoreGoodStuff({ projects }: { projects: WorkProject[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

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
            <button type="button" className="btn btn-dark" onClick={() => scroll(-1)} aria-label="Previous projects">
              <LongArrowIcon flip style={{ verticalAlign: "-2px", marginRight: 6 }} /> Prev
            </button>
            <button type="button" className="btn btn-dark" onClick={() => scroll(1)} aria-label="Next projects">
              Next <LongArrowIcon style={{ verticalAlign: "-2px", marginLeft: 6 }} />
            </button>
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
