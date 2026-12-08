// Native-video player with the live site's videoFile controls, verified
// 2026-12-09 from the fresh live /contact/ HTML (video 421146): the video
// autoplays MUTED; while muted the only visible control is the big lime
// play circle at the bottom-right (click toggles SOUND); the bottom bar
// (round Play/Pause button + white "00:00" timer + lime progress bar) is
// opacity-0 while muted and appears only once unmuted. At rest the player
// therefore shows a GREEN PLAY OVERLAY, never "|| 00:00" controls
// (check 12). Used for the contact hero portrait video and the About
// "Shameful Plug" showreel, where the live site has a real player (not a
// bare <video>). The homepage hero and work-card videos are plain
// autoplay videos on the live site, so they deliberately do NOT use this
// component.
//
// Live "Hear it from our team" players (videoFile, verified 2026-12-09
// from the fresh live /about/ and /meet-the-team/ HTML): a real thumbnail
// <img> (ella-/tom-/kerry-/mike-thumbnail.jpg, alt "Ella thumbnail" etc.)
// layered OVER the video that fades out once the video has started; THREE
// "Toggle play/pause" toggles in the DOM at all times — a full-area overlay
// with the big lime play button (at rest), a full-area pause overlay (once
// started), and the round bottom-bar button next to the timer; all three
// toggles are <a href="#"> LINKS, as on the live site (round 11); NO sound
// toggle; a lime progress bar along the very bottom. That variant is opt-in
// via the qaPlayer prop, so the contact player keeps its live videoFile
// layout (green play overlay while muted, bottom bar only once unmuted)
// untouched by the QA variant.
//
// Round 12 (2026-12-09, screenshot-verified in a local render with the
// thumbnails intercepted): the live overlays hide with opacity-0 +
// pointer-events-none — NEVER visibility:hidden, which drops the toggle
// from innerText/the accessibility tree (that was the check-11 "only 2
// toggles per player / 8 total" finding: the DOM had 12, but the pause
// overlay was visibility:hidden at rest). The thumbnail alt is the live
// "<Name> thumbnail" (derived from the poster URL, override via
// posterAlt); the QA container is the live 9/16 aspect (not the shared
// 9/14 portrait class); the QA bottom bar is the live bare 40px grey
// round button + white timer (no dark pill) at bottom-6 left-3, and the
// progress track sits in the live px-5 pb-4 wrapper.
"use client";

import { useRef, useState } from "react";

export default function VideoPlayer({
  src,
  poster,
  posterAlt,
  loop = false,
  autoPlay = true,
  className = "",
  portrait = false,
  qaPlayer = false,
}: {
  src: string;
  poster?: string;
  posterAlt?: string;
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

  // In QA mode both overlays stay in the DOM (opacity toggled exactly
  // like the live x-bind opacity classes — never visibility:hidden, which
  // would drop the toggle from innerText/the accessibility tree), so all
  // three "Toggle play/pause" toggles are always present and visible to
  // a text/accessibility count; in default mode only the one matching the
  // current state renders, exactly as before.
  const playOverlayVisible = qaPlayer ? !started : !playing;
  const pauseOverlayVisible = qaPlayer ? started : playing;

  // Live thumbnail alt ("Ella thumbnail", "Tom thumbnail", ...): derived
  // from the poster filename when no explicit posterAlt is passed, so the
  // About page (which passes only poster) matches the live site too.
  const derivedPosterAlt = (() => {
    if (!poster) return "";
    const m = poster.match(/\/([A-Za-z]+)-thumbnail\.[a-z]+/i);
    if (!m) return "";
    return `${m[1].charAt(0).toUpperCase()}${m[1].slice(1).toLowerCase()} thumbnail`;
  })();
  const thumbAlt = posterAlt ?? derivedPosterAlt;

  return (
    <div
      className={`video-player${portrait ? " video-player-portrait" : ""} ${className}`}
      // Live QA players are 9/16 (aspect-ratio-9/16); the shared portrait
      // class is 9/14, so the QA ratio is set inline and only in qaPlayer
      // mode — the contact/showreel players keep their verified ratio.
      style={qaPlayer ? { aspectRatio: "9 / 16" } : undefined}
    >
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
          video, fading out once the video has started. No aria-hidden —
          the live thumbnail is a real image with alt "<Name> thumbnail". */}
      {qaPlayer && poster && (
        <div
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
            alt={thumbAlt}
            loading="lazy"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </div>
      )}
      {/* Live videoFile player (contact hero portrait video, verified
          2026-12-09 from the fresh live /contact/ HTML, video 421146):
          the video autoplays MUTED; while muted the ONLY control visible
          is a full-area overlay with the big LIME play circle at the
          BOTTOM-RIGHT (p-3/lg:p-5, w-14 h-14 | md:w-16 md:h-16) — clicking
          it toggles SOUND, not play. The bottom bar (round Play/Pause
          button + white timer + lime progress bar) is opacity-0 while
          muted and appears only once unmuted. So the default player must
          NEVER show the "|| 00:00" bar at rest (check 12): at rest it
          shows the green play overlay. QA mode keeps its own overlay
          logic untouched. */}
      {qaPlayer ? (
        <>
          {(qaPlayer || !playing) && (
            <a
              href="#"
              className="r8-video-play-overlay"
              onClick={(e) => {
                e.preventDefault();
                togglePlay();
              }}
              style={{
                opacity: playOverlayVisible ? 1 : 0,
                pointerEvents: playOverlayVisible ? "auto" : "none",
              }}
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
              style={{
                opacity: pauseOverlayVisible ? 1 : 0,
                pointerEvents: pauseOverlayVisible ? "auto" : "none",
              }}
            >
              <span className="sr-only">Toggle play/pause</span>
            </a>
          )}
        </>
      ) : (
        <>
          {/* Live videoFile (contact 421146, contact.html): BOTH full-area
              overlays are in the DOM at all times — the lime-play overlay
              (sr-only "Toggle play/pause", play circle bottom-right) while
              muted, and the bare overlay (sr-only "Toggle sound") once
              unmuted — toggled by opacity + pointer-events, NEVER by a
              conditional render, so "Toggle sound" is present in the built
              HTML exactly as on live (live contact: 1x "Toggle sound",
              2x "Toggle play/pause"). The old conditional render dropped
              the "Toggle sound" link from the DOM entirely at rest. */}
          <a
            href="#"
            className="r8-video-play-overlay"
            onClick={(e) => {
              e.preventDefault();
              toggleSound();
            }}
            style={{
              alignItems: "flex-end",
              justifyContent: "flex-end",
              padding: 12,
              opacity: muted ? 1 : 0,
              pointerEvents: muted ? "auto" : "none",
            }}
          >
            <span className="sr-only">Toggle play/pause</span>
            <span className="r8-video-play-circle" aria-hidden="true">
              <svg width="12" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                <path d="M384 256L0 32v448l384-224z" />
              </svg>
            </span>
          </a>
          <a
            href="#"
            className="r8-video-pause-overlay"
            onClick={(e) => {
              e.preventDefault();
              toggleSound();
            }}
            style={{
              opacity: muted ? 0 : 1,
              pointerEvents: muted ? "none" : "auto",
            }}
          >
            <span className="sr-only">Toggle sound</span>
          </a>
        </>
      )}
      <div
        className="video-player-controls"
        style={
          qaPlayer
            ? {
                transition: "opacity 0.3s",
                opacity: started ? 1 : 0,
                pointerEvents: started ? "auto" : "none",
                // Live bottom bar: no dark pill — the bare 40px grey round
                // button + white timer, bottom-6 left-3.
                background: "transparent",
                padding: 0,
                borderRadius: 0,
                left: 12,
                bottom: 24,
                gap: 12,
              }
            : {
                // Live videoFile bottom bar is opacity-0 while muted and
                // appears only once the video is unmuted.
                transition: "opacity 0.3s",
                opacity: muted ? 0 : 1,
                pointerEvents: muted ? "none" : "auto",
                // Live: bare 40px grey round button + white timer,
                // bottom-6 left-3, no dark pill.
                background: "transparent",
                padding: 0,
                borderRadius: 0,
                left: 12,
                bottom: 24,
                gap: 12,
              }
        }
      >
        <a
          href="#"
          className="video-player-btn"
          onClick={(e) => {
            e.preventDefault();
            togglePlay();
          }}
          style={
            qaPlayer
              ? { width: 40, height: 40, background: "rgba(75, 85, 99, 0.7)" }
              : // Live videoFile bottom bar: bare 40px grey round button
                { width: 40, height: 40, background: "rgba(75, 85, 99, 0.7)" }
          }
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
        <span
          className="video-player-time"
          style={qaPlayer ? { fontSize: 14, fontWeight: 400 } : undefined}
        >
          {time}
        </span>
        {/* Live videoFile bottom bar is only the round Play/Pause button
            + the white timer — there is no separate sound toggle in it;
            sound is toggled by the full-area overlay (above). The Q&A
            players have no sound toggle either. */}
      </div>
      {/* Live Q&A progress bar: h-0.5 white/20 track, lime fill, in the
          live px-5 pb-4 wrapper (track sits 16px up, 20px in from the
          sides — not flush to the bottom edge). */}
      {qaPlayer && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            zIndex: 20,
            width: "100%",
            padding: "0 20px 16px",
            transition: "opacity 0.3s",
            opacity: started ? 1 : 0,
          }}
        >
          <div
            style={{
              height: 2,
              width: "100%",
              background: "rgba(255,255,255,0.2)",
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
        </div>
      )}
      {/* Live videoFile progress bar (contact hero video): the same h-0.5
          white/20 track + lime fill in a px-5 pb-4 wrapper, opacity-0
          while muted, opacity-100 once unmuted. */}
      {!qaPlayer && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            zIndex: 20,
            width: "100%",
            padding: "0 20px 16px",
            transition: "opacity 0.3s",
            opacity: muted ? 0 : 1,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              height: 2,
              width: "100%",
              background: "rgba(255,255,255,0.2)",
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
        </div>
      )}
    </div>
  );
}
