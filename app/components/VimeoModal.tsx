// Vimeo modal player, exactly as the live site's showreel/testimonial
// modals: the Vimeo iframe (autoplay=0, mute=1, controls=0 — the same URL
// params as live) plus the live site's own round Play/Pause and Mute
// controls overlaid on the video, driven through the Vimeo postMessage API.
// The video autoplays when the modal opens, as on the live site.
//
// Live pattern (verified from ~/workspace/r14/home.html, modal 423709):
// - The controls are <a href=""> LINKS, not buttons:
//   `absolute bottom-6 left-4 z-20 w-10 h-10 bg-gray-600 bg-opacity-70
//   text-white rounded-full flex items-center justify-center`, with a
//   sr-only "Play/Pause video" / "Mute/Unmute video" div plus the
//   play/pause/volume SVGs, inside the wrapper
//   `transition-opacity relative z-20 xl:opacity-0 xl:group-hover:opacity-100`
//   (controls hidden at xl until the video is hovered).
// - The hidden modal is `opacity-0 pointer-events-none` (NOT display:none),
//   so its control text stays in the browser's innerText dump when closed.
// This project has no Tailwind, so the live class strings are carried
// verbatim for markup fidelity and the geometry is set with inline styles
// (the established pattern in this file — CaseVideo does the same with
// rgba(75, 85, 99, 0.7), i.e. Tailwind gray-600 at 70% opacity).
"use client";

import { useEffect, useRef, useState } from "react";

// Live modal control link: 40px round circle, Tailwind gray-600 (#4b5563)
// at 70% opacity, bottom-6 (24px) from the video's bottom edge.
const CONTROL_LINK_STYLE: React.CSSProperties = {
  position: "absolute",
  bottom: 24,
  zIndex: 20,
  width: 40,
  height: 40,
  background: "rgba(75, 85, 99, 0.7)",
  color: "#fff",
  borderRadius: 999,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  textDecoration: "none",
  pointerEvents: "auto",
};

// Live SVG icons (from home.html modal 423709): play 12x16 viewBox
// 0 0 384 512, pause 10x16 viewBox 0 0 320 512, volume on/off viewBox
// 0 0 640 512.
const PLAY_ICON = (
  <svg width="12" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
    <path d="M384 256L0 32v448l384-224z" />
  </svg>
);
const PAUSE_ICON = (
  <svg width="10" height="16" viewBox="0 0 320 512" fill="currentColor" aria-hidden="true">
    <path d="M128 64H0v384h128V64zm192 0H192v384h128V64z" />
  </svg>
);
const VOLUME_ON_ICON = (
  <svg width="18" height="18" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true">
    <path d="M592 256c0 78.5-37.7 148.2-96 192l28.8 38.4C594.7 433.9 640 350.3 640 256.1v-.2c0-94.2-45.3-177.8-115.2-230.3L496 64c58.3 43.8 96 113.5 96 192zM438.4 371.2l28.8 38.4c46.6-35 76.8-90.8 76.8-153.6s-30.2-118.6-76.8-153.6l-28.8 38.4c35 26.3 57.6 68.1 57.6 115.2s-22.6 88.9-57.6 115.2zM400 256c0 15.7-7.5 29.6-19.2 38.4l28.8 38.4c23.3-17.5 38.4-45.4 38.4-76.8s-15.1-59.3-38.4-76.8l-28.8 38.4c11.7 8.8 19.2 22.7 19.2 38.4zM0 160v192h128l144 128h48V32h-48L128 160H0z" />
  </svg>
);
const VOLUME_OFF_ICON = (
  <svg width="18" height="18" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true">
    <path d="M48.4 14.8L29.4.1 0 38l19 14.7 572.5 444.5 19 14.7 29.4-37.9-19-14.7-95.1-73.8C557 351.3 576 305.9 576 256c0-62.8-30.2-118.6-76.8-153.6l-28.8 38.4c35 26.3 57.6 68.1 57.6 115.2 0 38.8-15.3 74-40.3 99.9l-38.2-29.7c18.8-17.5 30.5-42.5 30.5-70.2 0-31.4-15.1-59.3-38.4-76.8l-28.8 38.4c11.7 8.8 19.2 22.7 19.2 38.4s-7.5 29.6-19.2 38.4l5.9 7.9-66.7-51.8V32h-48l-108.8 96.7L48.4 14.8zM352 373.3L81.2 160H32v192h128l144 128h48V373.3z" />
  </svg>
);

export default function VimeoModal({
  videoId,
  title,
  onClose,
  visible = true,
}: {
  videoId: string;
  title: string;
  onClose: () => void;
  // When false the modal stays mounted but hidden (its iframe is always in
  // the DOM, as on the live site) and the video is paused. Hidden with
  // opacity-0 + pointer-events-none — exactly as live — NOT display:none,
  // so the "Play/Pause video" / "Mute/Unmute video" text stays in the
  // browser's innerText dump when the modal is closed.
  visible?: boolean;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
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

  return (
    <div
      className="showreel-modal"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      style={{
        display: "flex",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transition: "opacity 0.3s ease",
      }}
    >
      <button
        type="button"
        className="showreel-modal-close"
        style={{ position: "fixed", top: 16, right: 16, zIndex: 1002, background: "rgba(0,0,0,0.6)", borderRadius: 999, padding: "10px 18px", cursor: "pointer" }}
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
      >
        Close ✕
      </button>
      <div
        className="showreel-modal-inner group"
        onClick={(e) => e.stopPropagation()}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <iframe
          ref={iframeRef}
          src={`https://player.vimeo.com/video/${videoId}?autoplay=0&loop=1&autopause=0&mute=1&controls=0`}
          style={{ width: "100%", height: "100%", border: 0 }}
          allow="autoplay; fullscreen"
          allowFullScreen
          title={title}
        />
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
            style={{ ...CONTROL_LINK_STYLE, left: 16 }}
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
            style={{ ...CONTROL_LINK_STYLE, right: 16 }}
            onClick={(e) => {
              e.preventDefault();
              toggleMute();
            }}
          >
            <div className="sr-only">Mute/Unmute video</div>
            {muted ? VOLUME_OFF_ICON : VOLUME_ON_ICON}
          </a>
        </div>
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
  );
}
