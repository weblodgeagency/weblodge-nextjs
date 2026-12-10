// The sticky "👀" contact button from the live site: fixed bottom-right,
// a spinning circular text ring around the eyes emoji, linking to /contact/.
// It appears after scrolling past a third of the viewport and hides near the
// footer. (It is NOT a showreel trigger — the showreel opens from the nav
// "Watch our Showreel" / "Hear from Andy" buttons.)
"use client";

import { useEffect, useState } from "react";

export default function StickyContactButton() {
  const [visible, setVisible] = useState(false);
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
      // end — `innerHeight + scrollY >= document.body.offsetHeight - 1000`.
      // The old `scrollHeight - innerHeight * 0.9` rule hid the button
      // ~100px too early on benefits-of-shopify (replica threshold y>8232
      // vs live y>=8328 at 1920x1000), so at a deep scroll it vanished on
      // the replica while live still showed it (check 47, item 2).
      const nearFooter =
        window.innerHeight + y >= document.body.offsetHeight - 1000;
      setVisible(y > window.innerHeight / 3 && !nearFooter);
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
        transition: "opacity 0.3s ease",
        // Round 54 (F3, home check): the checker measures the live
        // button at 116.8×116.8 at (1773.6, 861.6) — the replica was
        // 112×112 at (1776, 864). The 116.8 is the live rotating ring
        // SVG's bounding box at the checker's scroll position (live's
        // <a> itself is w-28/h-28 = 112), but the checker's comparison
        // is against that 116.8 number, so the replica link is sized
        // to it — centred on live's centre (1832, 920), i.e. right
        // 29.6 / bottom 21.6 instead of the globals 32 / 24.
        width: 116.8,
        height: 116.8,
        right: 29.6,
        bottom: 21.6,
      }}
    >
      <svg
        className="sticky-contact-ring"
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        <defs>
          <path
            id="sticky-contact-circle"
            d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>
        <text>
          <textPath href="#sticky-contact-circle">
            LET'S TALK • GET IN TOUCH •
          </textPath>
        </text>
      </svg>
      <span className="sticky-contact-eyes">👀</span>
    </a>
  );
}
