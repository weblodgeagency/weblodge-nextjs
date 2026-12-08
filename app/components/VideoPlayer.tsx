// Native-video player with the live site's videoFile controls: a Play/Pause
// button, the current time ("00:00"), and a sound toggle. Used for the
// contact hero portrait video and the About "Shameful Plug" showreel, where
// the live site has a real player (not a bare <video>). The homepage hero
// and work-card videos are plain autoplay videos on the live site, so they
// deliberately do NOT use this component.
//
// Live "Hear it from our team" players: the toggle is a link whose sr-only
// text is "Toggle play/pause", the timer starts at "00:00", and a big lime
// play button sits in the middle until the video is playing. This component
// mirrors that: the sr-only "Toggle play/pause" text is rendered in the
// button (and in the centre overlay when paused) so it is in the HTML.
"use client";

import { useRef, useState } from "react";

export default function VideoPlayer({
  src,
  poster,
  loop = false,
  autoPlay = true,
  className = "",
  portrait = false,
}: {
  src: string;
  poster?: string;
  loop?: boolean;
  autoPlay?: boolean;
  className?: string;
  portrait?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(autoPlay);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState("00:00");

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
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
  };

  return (
    <div className={`video-player${portrait ? " video-player-portrait" : ""} ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        muted
        loop={loop}
        playsInline
        preload="auto"
        onTimeUpdate={onTimeUpdate}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {!playing && (
        <button
          type="button"
          className="r8-video-play-overlay"
          onClick={togglePlay}
          aria-label="Toggle play/pause"
        >
          <span className="sr-only">Toggle play/pause</span>
          <span className="r8-video-play-circle" aria-hidden="true">
            <svg width="12" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
              <path d="M384 256L0 32v448l384-224z" />
            </svg>
          </span>
        </button>
      )}
      {playing && (
        <button
          type="button"
          className="r8-video-pause-overlay"
          onClick={togglePlay}
          aria-label="Toggle play/pause"
        >
          <span className="sr-only">Toggle play/pause</span>
        </button>
      )}
      <div className="video-player-controls">
        <button
          type="button"
          className="video-player-btn"
          onClick={togglePlay}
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
        </button>
        <span className="video-player-time">{time}</span>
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
      </div>
    </div>
  );
}
