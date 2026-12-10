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
// (lh 220.8), and NO motion at rest - it is a drag-carousel
// (js-cursor-trigger-drag), not the replica's auto-scrolling single row
// (CSS animation `work-together-scroll`, 160px/700, band 272px). This
// component renders both rows and implements pointer drag-to-scroll per
// row; the track transform is static at rest. Live's arrow circle is
// xl:hidden (no arrow at 1920px). The sizes that live in globals.css
// (.work-together-text etc.) are overridden in the <style> below -
// globals.css itself is owned by F2 and is NOT edited here.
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
  const [off1, setOff1] = useState(0);
  const [off2, setOff2] = useState(0);
  const [dragRow, setDragRow] = useState(0);
  const dragRef = useRef<{ row: number; startX: number; startOff: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);

  const maxOff = (row: number) => {
    const rowEl = row === 1 ? row1Ref.current : row2Ref.current;
    const track = row === 1 ? track1Ref.current : track2Ref.current;
    if (!rowEl || !track) return 0;
    return Math.max(0, track.scrollWidth - rowEl.clientWidth);
  };

  // Row 2 rests right-aligned like live's justify-end row (its last item
  // ends at the row's right edge): its rest offset is -maxOff, which is
  // only known after layout and changes when fonts load, so set it on
  // mount, when fonts settle, and on resize - but only until the user
  // has dragged that row (a drag is the user's own position; never snap
  // it back). Row 1 rests at 0. (margin-left:auto was tried first and
  // does NOT work: Chrome resolves an auto margin to 0, not negative,
  // when the track is wider than its row - verified by margin-test.)
  const touchedRef = useRef({ r1: false, r2: false });
  useEffect(() => {
    const restRow2 = () => {
      if (!touchedRef.current.r2) setOff2(-maxOff(2));
    };
    restRow2();
    document.fonts.ready.then(restRow2).catch(() => {
      /* fonts API unavailable - mount value stands */
    });
    const onResize = () => {
      if (!touchedRef.current.r2) restRow2();
      else {
        const m2 = maxOff(2);
        setOff2((v) => Math.max(-m2, Math.min(0, v)));
      }
      const m1 = maxOff(1);
      setOff1((v) => Math.max(-m1, Math.min(0, v)));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const onPointerDown = (row: number) => (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || e.button !== 0) return;
    // NOTE: do NOT setPointerCapture here. Capturing on pointerdown
    // retargets the following click to the row (a click goes to the
    // common ancestor of the down/up targets), so a plain click would
    // never reach the link. Capture is set lazily in onPointerMove
    // once a real drag starts (see below).
    dragRef.current = { row, startX: e.clientX, startOff: row === 1 ? off1 : off2, moved: false };
    if (row === 1) touchedRef.current.r1 = true;
    else touchedRef.current.r2 = true;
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
    if (d.row === 1) setOff1(Math.max(-maxOff(1), Math.min(0, d.startOff + dx)));
    else setOff2(Math.max(-maxOff(2), Math.min(0, d.startOff + dx)));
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
          style={{ transform: `translateX(${off1}px)`, animation: "none" }}
        >
          {renderRowItems()}
        </div>
      </div>
      {/* Row 2 rests right-aligned via the JS rest offset in the effect
          above (its track starts at -maxOff, last item at the row's
          right edge); dragging right reveals the earlier items. */}
      <div
        ref={row2Ref}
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
          style={{ transform: `translateX(${off2}px)`, animation: "none" }}
        >
          {renderRowItems()}
        </div>
      </div>
    </div>
  );
}
