// Case-study video block, exactly as on the live case pages: an inline
// background Vimeo iframe (autoplay=1&background=1) with a "Play video"
// overlay covering it (big lime play button bottom-left, as live), plus a
// "Play video" button below that opens a modal with the same video
// (autoplay=0) and the live modal's round Play/Pause + Mute/Unmute buttons
// (bottom-6 left-4 / right-4, w-10 h-10, dark translucent circle, sr-only
// "Play/Pause video" / "Mute/Unmute video") and a lime progress bar at the
// very bottom, like the live modal player. Both players are driven through
// the Vimeo postMessage API (no extra library), and the modal starts the
// video when it opens, as on the live site. The inline background video
// carries the same two round buttons, wired to its own iframe.
"use client";

import { useEffect, useRef, useState } from "react";

const ROUND_BTN: React.CSSProperties = {
  position: "absolute",
  bottom: 24,
  zIndex: 20,
  width: 40,
  height: 40,
  background: "rgba(1,2,2,0.7)",
  color: "#fff",
  border: 0,
  borderRadius: 999,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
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
}: {
  vimeo: string;
  title: string;
}) {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [inlinePlaying, setInlinePlaying] = useState(true);
  const [inlineMuted, setInlineMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const inlineRef = useRef<HTMLIFrameElement>(null);

  const post = (method: string, value?: unknown) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ method, value }),
      "https://player.vimeo.com"
    );
  };

  const postInline = (method: string, value?: unknown) => {
    inlineRef.current?.contentWindow?.postMessage(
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

  // Keep the inline player's Play/Pause state in sync too.
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== "https://player.vimeo.com") return;
      let data: { event?: string };
      try {
        data = JSON.parse(e.data);
      } catch {
        return;
      }
      if (data.event === "ready") {
        postInline("addEventListener", "play");
        postInline("addEventListener", "pause");
      }
      if (data.event === "play") setInlinePlaying(true);
      if (data.event === "pause") setInlinePlaying(false);
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = () => {
    post("pause");
    setPlaying(false);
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

  const toggleInlinePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    postInline(inlinePlaying ? "pause" : "play");
    setInlinePlaying(!inlinePlaying);
  };

  const toggleInlineMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    postInline("setVolume", inlineMuted ? 1 : 0);
    setInlineMuted(!inlineMuted);
  };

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
      <div className="hero-panel-video" style={{ marginTop: 32 }}>
        <iframe
          ref={inlineRef}
          src={`https://player.vimeo.com/video/${vimeo}?autoplay=1&loop=1&autopause=0&mute=1&controls=0&background=1`}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
          allow="autoplay; fullscreen"
          title={`${title} video`}
        />
        {/* Live: the whole video is a "Play video" overlay that opens the
            modal, with the big lime play button bottom-left. */}
        <button
          type="button"
          className="case-video-overlay"
          onClick={() => setOpen(true)}
          aria-label="Play video"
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
        </button>
        <button
          type="button"
          style={{ ...ROUND_BTN, left: 16, bottom: 96 }}
          onClick={toggleInlinePlay}
          aria-label="Play/Pause video"
        >
          <span className="sr-only">Play/Pause video</span>
          {inlinePlaying ? PAUSE_ICON : PLAY_ICON}
        </button>
        <button
          type="button"
          style={{ ...ROUND_BTN, right: 16, bottom: 96 }}
          onClick={toggleInlineMute}
          aria-label="Mute/Unmute video"
        >
          <span className="sr-only">Mute/Unmute video</span>
          {inlineMuted ? VOLUME_OFF_ICON : VOLUME_ON_ICON}
        </button>
      </div>
      <div style={{ marginTop: 16 }}>
        <button type="button" className="btn btn-secondary" onClick={() => setOpen(true)}>
          Play video
        </button>
      </div>

      {/* Live case pages carry TWO iframes for the case video in the DOM at
          all times (inline background + modal) plus the site-wide showreel
          modal iframe: the modal stays mounted but hidden when closed (its
          iframe is always in the DOM, as on the live site), so the built
          HTML contains the case Vimeo ID in two iframe tags. */}
      <div
        className="showreel-modal"
        onClick={close}
        role="dialog"
        aria-modal="true"
        aria-label={`${title} video`}
        style={{ display: open ? "flex" : "none" }}
      >
          <button
            type="button"
            className="showreel-modal-close"
            style={{ position: "fixed", top: 16, right: 16, zIndex: 1002, background: "rgba(0,0,0,0.6)", borderRadius: 999, padding: "10px 18px", cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
          >
            Close ✕
          </button>
          <div className="showreel-modal-inner" onClick={(e) => e.stopPropagation()}>
            <iframe
              ref={iframeRef}
              src={`https://player.vimeo.com/video/${vimeo}?autoplay=0&loop=1&autopause=0&mute=1&controls=0`}
              style={{ width: "100%", height: "100%", border: 0 }}
              allow="autoplay; fullscreen"
              title={`${title} video`}
            />
            <button
              type="button"
              style={{ ...ROUND_BTN, left: 16 }}
              onClick={togglePlay}
              aria-label="Play/Pause video"
            >
              <span className="sr-only">Play/Pause video</span>
              {playing ? PAUSE_ICON : PLAY_ICON}
            </button>
            <button
              type="button"
              style={{ ...ROUND_BTN, right: 16 }}
              onClick={toggleMute}
              aria-label="Mute/Unmute video"
            >
              <span className="sr-only">Mute/Unmute video</span>
              {muted ? VOLUME_OFF_ICON : VOLUME_ON_ICON}
            </button>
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
    </>
  );
}

// Sticky "Visit Website" button at the bottom centre of the viewport, as
// on the live case pages: visible while scrolling, hidden when the user
// reaches the last 1000px of the page (near the footer).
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
      <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
        {label} ↗
      </a>
    </div>
  );
}
