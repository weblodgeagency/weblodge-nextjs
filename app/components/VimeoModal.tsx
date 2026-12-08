// Vimeo modal player, exactly as the live site's showreel/testimonial
// modals: the Vimeo iframe (autoplay=0, mute=1, controls=0 — the same URL
// params as live) plus the live site's own round Play/Pause and Mute
// buttons overlaid on the video, driven through the Vimeo postMessage API.
// The video autoplays when the modal opens, as on the live site.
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
  // the DOM, as on the live site) and the video is paused.
  visible?: boolean;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const post = (method: string, value?: number) => {
    const w = iframeRef.current?.contentWindow;
    if (!w) return;
    w.postMessage(JSON.stringify({ method, value }), "https://player.vimeo.com");
  };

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
      style={{ display: visible ? "flex" : "none" }}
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
      <div className="showreel-modal-inner" onClick={(e) => e.stopPropagation()}>
        <iframe
          ref={iframeRef}
          src={`https://player.vimeo.com/video/${videoId}?autoplay=0&loop=1&autopause=0&mute=1&controls=0`}
          style={{ width: "100%", height: "100%", border: 0 }}
          allow="autoplay; fullscreen"
          allowFullScreen
          title={title}
        />
        <button
          type="button"
          style={{ ...ROUND_BTN, left: 16 }}
          onClick={togglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
        >
          {playing ? (
            <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
              <path d="M128 32h-64a32 32 0 0 0-32 32v384a32 32 0 0 0 32 32h64a32 32 0 0 0 32-32V64a32 32 0 0 0-32-32zm192 0h-64a32 32 0 0 0-32 32v384a32 32 0 0 0 32 32h64a32 32 0 0 0 32-32V64a32 32 0 0 0-32-32z" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
              <path d="M384 256L0 32v448l384-224z" />
            </svg>
          )}
          <span className="sr-only">{playing ? "Pause video" : "Play video"}</span>
        </button>
        <button
          type="button"
          style={{ ...ROUND_BTN, right: 16 }}
          onClick={toggleMute}
          aria-label={muted ? "Unmute video" : "Mute video"}
        >
          {muted ? (
            <svg width="18" height="18" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true">
              <path d="M48.4 14.8L29.4.1 0 38l19 14.7 572.5 444.5 19 14.7 29.4-37.9-19-14.7-95.1-73.8C557 351.3 576 305.9 576 256c0-62.8-30.2-118.6-76.8-153.6l-28.8 38.4c35 26.3 57.6 68.1 57.6 115.2 0 38.8-15.3 74-40.3 99.9l-38.2-29.7c18.8-17.5 30.5-42.5 30.5-70.2 0-31.4-15.1-59.3-38.4-76.8l-28.8 38.4c11.7 8.8 19.2 22.7 19.2 38.4s-7.5 29.6-19.2 38.4l5.9 7.9-66.7-51.8V32h-48l-108.8 96.7L48.4 14.8zM352 373.3L81.2 160H32v192h128l144 128h48V373.3z" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true">
              <path d="M336 0v512L96 320H0V192h96L336 0zM448 256l96-96v192l-96-96zm64-128l32-32v320l-32-32V128z" />
            </svg>
          )}
          <span className="sr-only">{muted ? "Unmute video" : "Mute video"}</span>
        </button>
      </div>
    </div>
  );
}
