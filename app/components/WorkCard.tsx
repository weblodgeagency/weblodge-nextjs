// Work card exactly as the live /work/ page renders it:
//  - 4:3 media with the tag pills overlaid in a white notch at the top-right
//    corner (desktop shows up to 3 pills, the 3rd hidden below lg; mobile
//    shows the first 2 pills plus the verbatim overflow pill, e.g. "+ 1" —
//    and the live site really does render "+ -1" for one-tag projects)
//  - meta row: year • client
//  - tagline heading (H2, as on the live site)
//  - video cards carry the live showreel modal's round Play/Pause and
//    Mute/Unmute buttons (bottom-6, w-10 h-10, dark translucent circle,
//    sr-only "Play/Pause video" / "Mute/Unmute video") wired to the card
//    <video>; the buttons stop the card link from firing.
"use client";

import { useRef, useState } from "react";
import type { WorkProject } from "../data/site";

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

export default function WorkCard({ project }: { project: WorkProject }) {
  const tags = project.services;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  const togglePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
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

  const toggleMute = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <a href={`/work/${project.slug}/`} className="work-card">
      <div className="work-media">
        {project.media?.type === "video" ? (
          // Live card video markup: plain autoplay/muted/loop video with a
          // <source> child — no iframe, no controls. The poster is a frame
          // extracted from the video itself so the card shows content
          // immediately while the video buffers (the live video is the
          // same file; the live site shows its first frame the same way).
          <>
            <video
              ref={videoRef}
              className="work-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={project.media.poster}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            >
              <source src={project.media.src} type="video/mp4" />
            </video>
            <button
              type="button"
              style={{ ...ROUND_BTN, left: 16 }}
              onClick={togglePlay}
              onMouseDown={(e) => e.preventDefault()}
              aria-label="Play/Pause video"
            >
              <span className="sr-only">Play/Pause video</span>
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
            <button
              type="button"
              style={{ ...ROUND_BTN, right: 16 }}
              onClick={toggleMute}
              onMouseDown={(e) => e.preventDefault()}
              aria-label="Mute/Unmute video"
            >
              <span className="sr-only">Mute/Unmute video</span>
              {muted ? (
                <svg width="14" height="14" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true">
                  <path d="M48.4 14.8L29.4.1 0 38l19 14.7 572.5 444.5 19 14.7 29.4-37.9-19-14.7-95.1-73.8C557 351.3 576 305.9 576 256c0-62.8-30.2-118.6-76.8-153.6l-28.8 38.4c35 26.3 57.6 68.1 57.6 115.2 0 38.8-15.3 74-40.3 99.9l-38.2-29.7c18.8-17.5 30.5-42.5 30.5-70.2 0-31.4-15.1-59.3-38.4-76.8l-28.8 38.4c11.7 8.8 19.2 22.7 19.2 38.4s-7.5 29.6-19.2 38.4l5.9 7.9-66.7-51.8V32h-48l-108.8 96.7L48.4 14.8zM352 373.3L81.2 160H32v192h128l144 128h48V373.3z" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true">
                  <path d="M336 0v512L96 320H0V192h96L336 0zM448 256l96-96v192l-96-96zm64-128l32-32v320l-32-32V128z" />
                </svg>
              )}
            </button>
          </>
        ) : project.media?.type === "image" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="work-img" src={project.media.src} alt={project.client} loading="lazy" />
        ) : (
          <div className="work-mock">
            <div className="case-mock">
              <div className="mock-bar">
                <i />
                <i />
                <i />
              </div>
              <div className="mock-line" style={{ width: "70%" }} />
              <div className="mock-line short" />
              <div className="mock-line" style={{ width: "85%" }} />
              <div className="mock-line short" />
              <div className="mock-line accent" />
            </div>
          </div>
        )}
        {(tags.length > 0 || project.overflow || project.badge) && (
          <div className="work-tags">
            {tags.slice(0, 2).map((t) => (
              <span key={t} className="work-tag">
                {t}
              </span>
            ))}
            {tags[2] && (
              <span key={tags[2]} className="work-tag work-tag-desktop">
                {tags[2]}
              </span>
            )}
            {project.badge && (
              <span className="work-tag work-tag-badge">{project.badge}</span>
            )}
            {project.overflow && (
              <span className="work-tag-overflow">{project.overflow}</span>
            )}
          </div>
        )}
      </div>
      <div className="work-meta">
        <span>{project.year}</span>
        <span className="dot" />
        <span>{project.client}</span>
      </div>
      <h2>{project.tagline}</h2>
    </a>
  );
}
