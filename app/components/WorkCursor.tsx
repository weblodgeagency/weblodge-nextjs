"use client";

import { useEffect, useRef } from "react";

// R56 Worker K — live's site-wide custom cursor (fresh live home HTML +
// Worker F's hover probe, 2026-12-11): one fixed 48px dot (.js-cursor /
// z-cursor, lg only) that tracks the mouse 1:1 via top/left, containing
// the 96px lime drag circle (.js-cursor-drag, xl only) which is scale-0
// at rest and grows to scale-1 (0.9s house easing, R57 I) centred exactly on the cursor
// while the mouse is over a .js-cursor-trigger-drag element, collapsing
// to 0 on leave. The circle carries live's diagonal arrow-up-right SVG
// (40x40; same Font Awesome path as GooeyButton's ArrowIcon: viewBox
// 0 0 384 512, width 12 height 16 attributes on live's svg). The replica
// had neither element in its DOM at all, so work-card hover showed no
// lime arrow button (round 56, Worker F). The trigger is generic — any
// .js-cursor-trigger-drag element gets the arrow circle (work cards now,
// blog cards via worker C's marking; live shows the same circle on blog
// card images) — EXCEPT data-icon="xmark" triggers: those are the modal
// close layers, which already have their own lime-X follower
// (.case-video-cursor), and firing both would double the circle in open
// dialogs. This mirrors live's icon dispatch (default arrow-up-right;
// xmark served separately).
const ARROW_PATH =
  "M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z";

export default function WorkCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const drag = dragRef.current;
    if (!dot || !drag) return;
    // Track the mouse 1:1 (ref-only: no React re-render per move).
    // top/left are NOT transitioned (as on live), so the dot follows
    // exactly; only the circle's scale animates (0.9s house easing).
    const onMove = (e: MouseEvent) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
    };
    // Grow the lime circle while over a trigger element, collapse on
    // leave. mouseover fires on every element entered, so moving within
    // the card keeps it on and leaving (to any other element) turns it
    // off — including the stepped mouse.move the probes use. Generic
    // trigger (work + blog cards), excluding the modals' xmark layers
    // (see the header note).
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      const onTrigger = !!t?.closest?.(
        '.js-cursor-trigger-drag:not([data-icon="xmark"])'
      );
      drag.classList.toggle("work-cursor-drag-on", onTrigger);
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <div ref={dotRef} className="work-cursor js-cursor z-cursor" aria-hidden="true">
      <div ref={dragRef} className="work-cursor-drag js-cursor-drag">
        <svg
          className="work-cursor-arrow"
          width="12"
          height="16"
          viewBox="0 0 384 512"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={ARROW_PATH} />
        </svg>
      </div>
    </div>
  );
}
