// Native-video player with the live site's videoFile controls: a Play/Pause
// button, the current time ("00:00"), and a sound toggle. Used for the
// contact hero portrait video and the About "Shameful Plug" showreel, where
// the live site has a real player (not a bare <video>). The homepage hero
// and work-card videos are plain autoplay videos on the live site, so they
// deliberately do NOT use this component.
//
// Live "Hear it from our team" players (videoFile, verified 2026-12-09
// from the live /about/ and /meet-the-team/ HTML): a real thumbnail <img>
// (ella-/tom-/kerry-/mike-thumbnail.jpg) layered OVER the video that fades
// out once the video has started; THREE "Toggle play/pause" toggles in the
// DOM at all times — a full-area overlay with the big lime play button (at
// rest), a full-area pause overlay (once started), and the round bottom-bar
// button next to the timer; all three toggles are <a href="#"> LINKS, as on
// the live site (round 11); NO sound toggle; a lime progress bar along the
// very bottom. That variant is opt-in via the qaPlayer prop, so the
// contact player keeps its verified two-control layout (Play/Pause +
// "00:00" + sound toggle) untouched.
"use client";

import { useRef, useState } from "react";

export default function VideoPlayer({
  src,
  poster,
  loop = false,
  autoPlay = true,
  className = "",
  portrait = false,
  qaPlayer = false,
}: {
  src: string;
  poster?: string;
  loop?: boolean;
  autoPlay?: boolean;
  className?: string;
  portrait?: boolean;
  qaPlayer?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(autoPlay);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState("00:00");
  // Live videoFile state: the thumbnail and the big lime play button only
  // show before the video has ever started; once started the pause overlay
  // and the bottom bar take over.
  const [started, setStarted] = useState(false);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
      setStarted(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const onTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !isFinite(v.currentTime)) return;
    const m = Math.floor(v.currentTime / 60);
    const s = Math.floor(v.currentTime % 60);
    setTime(`${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`);
    if (isFinite(v.duration) && v.duration > 0) {
      setProgress(v.currentTime / v.duration);
    }
  };

  // In QA mode both overlays stay in the DOM (visibility toggled like the
  // live x-bind opacity classes), so all three "Toggle play/pause" toggles
  // are always present; in default mode only the one matching the current
  // state renders, exactly as before.
  const playOverlayVisible = qaPlayer ? !started : !playing;
  const pauseOverlayVisible = qaPlayer ? started : playing;

  return (
    <div className={`video-player${portrait ? " video-player-portrait" : ""} ${className}`}>
      <video
        ref={videoRef}
        src={src}
        // Live Q&A players carry no poster attribute: the thumbnail is a
        // separate <img> layered over the video (below).
        poster={qaPlayer ? undefined : poster}
        autoPlay={autoPlay}
        muted
        loop={loop}
        playsInline
        preload={qaPlayer ? undefined : "auto"}
        controlsList={
          qaPlayer ? "nodownload nofullscreen noremoteplayback" : undefined
        }
        onTimeUpdate={onTimeUpdate}
        onPlay={() => {
          setPlaying(true);
          setStarted(true);
        }}
        onPause={() => setPlaying(false)}
      />
      {/* Live thumbnail overlay: the per-question portrait photo over the
          video, fading out once the video has started. */}
      {qaPlayer && poster && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 3,
            transition: "opacity 1s",
            opacity: started ? 0 : 1,
            pointerEvents: "none",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </div>
      )}
      {(qaPlayer || !playing) && (
        <a
          href="#"
          className="r8-video-play-overlay"
          onClick={(e) => {
            e.preventDefault();
            togglePlay();
          }}
          aria-label="Toggle play/pause"
          style={
            qaPlayer
              ? {
                  visibility: playOverlayVisible ? "visible" : "hidden",
                  opacity: playOverlayVisible ? 1 : 0,
                  pointerEvents: playOverlayVisible ? "auto" : "none",
                }
              : undefined
          }
        >
          <span className="sr-only">Toggle play/pause</span>
          <span className="r8-video-play-circle" aria-hidden="true">
            <svg width="12" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
              <path d="M384 256L0 32v448l384-224z" />
            </svg>
          </span>
        </a>
      )}
      {(qaPlayer || playing) && (
        <a
          href="#"
          className="r8-video-pause-overlay"
          onClick={(e) => {
            e.preventDefault();
            togglePlay();
          }}
          aria-label="Toggle play/pause"
          style={
            qaPlayer
              ? {
                  visibility: pauseOverlayVisible ? "visible" : "hidden",
                  opacity: pauseOverlayVisible ? 1 : 0,
                  pointerEvents: pauseOverlayVisible ? "auto" : "none",
                }
              : undefined
          }
        >
          <span className="sr-only">Toggle play/pause</span>
        </a>
      )}
      <div
        className="video-player-controls"
        style={
          qaPlayer
            ? {
                transition: "opacity 0.3s",
                opacity: started ? 1 : 0,
                pointerEvents: started ? "auto" : "none",
              }
            : undefined
        }
      >
        <a
          href="#"
          className="video-player-btn"
          onClick={(e) => {
            e.preventDefault();
            togglePlay();
          }}
          aria-label="Toggle play/pause"
        >
          <span className="sr-only">Toggle play/pause</span>
          {playing ? (
            <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
              <path d="M128 32h-64a32 32 0 0 0-32 32v384a32 32 0 0 0 32 32h64a32 32 0 0 0 32-32V64a32 32 0 0 0-32-32zm192 0h-64a32 32 0 0 0-32 32v384a32 32 0 0 0 32 32h64a32 32 0 0 0 32-32V64a32 32 0 0 0-32-32z" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
              <path d="M384 256L0 32v448l384-224z" />
            </svg>
          )}
        </a>
        <span className="video-player-time">{time}</span>
        {/* Live Q&A players have no sound toggle — only the default
            (contact / showreel) players do. */}
        {!qaPlayer && (
          <button
            type="button"
            className="video-player-btn"
            onClick={toggleSound}
            aria-label="Toggle sound"
          >
            {muted ? (
              <svg width="14" height="14" viewBox="0 0 576 512" fill="currentColor" aria-hidden="true">
                <path d="M336 0v192l160 160V32L336 0zM288 0L0 160v192l96 96V192l192-192H288zM480 192l96-96v320l-96-96V192zM384 288l96 96v-96l-96-96v96z" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 576 512" fill="currentColor" aria-hidden="true">
                <path d="M336 0v512L96 320H0V192h96L336 0zM448 256l96-96v192l-96-96zm64-128l32-32v320l-32-32V128z" />
              </svg>
            )}
            <span className="sr-only">Toggle sound</span>
          </button>
        )}
      </div>
      {/* Live Q&A progress bar: h-0.5 white/20 track, lime fill. */}
      {qaPlayer && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            zIndex: 20,
            height: 2,
            width: "100%",
            background: "rgba(255,255,255,0.2)",
            transition: "opacity 0.3s",
            opacity: started ? 1 : 0,
          }}
        >
          <div
            style={{
              height: 2,
              background: "var(--lime)",
              width: `${Math.round(progress * 100)}%`,
              transition: "width 0.3s linear",
            }}
          />
        </div>
      )}
    </div>
  );
}
