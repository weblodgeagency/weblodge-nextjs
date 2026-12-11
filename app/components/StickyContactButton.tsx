// The sticky "👀" contact button from the live site: fixed bottom-right,
// a spinning circular text ring around the eyes emoji, linking to /contact/.
// It appears after scrolling past a third of the viewport and hides near the
// footer. (It is NOT a showreel trigger — the showreel opens from the nav
// "Watch our Showreel" / "Hear from Andy" buttons.)
"use client";

import { useEffect, useRef, useState } from "react";
import { STICKY_RING_CIRCLES, STICKY_RING_PATHS } from "./sticky-contact-ring-paths";

export default function StickyContactButton() {
  const [visible, setVisible] = useState(false);
  const ringSvgRef = useRef<SVGSVGElement>(null);
  // Live: the button wrapper is `hidden | md:block` — it never shows
  // below the md breakpoint.
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      // Live (fresh live HTML 2026-12-10, sticky-contact x-on:scroll):
      // show once scrolled past a third of the viewport, and hide when
      // the viewport bottom comes within 1000px of the document body's
      // end — `innerHeight + scrollY > document.body.offsetHeight - 1000` (probe2: visible at 6530, hidden at 6532 @1536x900).
      // The old `scrollHeight - innerHeight * 0.9` rule hid the button
      // ~100px too early on benefits-of-shopify (replica threshold y>8232
      // vs live y>=8328 at 1920x1000), so at a deep scroll it vanished on
      // the replica while live still showed it (check 47, item 2).
      const nearFooter =
        window.innerHeight + y > document.body.offsetHeight - 1000;
      setVisible(y > window.innerHeight / 3 && !nearFooter);
      // R56 (worker C): live's ring SVG rotates with scroll —
      // `rotate(scrollY / 10 deg)` in the same scroll handler — on top
      // of the wrapper's slow spin and the xl hover rotate-180 (both in
      // globals.css .sticky-contact-ring*). The old replica ring was a
      // static textPath.
      if (ringSvgRef.current) {
        ringSvgRef.current.style.transform = `rotate(${y / 10}deg)`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Always rendered in the DOM (like the live button), shown only after
  // scrolling past a third of the viewport and hidden near the footer —
  // and never below the md breakpoint, as on live.
  const shown = visible && isDesktop;
  return (
    <a
      href="/contact/"
      className="sticky-contact-btn"
      // Live (r16/home.html): the badge link carries NO aria-label — its
      // accessible name is its "👀" text, so the link reads "👀" (check 15:
      // the replica's aria-label="Contact MadeByShape" made it an extra
      // "Contact MadeByShape" link at the top of the page). The 👀 span
      // below is NOT aria-hidden, for the same reason; the spinning ring
      // SVG stays aria-hidden (its lettering is decorative paths/text).
      style={{
        opacity: shown ? 1 : 0,
        pointerEvents: shown ? "auto" : "none",
        // R57 J: live fade is the 0.9s house easing (transition
        // 0.9s cubic-bezier(0.135,0.9,0.15,1) computed on live).
        transition: "opacity 0.9s cubic-bezier(0.135, 0.9, 0.15, 1)",
        // R56 (worker C): live's button is w-28/h-28 = 112x112 at
        // right 32 (mx-8) / bottom 24 (my-6) — the globals values.
        // Round 54 had sized the replica link to 116.8 (the live
        // rotating ring SVG's bounding box at one scroll position);
        // with the real rotating ring now in place, the link itself
        // goes back to live's 112.
      }}
    >
      {/* Live structure: eyes (text-2xl, relative top-0.5), then the
          ring: absolute inset-0 p-2.5 animate-spin-slow wrapper >
          transition xl:group-hover:rotate-180 inner > letter-path SVG
          (viewBox 0 0 109 110, fill gray-600) rotated by scroll. */}
      <span className="sticky-contact-eyes" style={{ position: "relative", top: 2 }}>👀</span>
      <span className="sticky-contact-ring" aria-hidden="true">
        <span className="sticky-contact-ring-inner">
          <svg
            ref={ringSvgRef}
            className="js-sticky-contact-svg"
            viewBox="0 0 109 110"
            style={{ width: "100%", height: "100%", display: "block", fill: "#010202" }}
          >
            {STICKY_RING_CIRCLES.map(([cx, cy, r], i) => (
              <circle key={`c${i}`} cx={cx} cy={cy} r={r} />
            ))}
            {STICKY_RING_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </svg>
        </span>
      </span>
    </a>
  );
}
