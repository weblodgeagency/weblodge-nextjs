// The giant "Let's work together." ticker from the live site: a repeating
// draggable carousel of the giant text link with a lime arrow circle. On the
// live site it sits mid-page (before the photo strip / sneak strip), not in
// the footer, and links to /contact/ (homepage) or /project-planner/ (work
// filter pages). It is a text link, not a "MadeByShape" logo marquee.
"use client";

import { useEffect, useRef, useState } from "react";

// Round 54 (F3, home check): live's ticker is TWO rows of three items
// (js-carousel-418135 twice - the second row justify-end, i.e. resting
// on its last item) inside one 569.6px band, with 192px/400 text
// (lh 220.8). It is a drag-carousel (js-cursor-trigger-drag).
// Round 56 (worker D re-measure, worker R mechanism): the rows ALSO
// drift continuously - row 1 LEFT, row 2 RIGHT (hover does not pause
// it). Live is setInterval(0) + 0.3px/tick, so px/s is timer-bound
// (see the drift effect). Round 54's
// static-at-rest reading was wrong. This component now drifts both
// rows in opposite directions by the same mechanism with a seamless
// wrap over the 3-item set (per-cell modulo, R57 J), and keeps
// pointer drag per row (dragging pauses the
// drift for that row only while the pointer is down). Live's arrow
// circle is xl:hidden (no arrow at 1920px). The sizes that live in
// globals.css (.work-together-text etc.) are overridden in the
// <style> below - globals.css itself is NOT edited here.
export default function WorkTogetherMarquee({ href = "/contact/" }: { href?: string }) {
  // Live ticker is plain <div>s (fresh live /work/, /web-design/ and
  // /work/fashion/ HTML 2026-12-09: zero aria-label="Let's work
  // together" anywhere) — no <section>, no aria-label, so this exposes
  // NO "Let's work together" region/landmark, exactly like live. (The
  // homepage already inlines the same ticker as a plain div; do not
  // reintroduce this component there.)
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);
  const [dragRow, setDragRow] = useState(0);
  // Drift offsets live in refs and are written straight to the track
  // transform each frame (no React re-render per frame).
  const offRef = useRef({ r1: null as number | null, r2: null as number | null });
  const dragRowRef = useRef(0);
  const dragRef = useRef<{ row: number; startX: number; startOff: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);

  // R57 J: live renders exactly 3 items per row (6 links total), not
  // a duplicated 6-per-row set. The seamless wrap is done per cell:
  // each of the 3 cells is translated to ((i*pitch + offset) mod
  // 3*pitch) - pitch - i*pitch, so the three cells always tile
  // [-pitch, 3*pitch) with live's spacing cycle (one pitch) and no
  // duplicate DOM/aria-hidden copies. Pitch = one cell's border-box
  // width (text + arrow + cell padding).
  const pitchOf = (row: number) => {
    const track = row === 1 ? track1Ref.current : track2Ref.current;
    const cell = track?.firstElementChild as HTMLElement | null;
    return cell ? cell.getBoundingClientRect().width : 0;
  };
  const applyOff = (row: number) => {
    const track = row === 1 ? track1Ref.current : track2Ref.current;
    const v = row === 1 ? offRef.current.r1 : offRef.current.r2;
    if (!track || v === null) return;
    const pitch = pitchOf(row);
    if (!pitch) return;
    const loop = pitch * 3;
    Array.from(track.children).forEach((cell, i) => {
      const pos = (((i * pitch + v) % loop) + loop) % loop;
      (cell as HTMLElement).style.transform = `translateX(${pos - pitch - i * pitch}px)`;
    });
  };

  // Continuous drift (r56, worker R re-measure): live's ticker is an
  // Alpine component — carousels(418135, 0.3) — that runs
  // setInterval(..., 0) and adds 0.3px per tick to the first item's
  // negative margin (0.2px at <=768px, decided once at init). Its
  // px/s is therefore timer-rate-bound, not a constant: ~62px/s in
  // an idle headless Chromium (~206 ticks/s), 28-31px/s under the
  // load of worker Q's probe, ~75px/s at Chrome's 250Hz timer clamp.
  // Worker D's ~10px/s and the pitch/167 wall-clock speed built on
  // it were both artefacts of short samples in a loaded browser.
  // The replica now uses the same mechanism (one interval per row,
  // 0.3/0.2px per tick), so it moves at live's speed in the same
  // browser under the same load. Row 2 starts one loop left plus
  // 281px so its visible item starts near live's phase (leaf x ~297
  // at 1920px). Offsets wrap modulo one loop width.
  // prefers-reduced-motion stops the drift (live does not check).
  const touchedRef = useRef({ r1: false, r2: false });
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = window.matchMedia("(max-width: 768px)").matches ? 0.2 : 0.3;
    const timers = ([1, 2] as const).map((row) =>
      window.setInterval(() => {
        const pitch = pitchOf(row);
        if (!pitch) return;
        const key = row === 1 ? "r1" : "r2";
        if (offRef.current[key] === null) {
          // Initial phase: row 1 cells at 0/pitch/2pitch (first item
          // at the left edge, as live); row 2 justify-end phase — a
          // cell's left edge at innerWidth-pitch (last item resting
          // against the right edge, as live), i.e. offset ≡ W (mod
          // pitch).
          offRef.current[key] = row === 1 ? pitch : window.innerWidth;
        }
        if (!reduced && dragRowRef.current !== row) {
          offRef.current[key] = (offRef.current[key] as number) + (row === 1 ? -step : step);
        }
        applyOff(row);
      }, 0)
    );
    return () => timers.forEach((t) => window.clearInterval(t));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPointerDown = (row: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || e.button !== 0) return;
    // NOTE: do NOT setPointerCapture here. Capturing on pointerdown
    // retargets the following click to the row (a click goes to the
    // common ancestor of the down/up targets), so a plain click would
    // never reach the link. Capture is set lazily in onPointerMove
    // once a real drag starts (see below).
    dragRef.current = { row, startX: e.clientX, startOff: (row === 1 ? offRef.current.r1 : offRef.current.r2) ?? (row === 1 ? pitchOf(1) : window.innerWidth), moved: false };
    if (row === 1) touchedRef.current.r1 = true;
    else touchedRef.current.r2 = true;
    dragRowRef.current = row;
    setDragRow(row);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    // Capture the pointer only once a real drag starts (see the note
    // in onPointerDown): a plain click must keep its down/up targets
    // on the link so it navigates; a drag's click lands on the row
    // and is swallowed by onClickCapture below.
    if (Math.abs(dx) > 6 && !d.moved) {
      d.moved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* capture unavailable - drag still works via bubbled moves */
      }
    }
    const v = d.startOff + dx;
    if (d.row === 1) offRef.current.r1 = v;
    else offRef.current.r2 = v;
    applyOff(d.row);
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (d && d.moved) suppressClickRef.current = true;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
    dragRef.current = null;
    dragRowRef.current = 0;
    setDragRow(0);
  };
  // A drag must not also navigate: swallow the click that follows one.
  const onClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const rowStyle = (row: number): React.CSSProperties => ({
    overflow: "hidden",
    cursor: dragRow === row ? "grabbing" : "grab",
    touchAction: "pan-y",
    userSelect: "none",
  });

  const renderRowItems = () => (
    <>
      {[0, 1, 2].map((n) => (
        <div key={n} className="work-together-cell">
          <a href={href} className="work-together-item">
            <span className="work-together-text">Let&apos;s work together.</span>
            <span className="work-together-arrow" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
              </svg>
            </span>
          </a>
        </div>
      ))}
    </>
  );

  return (
    <div className="work-together">
      {/* Round 54 (F3): live's ticker sizes, in this component's own
          <style> so globals.css is untouched. Live: text 20vw | md:11vw
          | lg:10vw (192px at 1920px), 400 weight, leading-tighter 1.15
          (lh 220.8); band padding pb-20 | lg:pb-24 | 2xl:pb-32 (128px
          at 1920px, no top padding) over two 220.8px rows = 569.6px;
          item wrappers px-2 | lg:px-3 | xl:px-4; arrow xl:hidden. The
          track's auto-scroll animation is killed (drag only, static at
          rest); the track gap is 0 (live's pitch is exactly one wrapper
          width, 1643.4px). */}
      <style>{`
        .work-together{padding:0 0 80px;}
        @media (min-width:1024px){.work-together{padding-bottom:96px;}}
        @media (min-width:1536px){.work-together{padding-bottom:128px;}}
        .work-together-track{animation:none;gap:0;}
        .work-together-text{font-size:20vw;line-height:1.15;font-weight:400;}
        @media (min-width:768px){.work-together-text{font-size:11vw;}}
        @media (min-width:1024px){.work-together-text{font-size:10vw;}}
        .work-together-cell{padding:0 8px;display:inline-flex;flex-shrink:0;}
        @media (min-width:1024px){.work-together-cell{padding:0 12px;}}
        @media (min-width:1280px){.work-together-cell{padding:0 16px;}.work-together-arrow{display:none;}}
      `}</style>
      <div
        ref={row1Ref}
        className="js-cursor-trigger-drag"
        style={rowStyle(1)}
        onPointerDown={onPointerDown(1)}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
      >
        <div
          ref={track1Ref}
          className="work-together-track"
          style={{ animation: "none" }}
        >
          {renderRowItems()}
        </div>
      </div>
      {/* Row 2 drifts right from one loop left (see effect above). */}
      <div
        ref={row2Ref}
        className="js-cursor-trigger-drag"
        style={rowStyle(2)}
        onPointerDown={onPointerDown(2)}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
      >
        <div
          ref={track2Ref}
          className="work-together-track"
          style={{ animation: "none" }}
        >
          {renderRowItems()}
        </div>
      </div>
    </div>
  );
}
