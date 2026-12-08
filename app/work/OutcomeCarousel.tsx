// Outcome carousel for case-study pages, matching the live site: the 6
// Outcome images in a horizontal carousel with Previous / Next slide
// controls. The images are repeated 3x so the carousel loops like the
// live site's (which clones its slides for the loop).
"use client";

import { useRef } from "react";

export default function OutcomeCarousel({ images }: { images: string[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 336, behavior: "smooth" });
  };

  const slides = [...images, ...images, ...images];

  return (
    <div>
      <div ref={trackRef} className="scroller" style={{ marginTop: 24 }}>
        {slides.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={`${src}-${i}`}
            src={src}
            alt=""
            loading="lazy"
            style={{ flex: "0 0 auto", width: 320, borderRadius: 12 }}
          />
        ))}
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
        <button
          type="button"
          className="btn btn-dark"
          onClick={() => scrollBy(-1)}
          aria-label="Previous slide"
        >
          ← Previous slide
        </button>
        <button
          type="button"
          className="btn btn-dark"
          onClick={() => scrollBy(1)}
          aria-label="Next slide"
        >
          Next slide →
        </button>
      </div>
    </div>
  );
}
