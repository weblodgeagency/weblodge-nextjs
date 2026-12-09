// Case-page image carousel ("marquee") for the live Swiper slideshows /
// carousels (R24-C, items 5 + 7): live repeats every slide set x3 in the
// rendered DOM (its Swiper loop clones) — verified on live natterjack
// (iPad 5..1 x3), this-is-digital, ymu, millennium-care and rise-at-seven
// (2026-12-09, rendered DOM counts) — with the round Previous / Next
// Slide LINKS centred below, exactly as in OutcomeCarousel. Slideshows
// without controls on live (e.g. the iPhone sets) still render x3, so
// every marquee repeats x3 here; the only x1 carousels on live are the
// "More good stuff" carousel and the millennium-care statistics carousel,
// which have their own components.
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

export default function CaseMarquee({ images, alts, controls = true }: { images: string[]; alts?: string[]; controls?: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);

  if (images.length === 0) return null;

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.6), behavior: "smooth" });
  };

  // Live Swiper loop clones: N slides x 3, clones keep their alt text.
  const looped = [...images, ...images, ...images];

  return (
    <div>
      {/* Round 26 (Worker A, Natterjack grouping): tabindex="-1"
          forces this track — the deepest shared ancestor of the
          marquee's images — into the live browser's AX tree as one
          shared generic. Live wraps each marquee in a shared
          generic; the replica listed the images top-level (same
          grouping pattern as /about stats and /culture quotes:
          the live browser prunes the plain .scroller / slide divs
          even though local headless AX groups them). A focusable
          element is exposed as a generic in every Chrome version
          and every AX-dump method; tabindex -1 keeps it out of
          the tab order and keeps role generic. No visual change.
          Applies to every CaseMarquee instance (all work-case
          marquees share this component). Do NOT remove it. */}
      {/* Round 33 (Worker C, item 2): live wraps every imageSlideshow
          track in the grey rounded panel (.case-marquee-panel — see
          globals.css); the Previous/Next links stay below it, as on
          live. The marginTop moves from the track to the panel so the
          spacing above it is unchanged. */}
      <div className="case-marquee-panel" style={{ marginTop: 24 }}>
      <div ref={trackRef} className="scroller" style={{ cursor: "pointer" }} tabIndex={-1}>
        {looped.map((src, i) => (
          <div key={`${src}-${i}`} className="outcome-slide">
            <div
              style={{
                position: "relative",
                overflow: "hidden",
                width: "100%",
                paddingTop: "75%",
                borderRadius: 16,
                background: "var(--panel)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={alts?.[i % images.length] ?? ""}
                loading="eager"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          </div>
        ))}
      </div>
      </div>
      {/* Live slideshows without controls (e.g. the iPhone sets — R24-C,
          item 7) still repeat x3 but show NO Previous/Next links; only
          the controlled carousels get them. */}
      {controls && (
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
      )}
    </div>
  );
}
