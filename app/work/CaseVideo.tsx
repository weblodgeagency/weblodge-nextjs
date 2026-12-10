// Case-study video block, exactly as on the live case pages (verified from
// the fresh live HTML of /work/rise-at-seven/ and /work/gary-neville/
// 2026-12-09): ONE video, rendered as an inline background Vimeo iframe
// (autoplay=1&background=1) with a "Play video" overlay LINK covering it
// (big lime play button bottom-left) plus a "Play video" pill LINK below —
// both open the SAME video in a modal (autoplay=0) whose player carries
// the round Play/Pause + Mute/Unmute buttons and a lime progress bar, and
// which has NO Close button and NO titled iframes (R24-C, item 18).
// The inline video has NO Play/Pause or Mute controls on the live site:
// the live Rise page carries "Play/Pause video" x2 and "Mute/Unmute video"
// x2 in total — one set in the case modal, one in the site-wide showreel
// modal (Vimeo 922839949) — and "Play video" x2 (overlay + pill).
// The only other Vimeo ID on the live Rise page is the showreel's
// 922839949, which is the site-wide showreel modal, NOT a second Rise
// video: there is no distinct second case video to add.
"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "../components/GooeyButton";

const ROUND_BTN: React.CSSProperties = {
  position: "absolute",
  bottom: 24,
  zIndex: 20,
  width: 40,
  height: 40,
  // Live modal controls are <a> links, w-10 h-10, bg-gray-600
  // bg-opacity-70 — verified 2026-12-09 from the fresh live Shape
  // Wrapped / Rise HTML (modals 509570/509574/509578, 497746). Live's
  // gray-600 is #010202, so bg-opacity-70 = rgba(1,2,2,0.7), not
  // Tailwind gray-500 rgba(75,85,99,0.7) (R25 fold fix).
  background: "rgba(1, 2, 2, 0.7)",
  color: "#fff",
  border: 0,
  borderRadius: 999,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  textDecoration: "none",
};

const PLAY_ICON = (
  <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
    <path d="M384 256L0 32v448l384-224z" />
  </svg>
);
const PAUSE_ICON = (
  <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
    <path d="M128 32h-64a32 32 0 0 0-32 32v384a32 32 0 0 0 32 32h64a32 32 0 0 0 32-32V64a32 32 0 0 0-32-32zm192 0h-64a32 32 0 0 0-32 32v384a32 32 0 0 0 32 32h64a32 32 0 0 0 32-32V64a32 32 0 0 0-32-32z" />
  </svg>
);
const VOLUME_ON_ICON = (
  <svg width="14" height="14" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true">
    <path d="M336 0v512L96 320H0V192h96L336 0zM448 256l96-96v192l-96-96zm64-128l32-32v320l-32-32V128z" />
  </svg>
);
const VOLUME_OFF_ICON = (
  <svg width="14" height="14" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true">
    <path d="M48.4 14.8L29.4.1 0 38l19 14.7 572.5 444.5 19 14.7 29.4-37.9-19-14.7-95.1-73.8C557 351.3 576 305.9 576 256c0-62.8-30.2-118.6-76.8-153.6l-28.8 38.4c35 26.3 57.6 68.1 57.6 115.2 0 38.8-15.3 74-40.3 99.9l-38.2-29.7c18.8-17.5 30.5-42.5 30.5-70.2 0-31.4-15.1-59.3-38.4-76.8l-28.8 38.4c11.7 8.8 19.2 22.7 19.2 38.4s-7.5 29.6-19.2 38.4l5.9 7.9-66.7-51.8V32h-48l-108.8 96.7L48.4 14.8zM352 373.3L81.2 160H32v192h128l144 128h48V373.3z" />
  </svg>
);

export default function CaseVideo({
  vimeo,
  title,
  // Live blog-post Vimeo blocks carry no sr-only "Play video" text in
  // their overlay (only the pill button below says it), while live case
  // pages do — so blog embeds pass false.
  overlaySrOnly = true,
  // Round 43 (item 3b): poster-only blog video — live's
  // the-benefits-of-using-craft-cms block shows a static poster image
  // inline (no inline background iframe; the single iframe lives in
  // the hidden modal). When set, the panel shows this poster image
  // instead of the inline background iframe; overlay, pill and modal
  // are unchanged. Other Vimeo blocks keep the inline iframe.
  poster,
}: {
  vimeo: string;
  title: string;
  overlaySrOnly?: boolean;
  poster?: { src: string; srcset?: string; alt: string };
}) {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // R26 item 6 — live's work-dialog "lime X" is the custom drag cursor
  // (gary.html modal 409204: full-area .js-cursor-trigger-drag layer with
  // data-icon="xmark", and the site-wide .js-cursor-drag 96px lime circle
  // centred on the mouse, xl only). The replica had neither, so the open
  // Gary dialog showed no lime X at all (check 25). The cursor div at the
  // end of the modal mirrors the blog modal's #bv-cursor pattern; its
  // position is set from the mouse by moveCursor (ref, no re-render).
  const cursorRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [cursorOn, setCursorOn] = useState(false);
  // R27 — WHY check 26 saw 0 lime pixels although this mechanism
  // exists: moveCursor only runs on mousemove OVER the panel, and a
  // click that opens the dialog fires no mousemove — so with the mouse
  // left sitting on the "Play video" pill, the cursor stayed
  // display:none (verified locally: gary-nomove.png has 0 lime pixels;
  // after mouse.move the 96px circle appears centred on the pointer).
  // Live's cursor is site-wide and follows the mouse everywhere, and
  // opening the modal under a stationary mouse fires mouseover on the
  // close layer, so live shows the lime X immediately. Fix: track the
  // mouse globally (ref only, no re-render) and, on open, hit-test the
  // last known pointer position against the panel — if it is inside,
  // show the cursor there at once, with no pointer movement needed.
  // onMouseEnter below covers the pointer entering the panel later.
  const lastMouse = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const onDocMove = (e: MouseEvent) => {
      lastMouse.current = { x: e.clientX, y: e.clientY };
    };
    document.addEventListener("mousemove", onDocMove);
    return () => document.removeEventListener("mousemove", onDocMove);
  }, []);
  const showCursorAt = (x: number, y: number) => {
    const c = cursorRef.current;
    if (c) {
      c.style.left = `${x}px`;
      c.style.top = `${y}px`;
    }
    if (!cursorOn) setCursorOn(true);
  };
  useEffect(() => {
    if (!open) return;
    const m = lastMouse.current;
    const p = panelRef.current;
    if (m && p) {
      const r = p.getBoundingClientRect();
      if (m.x >= r.left && m.x <= r.right && m.y >= r.top && m.y <= r.bottom) {
        showCursorAt(m.x, m.y);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open ]);
  const moveCursor = (e: { clientX: number; clientY: number }) => {
    showCursorAt(e.clientX, e.clientY);
  };
  const hideCursor = () => {
    if (cursorOn) setCursorOn(false);
  };

  const post = (method: string, value?: unknown) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ method, value }),
      "https://player.vimeo.com"
    );
  };

  // Subscribe to player events once the modal iframe is ready, and keep
  // the Play/Pause + progress state in sync with the player. The live
  // modal starts the video when it opens.
  useEffect(() => {
    if (!open) return;
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== "https://player.vimeo.com") return;
      let data: { event?: string; data?: { seconds?: number; duration?: number } };
      try {
        data = JSON.parse(e.data);
      } catch {
        return;
      }
      if (data.event === "ready") {
        post("addEventListener", "play");
        post("addEventListener", "pause");
        post("addEventListener", "timeupdate");
      }
      if (data.event === "play") setPlaying(true);
      if (data.event === "pause") setPlaying(false);
      if (data.event === "timeupdate" && data.data?.duration) {
        setProgress((data.data.seconds ?? 0) / data.data.duration);
      }
    };
    window.addEventListener("message", onMsg);
    const t = window.setTimeout(() => {
      post("play");
      setPlaying(true);
    }, 400);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("message", onMsg);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open ]);

  const close = () => {
    post("pause");
    setPlaying(false);
    setCursorOn(false);
    setOpen(false);
  };

  const togglePlay = () => {
    post(playing ? "pause" : "play");
    setPlaying(!playing);
  };

  const toggleMute = () => {
    post("setVolume", muted ? 1 : 0);
    setMuted(!muted);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Round 44 (item 7, 2026-12-10, fresh live
  // the-benefits-of-using-craft-cms HTML): live's video area lists the
  // modal iframe FIRST, then the inline block (overlay link, poster
  // image, "Play video" pill) — the modal div sits BEFORE the inline
  // block in live's served HTML (modal 248343 at ~112k, inline block at
  // ~116k). The replica rendered panel first, modal last, so its AX
  // order was poster-before-iframe. When a poster is set, the modal is
  // rendered before the panel and the overlay link before the poster
  // image, exactly as on live. Non-poster (case-page) order is
  // unchanged: inline iframe, overlay, pill, modal. Node count
  // unchanged (7 in the video area). The overlay keeps z-index 20
  // (.case-video-overlay), so painting/click order is unchanged when
  // it precedes the poster <img> in the DOM.
  //
  // Round 47 (item 5, 2026-12-10, fresh live /work/rise-at-seven/,
  // /work/unpolished/ and /work/gary-neville/ HTML): the SAME
  // modal-first order holds for the NON-poster case pages too — live
  // Rise lists modal iframe 1108090149 at 110018, Play/Pause 111317,
  // Mute 111972, overlay "Play video" 113826, inline iframe 114407,
  // pill "Play video" 116544 (Gary 937676679 and Unpolished 937671608
  // follow the identical order). The replica rendered inline iframe,
  // overlay, pill, modal, so its AX order was Play video links before
  // the iframe + controls. The modal is therefore rendered FIRST for
  // every CaseVideo now (poster and non-poster alike), and the
  // non-poster panel lists the overlay link before the inline iframe,
  // exactly as on live. The poster branch is unchanged in effect
  // (modal, overlay, poster, pill — the benefits-of-craft order check
  // 44 verified). The modal is position:fixed and the overlay keeps
  // z-index 20, so painting/click order is unchanged. Node count
  // unchanged.
  const posterImg = poster ? (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={poster.src}
        srcSet={poster.srcset}
        sizes="100vw"
        alt={poster.alt}
        loading="lazy"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block", border: 0 }}
      />
  ) : null;
  const inlineIframe = (
      <iframe
        src={`https://player.vimeo.com/video/${vimeo}?autoplay=1&loop=1&autopause=0&mute=1&controls=0&background=1`}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
        allow="autoplay; fullscreen"
      />
  );
  const overlayLink = (
    <>
    {/* Live (R24-C, item 18): the whole video is a "Play video" LINK
        covering it (big lime play button bottom-left), and the pill
        below is a LINK too — live uses <a href="#"> for both, no
        <button>, and the modal has NO Close button and its iframes
        carry NO title attribute. href="#" + preventDefault keeps the
        page in place; the modal closes via backdrop click, Escape,
        the video-area close layer, or the close link, as on live
        (R26: the close layer + lime X drag cursor). */}
    <a
      href="#"
      className="case-video-overlay"
      onClick={(e) => {
        e.preventDefault();
        setOpen(true);
      }}
    >
      {overlaySrOnly && <span className="case-video-sr-only">Play video</span>}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 24,
          bottom: 24,
          width: 56,
          height: 56,
          borderRadius: 999,
          background: "var(--lime)",
          color: "var(--text)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="14" height="14" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
          <path d="M384 256L0 32v448l384-224z" />
        </svg>
      </span>
    </a>
    </>
  );
  const modal = (
    <>
      {/* Live case pages carry TWO iframes for the case video in the DOM at
          all times (inline background + modal) plus the site-wide showreel
          modal iframe: the modal stays mounted but hidden when closed (its
          iframe is always in the DOM, as on the live site), so the built
          HTML contains the case Vimeo ID in two iframe tags. */}
      {/* The modal stays mounted but hidden when closed (its iframe is
          always in the DOM, as on the live site). Hidden with opacity-0 +
          pointer-events-none — exactly as live — NOT display:none, so the
          "Play/Pause video" / "Mute/Unmute video" text stays in the
          browser's innerText dump when the modal is closed. Live's modal
          (x-data="modal497746" on /work/rise-at-seven/) is a plain fixed
          div — NO role="dialog", NO aria-modal, NO aria-label — so this
          one carries none either: the replica used to expose a
          "Rise At Seven video" dialog that live does not have. */}
      <div
        className="showreel-modal"
        onClick={close}
        style={{ display: "flex", opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none", transition: "opacity 0.3s ease" }}
      >
          {/* R26: the close link moved INSIDE the panel (absolute top-4
              right-4, as on live — it was position:fixed outside the panel)
              and the full-area close layer + lime X cursor were added; see
              inside .showreel-modal-inner below. */}
          <style>{`@media (min-width: 1280px) { .vimeo-modal-close-link { display: none !important; } }`}</style>
          {/* R27: live's .modal-background layer (transparent + blur(10px)
              at >=1280px, rgba(245,245,245,0.9) at 768-1279px — see
              globals.css). The old dark root background is gone; this
              layer is the backdrop now, exactly as on live (gary.html
              modal 409204). z-10, so the panel below needs z-20.
              DO NOT re-add a dark backdrop for Rise: round 30 added a
              `darkBackdrop` flag on check 29's render observation that
              live's Rise backdrop was dark/black — check 30 PROVED that
              observation wrong (live's Rise backdrop samples
              255,255,255 at (100,500) AND (1800,500), exactly like
              Gary's), so the flag was deleted in round 31 and Rise
              returns to the transparent + blur(10px) .modal-background
              like Gary. Fresh live rise.html modal 497746 and
              gary.html modal 409204 carry the IDENTICAL
              `.modal-background` layer, and live app.css gives it
              transparent + blur(10px) at >=1280px for both — no dark
              value exists in live's source. */}
          <div
            className="absolute top-0 left-0 w-full h-full z-10 modal-background"
            onClick={close}
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 10 }}
          />
          {/* R28 (Worker B) — live's stack wrapper (gary.html modal
              409204): the panel is w-15/16 of a w-15/16 stack
              (max-w-6xl | 3xl:max-w-7xl | 4xl:max-w-9xl) = 1200x675
              centred at x360 at 1920. The old single-element 87.89vw
              rule measured 1200x675 @ (360,162.5) locally pre-fix, so
              at 1920 it was already right — but it sized the panel
              directly off vw, while live sizes it off the stack; the
              stack mirrors live's structure so the panel width derives
              from live's own sizing context at any viewport. Rules in
              globals.css (dialog rules); VimeoModal/blog modals carry
              no .case-video-stack ancestor and are untouched. */}
          <div className="case-video-stack">
            <div style={{ position: "relative", width: "100%" }}>
              <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <div
            ref={panelRef}
            className="showreel-modal-inner"
            onClick={(e) => e.stopPropagation()}
            onMouseEnter={moveCursor}
            onMouseMove={moveCursor}
            onMouseLeave={hideCursor}
            style={{ zIndex: 20 }}
          >
            <iframe
              ref={iframeRef}
              src={`https://player.vimeo.com/video/${vimeo}?autoplay=0&loop=1&autopause=0&mute=1&controls=0`}
              style={{ width: "100%", height: "100%", border: 0 }}
              allow="autoplay; fullscreen"
            />
            {/* Live full-area close layer (gary.html modal 409204): absolute
                top-0 left-0 w-full h-full z-20, js-cursor-trigger-drag,
                data-icon="xmark", click closes. It sits above the iframe
                and below the control links (same z-20, later in the DOM),
                so the Play/Pause + Mute links stay clickable. */}
            <div
              className="absolute top-0 left-0 w-full h-full z-20 js-cursor-trigger-drag"
              data-icon="xmark"
              onClick={close}
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 20 }}
            />
            {/* Live close link (R24-C, item 18): <a href="#">, absolute
                top-4 right-4 IN the panel, 40px dark-grey circle, sr-only
                "Close modal", xmark SVG, xl:hidden (hidden at >=1280px, as
                on live — via the <style> rule, same as VimeoModal's
                showreel modal). NOT a "Close ✕" button. */}
            <a
              href="#"
              className="vimeo-modal-close-link"
              style={{
                position: "absolute",
                top: 16,
                right: 16,
                zIndex: 20,
                width: 40,
                height: 40,
                background: "rgba(1, 2, 2, 0.7)",
                color: "#fff",
                borderRadius: 999,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                textDecoration: "none",
                pointerEvents: open ? "auto" : "none",
              }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                close();
              }}
            >
              <span className="sr-only">Close modal</span>
              <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                <path d="M326.6 166.6l22.7-22.6L304 98.7l-22.6 22.6-89.4 89.4-89.4-89.4L80 98.7 34.7 144l22.6 22.6 89.4 89.4-89.3 89.4L34.7 368 80 413.3l22.6-22.6 89.4-89.4 89.4 89.4 22.6 22.6 45.3-45.3-22.6-22.6-89.4-89.4 89.4-89.4z" />
              </svg>
            </a>
            <a
              href="#"
              style={{ ...ROUND_BTN, left: 16 }}
              onClick={(e) => {
                e.preventDefault();
                togglePlay();
              }}
            >
              <span className="sr-only">Play/Pause video</span>
              {playing ? PAUSE_ICON : PLAY_ICON}
            </a>
            <a
              href="#"
              style={{ ...ROUND_BTN, right: 16 }}
              onClick={(e) => {
                e.preventDefault();
                toggleMute();
              }}
            >
              <span className="sr-only">Mute/Unmute video</span>
              {muted ? VOLUME_OFF_ICON : VOLUME_ON_ICON}
            </a>
            {/* Live modal progress bar: h-1.5 white/20 track, lime fill. */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                zIndex: 20,
                height: 6,
                width: "100%",
                background: "rgba(255,255,255,0.2)",
              }}
            >
              <div
                style={{
                  height: 6,
                  background: "var(--lime)",
                  width: `${Math.round(progress * 100)}%`,
                  transition: "width 0.3s linear",
                }}
              />
            </div>
          </div>
              </div>
            </div>
          </div>
          {/* R26 item 6 — lime X drag cursor (see cursorRef/moveCursor
              above): 96px lime circle with an X, centred on the mouse
              while it is over the video panel, xl only,
              pointer-events:none so clicks still reach the video and the
              controls. Mirrors the blog modal's #bv-cursor; live's is the
              site-wide .js-cursor-drag element (gary.html ~line 241). */}
          <div
            ref={cursorRef}
            className={`case-video-cursor${cursorOn ? " case-video-cursor-on" : ""}`}
            aria-hidden="true"
          >
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M6 6l16 16M22 6L6 22" stroke="#010202" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>
    </>
  );

  return (
    <>
      {/* Round 47 (item 5): the modal is rendered FIRST for every
          CaseVideo (poster and non-poster) — live places the modal div
          before the inline video block on every page that carries one
          (Rise/Gary/Unpolished case pages, benefits-of-craft, homepage,
          about workation, /shopify/ Stoneletters). */}
      {modal}
      <div className="hero-panel-video" style={{ marginTop: 32 }}>
        {poster ? (
          <>
            {overlayLink}
            {posterImg}
          </>
        ) : (
          <>
            {/* Round 47 (item 5): live lists the overlay "Play video"
                link BEFORE the inline iframe (Rise: overlay 113826,
                inline iframe 114407) — swapped to match. */}
            {overlayLink}
            {inlineIframe}
          </>
        )}
      </div>
      <div style={{ marginTop: 16 }}>
        <a
          href="#"
          className="btn btn-secondary"
          onClick={(e) => {
            e.preventDefault();
            setOpen(true);
          }}
        >
          Play video
        </a>
      </div>
    </>
  );
}

// Sticky "Visit Website" button at the bottom centre of the viewport, as
// on the live case pages: visible while scrolling, hidden when the user
// reaches the last 1000px of the page (near the footer).
//
// R43: live's pill is a TWO-PART control, not a single pill with an inline
// arrow (fresh live Gary/Rise/Flashmasters/Natterjack HTML, 2026-12-10):
//   <div class="relative group inline-flex items-center">
//     <svg><defs><filter id="buttonFilter"> (feGaussianBlur 5 +
//       feColorMatrix 19/-9 — the gooey merge) </defs></svg>
//     <a style="filter: url(#buttonFilter)">
//       <div pill: inline-flex, rounded-full, bg #010202, white,
//         py-2 px-5, 16px/400> Visit Website </div>
//       <div circle: bg #010202, -ml-1, rounded-full, w-9 h-9 (36px) />
//     </a>
//     <div arrow overlay: w-9 h-9, absolute top-0 right-0, z-20,
//       two 12x12 SVGs (primary + secondary, the hover slide) />
//   </div>
// Measured in live's own render (1920x1000): text pill 131x36 at x879,
// circle 36x36 at x1005, arrow SVG 12x12 at x1017, total 162x36.
// This reproduces that structure exactly (filter id renamed
// case-visit-filter; the link stays the fixed .case-visit-sticky
// wrapper's child, so placement + hiding are unchanged). The arrow
// overlay sits OUTSIDE the filtered <a> on live, so the gooey filter
// never blurs it — same here. Hover (xl, as live): circle + arrow
// translate +12px and rotate 45deg, and the primary arrow slides out
// up-right while the secondary slides in from down-left (live drives
// the icon swap with JS; this is the CSS equivalent).
export function CaseVisitButton({ href, label }: { href: string; label: string }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setVisible(
        window.innerHeight + window.scrollY <= document.body.offsetHeight - 1000
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`case-visit-sticky${visible ? "" : " case-visit-sticky-hidden"}`}>
      <div className="case-visit-group">
        <svg width="0" height="0" className="case-visit-filter-svg" aria-hidden="true">
          <defs>
            <filter id="case-visit-filter" colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
              <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="buttonFilter" />
              <feComposite in="SourceGraphic" in2="buttonFilter" operator="atop" />
              <feBlend in="SourceGraphic" in2="buttonFilter" />
            </filter>
          </defs>
        </svg>
        <a href={href} target="_blank" rel="noopener noreferrer" className="case-visit-link">
          <span className="case-visit-pill">{label}</span>
          <span className="case-visit-circle" aria-hidden="true" />
        </a>
        <div className="case-visit-arrow" aria-hidden="true">
          <span className="case-visit-arrow-icons">
            <span className="case-visit-arrow-icon-primary">
              <ArrowIcon />
            </span>
            <span className="case-visit-arrow-icon-secondary">
              <ArrowIcon />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
