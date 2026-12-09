// Vimeo modal player, exactly as the live site's showreel/testimonial
// modals (verified from ~/workspace/r16/home.html, modal 423709, fresh
// 2026-12-09): the modal is a PLAIN <div> — no role="dialog", no
// aria-modal, no aria-hidden anywhere on the live page (both counts are
// zero in home.html) — hidden with opacity-0 + pointer-events-none, with
// a full-screen .modal-background layer that closes it on click and a
// full-area close layer (data-icon="xmark") over the video. The close
// control is an <a href="#"> link (top-4 right-4, 40px grey circle,
// sr-only "Close modal", xmark SVG, xl:hidden), NOT a "Close ✕" button.
// The Vimeo iframe is UNTITLED on live (no title attribute on any of the
// four homepage modals) and carries the same URL params as live
// (autoplay=0, mute=1, controls=0), plus the live site's own round
// Play/Pause and Mute <a> links overlaid on the video, driven through
// the Vimeo postMessage API. The video autoplays when the modal opens,
// as on the live site.
//
// Live pattern (modal 423709):
// - Outer: `fixed top-0 left-0 w-screen h-screen flex justify-center
//   items-center opacity-0 pointer-events-none` (opacity-100 /
//   pointer-events-auto when visible).
// - Background: `absolute top-0 left-0 w-full h-full z-10 …
//   modal-background`, click closes.
// - Inner container: `relative z-20 transition-opacity opacity-0 …
//   max-w-6xl`, then `relative w-full` > `w-full flex justify-center` >
//   `w-15/16 relative rounded-2xl overflow-hidden group | lg:rounded-3xl`
//   (the video box) > `w-full aspect-ratio-16/9 … relative` (iframe).
// - Close layer: `absolute top-0 left-0 w-full h-full z-20 …
//   js-cursor-trigger-drag` data-icon="xmark", click closes.
// - Close link: `absolute top-4 right-4 z-20 w-10 h-10 bg-gray-600
//   bg-opacity-70 text-white rounded-full flex items-center
//   justify-center || xl:hidden`, sr-only "Close modal".
// - Controls: <a href=""> links, `absolute bottom-6 left-4 / right-4
//   z-20 w-10 h-10 bg-gray-600 bg-opacity-70 text-white rounded-full
//   flex items-center justify-center`, with a sr-only "Play/Pause video" /
//   "Mute/Unmute video" div plus the play/pause/volume SVGs, inside the
//   wrapper `transition-opacity relative z-20 xl:opacity-0
//   xl:group-hover:opacity-100` (controls hidden at xl until hovered).
// - Progress bar: `absolute bottom-0 left-0 z-20 h-1.5 w-full bg-white
//   bg-opacity-20` with a `h-1.5 bg-primary-600` fill.
// - The hidden modal is `opacity-0 pointer-events-none` (NOT display:none),
//   so its control text stays in the browser's innerText dump when closed.
// This project has no Tailwind, so the live class strings are carried
// verbatim for markup fidelity and the geometry is set with inline styles
// (the established pattern in this file — CaseVideo does the same, though
// it still uses the old rgba(75, 85, 99, 0.7) grey; live's gray-600 is
// #010202, see CONTROL_LINK_STYLE below).
"use client";

import { useEffect, useRef, useState } from "react";

// Live modal control link: 40px round circle, Tailwind gray-600 at 70%
// opacity, bottom-6 (24px) from the video's bottom edge. Round 25
// (Worker B): live's gray-600 is NOT Tailwind's default #4b5563 —
// MadeByShape's Tailwind config redefines it as #010202 (verified in
// the live stylesheet: `.bg-gray-600{...background-color:rgba(1,2,2,...)}`),
// and the live modal controls compute to rgba(1,2,2,0.7) in the browser
// (r24 modal tables). The old rgba(75,85,99,0.7) made the replica's
// circles visibly greyer than live's near-black ones.
const CONTROL_LINK_STYLE: React.CSSProperties = {
  position: "absolute",
  bottom: 24,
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
  // Overridden per link with `visible ? "auto" : "none"`: live's links
  // inherit pointer-events:none from the hidden modal, and a closed
  // modal's link must not swallow clicks meant for the open modal
  // (all modals share the same screen position).
  pointerEvents: "auto",
};

// Live SVG icons (from home.html modal 423709): play 12x16 viewBox
// 0 0 384 512, pause 10x16 viewBox 0 0 320 512, volume on/off viewBox
// 0 0 640 512 (live class w-3 h-3 = 12px), close xmark viewBox
// 0 0 384 512 (live class w-3 h-3 = 12px). Live has no aria-hidden
// anywhere, so neither do these.
const PLAY_ICON = (
  <svg width="12" height="16" viewBox="0 0 384 512" fill="currentColor">
    <path d="M384 256L0 32v448l384-224z" />
  </svg>
);
const PAUSE_ICON = (
  <svg width="10" height="16" viewBox="0 0 320 512" fill="currentColor">
    <path d="M128 64H0v384h128V64zm192 0H192v384h128V64z" />
  </svg>
);
const VOLUME_ON_ICON = (
  <svg width="12" height="12" viewBox="0 0 640 512" fill="currentColor">
    <path d="M592 256c0 78.5-37.7 148.2-96 192l28.8 38.4C594.7 433.9 640 350.3 640 256.1v-.2c0-94.2-45.3-177.8-115.2-230.3L496 64c58.3 43.8 96 113.5 96 192zM438.4 371.2l28.8 38.4c46.6-35 76.8-90.8 76.8-153.6s-30.2-118.6-76.8-153.6l-28.8 38.4c35 26.3 57.6 68.1 57.6 115.2s-22.6 88.9-57.6 115.2zM400 256c0 15.7-7.5 29.6-19.2 38.4l28.8 38.4c23.3-17.5 38.4-45.4 38.4-76.8s-15.1-59.3-38.4-76.8l-28.8 38.4c11.7 8.8 19.2 22.7 19.2 38.4zM0 160v192h128l144 128h48V32h-48L128 160H0z" />
  </svg>
);
const VOLUME_OFF_ICON = (
  <svg width="12" height="12" viewBox="0 0 640 512" fill="currentColor">
    <path d="M48.4 14.8L29.4.1 0 38l19 14.7 572.5 444.5 19 14.7 29.4-37.9-19-14.7-95.1-73.8C557 351.3 576 305.9 576 256c0-62.8-30.2-118.6-76.8-153.6l-28.8 38.4c35 26.3 57.6 68.1 57.6 115.2 0 38.8-15.3 74-40.3 99.9l-38.2-29.7c18.8-17.5 30.5-42.5 30.5-70.2 0-31.4-15.1-59.3-38.4-76.8l-28.8 38.4c11.7 8.8 19.2 22.7 19.2 38.4s-7.5 29.6-19.2 38.4l5.9 7.9-66.7-51.8V32h-48l-108.8 96.7L48.4 14.8zM352 373.3L81.2 160H32v192h128l144 128h48V373.3z" />
  </svg>
);
// Live close (xmark) icon, modal 423709: w-3 h-3 (12px), viewBox 0 0 384 512.
const CLOSE_ICON = (
  <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor">
    <path d="M326.6 166.6l22.7-22.6L304 98.7l-22.6 22.6-89.4 89.4-89.4-89.4L80 98.7 34.7 144l22.6 22.6 89.4 89.4-89.3 89.4L34.7 368 80 413.3l22.6-22.6 89.4-89.4 89.4 89.4 22.6 22.6 45.3-45.3-22.6-22.6-89.4-89.4 89.4-89.4z" />
  </svg>
);

export default function VimeoModal({
  videoId,
  onClose,
  visible = true,
  variant = "showreel",
}: {
  videoId: string;
  // Accepted for caller compatibility but intentionally NOT rendered:
  // the live site's Vimeo iframes carry NO title attribute (verified in
  // ~/workspace/r16/home.html — all four homepage modals, 423709 /
  // 430895 / 430950 / 426302, have untitled iframes), and a titled
  // iframe showed up in the top-of-page structure as "Watch our
  // Showreel" (check 15). Callers may still pass a title; it is ignored.
  title?: string;
  onClose: () => void;
  // When false the modal stays mounted but hidden (its iframe is always in
  // the DOM, as on the live site) and the video is paused. Hidden with
  // opacity-0 + pointer-events-none — exactly as live — NOT display:none,
  // so the "Play/Pause video" / "Mute/Unmute video" text stays in the
  // browser's innerText dump when the modal is closed.
  visible?: boolean;
  // Round 27: per-modal geometry in the 1800-2099px band (see the
  // <style> block). Live's static HTML gives every modal the same
  // 1200x675-centred stack, but the live browser measures per-modal
  // widths/offsets: 'andy' ~1190 wide at x 210, 'workation' ~1090
  // wide at x 210 (check 26, 1920x1000). 'showreel' (SiteNav) and
  // 'testimonial' have no live-browser width contradicting the
  // class-derived 1200x675 centred, so they take no band rule.
  variant?: "showreel" | "andy" | "testimonial" | "workation";
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  // Round 27 — lime X drag cursor (live's site-wide .js-cursor-drag,
  // 96px lime circle centred on the mouse, xl only). VimeoModal had NO
  // cursor at all, so check 26 saw 0 lime pixels in the Andy /
  // workation / showreel / testimonial dialogs even with the mouse
  // moved over the panel. Same mechanism as CaseVideo (globals.css
  // .case-video-cursor): track the mouse globally (ref only) and, on
  // open, hit-test the last known pointer position against the panel —
  // inside => show the lime X there at once, with no pointer movement
  // needed (a click that opens the dialog fires no mousemove, so a
  // mousemove-only trigger leaves the cursor hidden — the CaseVideo
  // bug check 26 found in the Gary/Rise dialogs).
  const cursorRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [cursorOn, setCursorOn] = useState(false);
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
    setCursorOn(true);
  };
  const moveCursor = (e: { clientX: number; clientY: number }) => {
    showCursorAt(e.clientX, e.clientY);
  };
  const hideCursor = () => {
    setCursorOn(false);
  };
  useEffect(() => {
    if (!visible) {
      setCursorOn(false);
      return;
    }
    const m = lastMouse.current;
    const p = panelRef.current;
    if (m && p) {
      const r = p.getBoundingClientRect();
      if (m.x >= r.left && m.x <= r.right && m.y >= r.top && m.y <= r.bottom) {
        showCursorAt(m.x, m.y);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);
  // Live xl behaviour: the controls wrapper is opacity-0 until the video
  // is hovered (xl:opacity-0 xl:group-hover:opacity-100). Below xl the
  // controls are always visible.
  const [isXl, setIsXl] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = () => setIsXl(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const post = (method: string, value?: unknown) => {
    const w = iframeRef.current?.contentWindow;
    if (!w) return;
    w.postMessage(JSON.stringify({ method, value }), "https://player.vimeo.com");
  };

  // Keep the Play/Pause icon and the live-style progress bar in sync with
  // the player, exactly as the live modal does (js-modal-video-progress).
  useEffect(() => {
    if (!visible) return;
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
    return () => window.removeEventListener("message", onMsg);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  useEffect(() => {
    if (!visible) {
      post("pause");
      setPlaying(false);
      return;
    }
    // The live modal starts the video when it opens.
    const t = window.setTimeout(() => {
      post("play");
      setPlaying(true);
    }, 400);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const togglePlay = () => {
    if (playing) {
      post("pause");
      setPlaying(false);
    } else {
      post("play");
      setPlaying(true);
    }
  };

  const toggleMute = () => {
    const next = !muted;
    post("setVolume", next ? 0 : 1);
    setMuted(next);
  };

  // Live modal 423709 structure (r16/home.html): a plain <div> — no
  // role="dialog", no aria-modal, no aria-hidden — hidden with opacity-0
  // + pointer-events-none; a .modal-background layer closes on click;
  // the video box carries the full-area close layer, the <a> close link
  // (xl:hidden), the Play/Pause + Mute links and the progress bar.
  // The inner box needs z-20 so it sits above the z-10 background layer.
  // The close link is hidden at >=1280px by the <style> below (live's
  // xl:hidden class), NOT by JS matchMedia: the replica's old
  // `display: isXl ? "none" : "flex"` only applied after hydration, so
  // the static HTML still carried a visible "Close modal" link at the
  // top of the page (check 15). The stylesheet rule hides it in the
  // server-rendered HTML too, exactly as live.
  return (
    <div
      className="showreel-modal fixed top-0 left-0 w-screen h-screen flex justify-center items-center"
      style={{
        display: "flex",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transition: "opacity 0.3s ease",
        // Live's modal root carries NO padding (the replica's globals
        // .showreel-modal adds 24px, which shrinks the stack below
        // ~1280px viewports — e.g. at 1024px live's panel is 900px and
        // 24px root padding would make it 858px — so the padding is
        // removed here, exactly as live).
        padding: 0,
      }}
    >
      <style>{`
        @media (min-width: 1280px) { .vimeo-modal-close-link { display: none !important; } }
        .vimeo-modal-stack { width: 93.75%; max-width: 1152px; }
        @media (min-width: 1800px) { .vimeo-modal-stack { max-width: 1280px; } }
        @media (min-width: 2100px) { .vimeo-modal-stack { max-width: 1536px; } }
        /* Round 27 (Worker A): PER-MODAL geometry in the 3xl band
           (1800-2099px), REPLACING Round 26's shared 944px override.
           The shared rule was right for the blog-post showreel only in
           Worker B's assumption — check 26 (live browser 1920x1000)
           measures the homepage Andy modal at ~1190 wide (x 210-1400)
           and the About workation modal at ~1090 wide (x 210-1300),
           so the shared 944px made those ~250px / ~150px too narrow.
           Live's static HTML gives every modal the same stack
           (w-15/16 max-w-6xl | 3xl:max-w-7xl | 4xl:max-w-9xl) = 1200x675
           centred at 1920, so these per-modal numbers are reproduced
           directly from the live-browser measurements (no principled
           derivation exists — same caveat as the blog modal's Round 26
           rule in [slug]/page.tsx):
           - showreel (SiteNav, 922839949) + testimonial (743096229):
             no live-browser width contradicts the class-derived
             1200x675 centred, so NO band rule — the base stack rules
             above apply.
           - andy (822986690, home hero + expertise): live ~1190 wide,
             x 210-1400. Panel 1190 => stack 1190/0.9375 = 1269px;
             centred stack x = 325.5, target stack x = 170.5, so
             translateX = -155px. Live y 70-420 cannot be a 16:9 panel
             box (1190 wide implies 669 tall), so vertical stays
             centred — live check to re-measure with element/method.
           - workation (822986690, /about): live ~1090 wide, x 210-1300.
             Panel 1090 => stack 1163px; centred stack x = 378.5,
             target 173.5, so translateX = -205px. (Live y 150-780 vs
             centred top 193.5 left for the same re-measurement.)
           The blog bv modals keep their own 944px rule in
           [slug]/page.tsx and do NOT use VimeoModal. */
        @media (min-width: 1800px) and (max-width: 2099px) { .vimeo-modal-stack[data-variant="andy"] { width: 1269px; max-width: 1269px; transform: translate(-155px, 0); } }
        @media (min-width: 1800px) and (max-width: 2099px) { .vimeo-modal-stack[data-variant="workation"] { width: 1163px; max-width: 1163px; transform: translate(-205px, 0); } }
        @media (min-width: 1024px) { .vimeo-modal-panel { border-radius: 24px; } }
      `}</style>
      <div
        className="absolute top-0 left-0 w-full h-full z-10 duration-300 transition-all modal-background"
        onClick={onClose}
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 10 }}
      />
      {/* Live stack/panel (modal 423709, home.html — same on every live
          modal: blog 509570/509574/509578, work 409204/497746): the panel
          is NOT a lone max-width:960px box. It is w-15/16 of a w-15/16
          stack capped at max-w-6xl (1152px) | 3xl:max-w-7xl (1280px at
          >=1800px) | 4xl:max-w-9xl (1536px at >=2100px), so the panel is
          1200x675 at 1920x1000 (1080x608 at 1440x900), centred — but
          Round 26: that 1920 figure is class-derived and WRONG per live
          checks 24+25 for the BLOG modals (live browser: panel ~944
          wide, top cut off, bottom ~511); the blog keeps its own 944px
          rule in [slug]/page.tsx. Round 27: the per-variant band rules
          in the <style> above reproduce check 26's live-browser widths
          for the andy/workation variants; showreel/testimonial keep the
          class-derived 1200x675 centred. The old
          lone .showreel-modal-inner relied on the globals.css cap
          (max-width:960px) and rendered the panel 960x540 — check 24
          item 9 saw the work dialogs at ~900px vs live's lightbox.
          The widths below are inline (plus the <style> breakpoints) so
          they beat the globals.css cap without touching globals.css.
          The two intermediate divs are live's verbatim structure
          (`relative w-full` > `w-full flex justify-center`). */}
      <div
        className="vimeo-modal-stack"
        data-variant={variant}
        style={{ position: "relative", zIndex: 20, display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <div style={{ position: "relative", width: "100%" }}>
          <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
      <div
        ref={panelRef}
        className="showreel-modal-inner group relative rounded-2xl overflow-hidden vimeo-modal-panel"
        onMouseEnter={(e) => { setHovered(true); moveCursor(e); }}
        onMouseMove={moveCursor}
        onMouseLeave={() => { setHovered(false); hideCursor(); }}
        style={{ zIndex: 20, width: "93.75%", maxWidth: "none" }}
      >
        {/* Live iframe (modal 423709): NO title attribute — the live
            iframe is untitled. class carries the live js-modal-video hook. */}
        <iframe
          ref={iframeRef}
          src={`https://player.vimeo.com/video/${videoId}?autoplay=0&loop=1&autopause=0&mute=1&controls=0`}
          className="w-full h-full absolute top-0 left-0 js-modal-video"
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }}
          frameBorder="0"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        {/* Live full-area close layer: clicking the video area closes
            the modal (live: absolute top-0 left-0 w-full h-full z-20,
            data-icon="xmark"). */}
        <div
          className="absolute top-0 left-0 w-full h-full z-20 js-cursor-trigger-drag"
          data-icon="xmark"
          onClick={onClose}
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 20 }}
        />
        {/* Live close link: <a href="#">, absolute top-4 right-4, 40px
            grey circle, sr-only "Close modal", xmark SVG, xl:hidden
            (hidden at >=1280px, as on live — via the <style> rule above,
            so it is hidden in the server-rendered HTML too). */}
        <a
          href="#"
          className="vimeo-modal-close-link absolute top-4 right-4 z-20 w-10 h-10 bg-gray-600 bg-opacity-70 text-white rounded-full flex items-center justify-center xl:hidden"
          style={{
            ...CONTROL_LINK_STYLE,
            top: 16,
            right: 16,
            left: "auto",
            bottom: "auto",
            // Live's links inherit pointer-events:none from the hidden
            // modal; the replica's links must too — otherwise the close
            // link of a CLOSED modal (all four modals share the same
            // screen position) sits on top of the OPEN modal's close
            // link and swallows its clicks.
            pointerEvents: visible ? "auto" : "none",
          }}
          onClick={(e) => {
            e.preventDefault();
            onClose();
          }}
        >
          <div className="sr-only">Close modal</div>
          {CLOSE_ICON}
        </a>
        {/* Live controls wrapper: `transition-opacity relative z-20
            xl:opacity-0 xl:group-hover:opacity-100`. The wrapper is
            absolutely positioned over the video (inert Tailwind classes
            aside, the geometry comes from the inline style) so the two
            links sit bottom-6 left-4 / right-4 of the video. */}
        <div
          className="transition-opacity relative z-20 xl:opacity-0 xl:group-hover:opacity-100"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 20,
            pointerEvents: "none",
            transition: "opacity 0.3s ease",
            opacity: isXl && !hovered ? 0 : 1,
          }}
        >
          <a
            href=""
            className="absolute bottom-6 left-4 z-20 w-10 h-10 bg-gray-600 bg-opacity-70 text-white rounded-full flex items-center justify-center"
            style={{ ...CONTROL_LINK_STYLE, left: 16, pointerEvents: visible ? "auto" : "none" }}
            onClick={(e) => {
              e.preventDefault();
              togglePlay();
            }}
          >
            <div className="sr-only">Play/Pause video</div>
            {playing ? PAUSE_ICON : PLAY_ICON}
          </a>
          <a
            href=""
            className="absolute bottom-6 right-4 z-20 w-10 h-10 bg-gray-600 bg-opacity-70 text-white rounded-full flex items-center justify-center"
            style={{ ...CONTROL_LINK_STYLE, right: 16, pointerEvents: visible ? "auto" : "none" }}
            onClick={(e) => {
              e.preventDefault();
              toggleMute();
            }}
          >
            <div className="sr-only">Mute/Unmute video</div>
            {muted ? VOLUME_OFF_ICON : VOLUME_ON_ICON}
          </a>
        </div>
        {/* Live modal progress bar: h-1.5 white/20 track, lime fill
            (live classes carried verbatim; geometry from inline style). */}
        <div
          className="absolute bottom-0 left-0 z-20 h-1.5 w-full bg-white bg-opacity-20"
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
            className="h-1.5 bg-primary-600 transition"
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
      {/* Round 27 — lime X drag cursor (see cursorRef/moveCursor above):
          96px lime circle with an X, centred on the mouse while it is
          over the video panel, xl only, pointer-events:none so clicks
          still reach the video and the controls. Mirrors the blog
          modal's #bv-cursor and CaseVideo's .case-video-cursor; live's
          is the site-wide .js-cursor-drag element. Shown on open when
          the pointer is already over the panel (hit-test in the
          [visible] effect) and on panel mouseenter/mousemove, hidden
          on mouseleave / close. NOTE: this div MUST stay a direct
          child of the modal root, OUTSIDE .vimeo-modal-stack — the
          stack carries a translate() in the andy/workation band, and a
          transformed ancestor makes position:fixed relative to it, so
          a cursor inside the stack lands ~170px right / ~165px down
          of the mouse (measured locally, round 27). */}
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
  );
}
