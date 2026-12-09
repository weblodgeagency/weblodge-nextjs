// Outcome carousel for case-study pages, matching the live site: the
// first image renders as the big standalone panel above the carousel (the
// Tram image on Rise at Seven, 16:9 in a grey rounded panel), and the
// remaining images form a Swiper-style carousel — wide 4:3 slides
// (w-10/12 | md:w-8/16 | xl:w-6/12) with real <img> elements (object-cover),
// repeated 3x so the carousel loops like the live site's (5 slides × 3 =
// 15 slides on Rise), with the live round Previous / Next slide LINKS
// (w-10 h-10, dark circle, sr-only "Previous Slide" / "Next Slide")
// centred below.
// Round 34 (Worker B, check 33 item 3): live's carousel controls carry
// an Alpine isStart/isEnd binding (fresh live Rise/Gary/Natterjack HTML
// 2026-12-09) — Previous gets 'opacity-30 pointer-events-none' at the
// start, Next gets the same at the end — so the Previous control renders
// greyed/disabled at the start position instead of full-strength black.
// No `disabled` attribute on live (they are <a href="#"> links, like
// here); the click listener stays attached, so the link keeps its
// [clickable] AX flag and a click at the start is a no-op on both sites,
// exactly as on live.
"use client";

import { useEffect, useRef, useState } from "react";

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

export default function OutcomeCarousel({ images, alts }: { images: string[]; alts?: string[] }) {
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
    // Track element only; the looped slides never change identity.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (images.length === 0) return null;
  const [hero, ...slides] = images;

  // Live alt text applies to EVERY slide in the rendered gallery: the
  // live Swiper (loop:true, fresh live Rise HTML 2026-12-09) clones the 5
  // slides into 15 at runtime and the clones KEEP their alt text — check
  // 22 counted 15 images on live vs 5 on the replica, because the
  // replica's 2nd/3rd loop sets used alt="" and dropped out of the AX
  // tree. So every looped slide carries its original's alt.
  const heroAlt = alts?.[0] ?? "";
  const slideAlt = (i: number) => alts?.[(i % slides.length) + 1] ?? "";

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.6), behavior: "smooth" });
  };

  // Live carousel clones its slides for the loop: 5 slides × 3 = 15.
  const looped = [...slides, ...slides, ...slides];

  return (
    <div>
      {/* Big standalone image above the carousel (live: Tram, 16:9). */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          width: "100%",
          paddingTop: "66.5625%",
          borderRadius: 24,
          background: "var(--panel)",
          marginTop: 24,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero}
          alt={heroAlt}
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

      {looped.length > 0 && (
        <>
          {/* R27 item 6: tabindex="-1" on this track — the deepest shared
              ancestor of the marquee's 15 images — forces it into the
              live browser's AX tree as one shared generic (same mechanism
              as round 26 Worker A on CaseMarquee /about stats /culture
              quotes: a focusable element is exposed as a generic in every
              Chrome version and every AX-dump method; tabindex -1 keeps
              it out of the tab order and keeps role generic. Round 26's
              CaseMarquee fix does NOT cover this marquee: Rise's Outcome
              carousel renders here (OutcomeCarousel), not via CaseMarquee
              — the 5 slides x3 = 15 images matched live on count/order,
              but the track was still a plain div, so the images listed
              top-level in the AX tree. No visual change. Do NOT remove
              it. */}
          {/* Round 33 (Worker C, item 2): live wraps this slideshow
              track in the same grey rounded panel as every
              imageSlideshow (.case-marquee-panel — see globals.css);
              the Previous/Next links stay below it, as on live. The
              marginTop moves from the track to the panel so the
              spacing below the Tram hero is unchanged. */}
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
                    alt={slideAlt(i)}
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
          {/* Round 17 (item 11c): live carousel controls are LINKS — <a
              href="#"> with sr-only "Previous Slide" / "Next Slide" (fresh
              r17/home.html) — not buttons. Same click behaviour, same
              round-button styling; href="#" + preventDefault keeps the page
              in place. */}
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
              style={{ ...ROUND_BTN, ...(atStart ? { opacity: 0.3, pointerEvents: "none" as const } : null) }}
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
              style={{ ...ROUND_BTN, ...(atEnd ? { opacity: 0.3, pointerEvents: "none" as const } : null) }}
              onClick={(e) => { e.preventDefault(); scrollBy(1); }}
              aria-label="Next Slide"
            >
              <span className="sr-only">Next Slide</span>
              <svg width="14" height="14" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                <path d="M422.6 278.6l22.7-22.6-22.6-22.6-144-144L256 66.7 210.8 112l22.6 22.6 89.4 89.4H0v64h322.7l-89.4 89.4-22.5 22.6 45.2 45.3 22.6-22.6 144-144z" />
              </svg>
            </a>
          </div>
        </>
      )}
    </div>
  );
}
