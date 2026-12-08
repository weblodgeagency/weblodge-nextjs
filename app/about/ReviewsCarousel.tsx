"use client";

import { useRef } from "react";
import { LongArrowIcon } from "../components/GooeyButton";

type Review = { quote: string; name?: string; company?: string };

export default function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-review-card]");
    const step = card ? card.offsetWidth + 24 : 444;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div>
      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        <button type="button" className="btn btn-secondary" onClick={() => scrollBy(-1)} aria-label="Previous review">
          <LongArrowIcon flip style={{ verticalAlign: "-2px", marginRight: 6 }} /> Previous
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => scrollBy(1)} aria-label="Next review">
          Next <LongArrowIcon style={{ verticalAlign: "-2px", marginLeft: 6 }} />
        </button>
      </div>
      <div
        ref={trackRef}
        style={{ display: "flex", overflowX: "auto", gap: 24, scrollSnapType: "x mandatory", paddingBottom: 8 }}
      >
        {reviews.map((r, i) => (
          <div key={i} data-review-card className="faq-item" style={{ flex: "0 0 min(420px, 85vw)", scrollSnapAlign: "start" }}>
            <p>&ldquo;{r.quote}&rdquo;</p>
            {r.name && <h3 style={{ marginTop: 16 }}>{r.name}</h3>}
            {r.company && <p>{r.company}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
