// Case-study MP4 video block, exactly as on the live case pages
// (R24-C, item 7 — verified from the fresh live HTML of
// /work/inside-out-contracts/ (modal 468366, "Real-Clients-Real-
// Testimonials_-Inside-Out-Contracts-1.mp4") and /work/studio-25/
// (modal 468178, "posters-16x9.mp4") 2026-12-09): these two pages carry
// a SECOND video besides their Vimeo main video, and it is an MP4 file,
// not a Vimeo embed. Inline it is an autoplay/muted/loop <video> with a
// "Play video" overlay LINK (big lime play button bottom-left) plus a
// "Play video" pill LINK below — both open the SAME video in a modal
// whose player is a <video src> (loop, playsinline) with the round
// Play/Pause + Mute/Unmute links, a lime progress bar, and the
// xl:hidden close LINK (sr-only "Close modal") — no Close button, no
// titled iframes. Mirrors CaseVideo's structure/state, but drives a
// <video> element instead of the Vimeo player API.
"use client";

import { useEffect, useRef, useState } from "react";

const ROUND_BTN: React.CSSProperties = {
  position: "absolute",
  bottom: 24,
  zIndex: 20,
  width: 40,
  height: 40,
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

export default function CaseMp4Video({ mp4 }: { mp4: string }) {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // R26 item 6 — live's work-dialog "lime X" is the custom drag cursor
  // (gary.html modal 409204: full-area .js-cursor-trigger-drag layer with
  // data-icon="xmark", and the site-wide .js-cursor-drag 96px lime circle
  // centred on the mouse, xl only). The replica had neither, so the open
  // dialog showed no lime X at all (check 25). The cursor div at the end
  // of the modal mirrors the blog modal's #bv-cursor pattern; its position
  // is set from the mouse by moveCursor (ref, no re-render).
  const cursorRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [cursorOn, setCursorOn] = useState(false);
  // R27 — same fix as CaseVideo: the R26 cursor only appeared on
  // mousemove over the panel, and opening the dialog fires no
  // mousemove, so check 26 saw 0 lime pixels with the mouse left on
  // the "Play video" pill. Track the mouse globally (ref only) and,
  // on open, hit-test the last known pointer position against the
  // panel — inside => show the lime X there at once.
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

  const close = () => {
    videoRef.current?.pause();
    setPlaying(false);
    setCursorOn(false);
    setOpen(false);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (playing) v.pause();
    else void v.play();
    setPlaying(!playing);
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !muted;
    setMuted(!muted);
  };

  // The live modal starts the video when it opens.
  useEffect(() => {
    if (!open) return;
    const v = videoRef.current;
    if (!v) return;
    v.muted = muted;
    const t = window.setTimeout(() => {
      void v.play();
      setPlaying(true);
    }, 400);
    const onTime = () => {
      if (v.duration) setProgress(v.currentTime / v.duration);
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    return () => {
      window.clearTimeout(t);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {/* Round 47 (item 5, fresh live /work/inside-out-contracts/
          HTML 2026-12-10): live lists the mp4 modal (video + Play/Pause +
          Mute) BEFORE the inline video block (modal PP 109202, overlay
          "Play video" 111711) - the replica rendered panel, pill, modal.
          Moved here, before the panel; same JSX, only DOM order changed. */}
      {/* Modal stays mounted but hidden when closed (its <video> is always
          in the DOM, as on live). Hidden with opacity-0 + pointer-events-
          none — exactly as live — NOT display:none, so the "Play/Pause
          video" / "Mute/Unmute video" text stays in the browser's
          innerText dump when the modal is closed. */}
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
              layer is the backdrop now, exactly as on live. z-10, so the
              panel below needs z-20. */}
          <div
            className="absolute top-0 left-0 w-full h-full z-10 modal-background"
            onClick={close}
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 10 }}
          />
          {/* R28 (Worker B) — live's stack wrapper (gary.html modal
              409204), as in CaseVideo: the panel is w-15/16 of a
              w-15/16 stack (max-w-6xl | 3xl:max-w-7xl | 4xl:max-w-9xl)
              = 1200x675 centred at x360 at 1920. Mirrors live's
              structure so the panel width derives from live's own
              sizing context instead of directly off vw. */}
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
            <video
              ref={videoRef}
              src={mp4}
              playsInline
              loop
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            {/* Live full-area close layer (gary.html modal 409204): absolute
                top-0 left-0 w-full h-full z-20, js-cursor-trigger-drag,
                data-icon="xmark", click closes. It sits above the video
                and below the control links (same z-20, later in the DOM),
                so the Play/Pause + Mute links stay clickable. */}
            <div
              className="absolute top-0 left-0 w-full h-full z-20 js-cursor-trigger-drag"
              data-icon="xmark"
              onClick={close}
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 20 }}
            />
            {/* Live close link: <a href="#">, absolute top-4 right-4 IN the
                panel, 40px dark-grey circle, sr-only "Close modal", xmark
                SVG, xl:hidden (hidden at >=1280px, as on live — via the
                <style> rule, same as VimeoModal's showreel modal). NOT a
                "Close ✕" button. */}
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
      <div className="hero-panel-video" style={{ marginTop: 32 }}>
        {/* Round 47 (item 5): live lists the overlay "Play video" link
            BEFORE the inline <video> (inside-out: overlay 169426,
            inline video 170212) - swapped to match. The overlay keeps
            z-index 20 (.case-video-overlay), so paint/click order is
            unchanged. */}
        <a
          href="#"
          className="case-video-overlay"
          onClick={(e) => {
            e.preventDefault();
            setOpen(true);
          }}
        >
          <span className="case-video-sr-only">Play video</span>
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
        <video
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          playsInline
          autoPlay
          loop
          muted
        >
          <source src={mp4} type="video/mp4" />
        </video>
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
