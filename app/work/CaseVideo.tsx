// Case-study video block, exactly as on the live case pages: an inline
// background Vimeo iframe (autoplay=1&background=1) with a "Play video"
// overlay covering it, plus a "Play video" button below that opens a modal
// with the same video (autoplay=0) and Play/Pause + Mute/Unmute controls
// and a progress bar, like the live modal player. The modal controls drive
// the Vimeo iframe through the player postMessage API (no extra library).
"use client";

import { useEffect, useRef, useState } from "react";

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
  const [progress, setProgress] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const post = (method: string, value?: unknown) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ method, value }),
      "https://player.vimeo.com"
    );
  };

  // Subscribe to player events once the modal iframe is ready, and keep
  // the Play/Pause + progress state in sync with the player.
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
    return () => window.removeEventListener("message", onMsg);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open ]);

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
          src={`https://player.vimeo.com/video/${vimeo}?autoplay=1&loop=1&autopause=0&mute=1&controls=0&background=1`}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
          allow="autoplay; fullscreen"
          title={`${title} video`}
        />
        {/* Live: the whole video is a "Play video" overlay that opens the modal. */}
        <button
          type="button"
          className="case-video-overlay"
          onClick={() => setOpen(true)}
          aria-label="Play video"
        >
          <span className="case-video-sr-only">Play video</span>
        </button>
      </div>
      <div style={{ marginTop: 16 }}>
        <button type="button" className="btn btn-secondary" onClick={() => setOpen(true)}>
          Play video
        </button>
      </div>

      {open && (
        <div
          className="showreel-modal"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} video`}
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
            <div className="case-video-controls">
              <button type="button" className="btn btn-dark" onClick={togglePlay} aria-label="Play/Pause video">
                {playing ? "❚❚ Pause" : "▶ Play"}
              </button>
              <button type="button" className="btn btn-dark" onClick={toggleMute} aria-label="Mute/Unmute video">
                {muted ? "Unmute" : "Mute"}
              </button>
              <div className="case-video-progress" aria-hidden="true">
                <div className="case-video-progress-fill" style={{ width: `${Math.round(progress * 100)}%` }} />
              </div>
            </div>
          </div>
        </div>
      )}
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
