// Work card exactly as the live /work/ page renders it:
//  - 4:3 media with the tag pills overlaid in a white notch at the top-right
//    corner (desktop shows up to 3 pills, the 3rd hidden below lg; mobile
//    shows the first 2 pills plus the verbatim overflow pill, e.g. "+ 1" —
//    and the live site really does render "+ -1" for one-tag projects)
//  - meta row: year • client
//  - tagline heading (H2, as on the live site)
//  - video cards are a plain autoplay/muted/loop <video> with a <source>
//    child — no iframe, no controls, and NO per-card Play/Pause or
//    Mute/Unmute buttons: the live site has none. The only Play/Pause and
//    Mute/Unmute buttons anywhere are the two global hero controls in
//    app/page.tsx.
//
// Round 11 (item 3): the live HOMEPAGE YMU card is the exception to the
// plain-card rule — it carries a "Play video" trigger (a full-area link
// over the media plus a "▶ Play video" pill) that opens a modal with
// Vimeo 822986690, whose Play/Pause + Mute controls live INSIDE the modal.
// That trigger is opt-in via the videoModalId prop and is only enabled
// for the YMU card on the homepage: every other usage of WorkCard (the
// /work index, case-page "more work" rows, sector pages) stays the plain
// link card, exactly as the live /work page renders it (live /work has
// exactly 1× "Play/Pause video" in its HTML — the site-wide showreel
// modal only). The modal stays mounted but hidden when closed (its iframe
// is always in the DOM, as on the live homepage, which carries four
// Vimeo modals in its HTML).
"use client";

import { useState } from "react";
import type { WorkProject } from "../data/site";
import VimeoModal from "./VimeoModal";

export default function WorkCard({
  project,
  videoModalId,
}: {
  project: WorkProject;
  // When set, the card media gets a "Play video" trigger opening a modal
  // with this Vimeo ID (homepage YMU card only — see header comment).
  videoModalId?: string;
}) {
  const tags = project.services;
  const [videoOpen, setVideoOpen] = useState(false);

  const media = (
    <div className="work-media">
      {project.media?.type === "video" ? (
        // Live card video markup: plain autoplay/muted/loop video with a
        // <source> child — no iframe, no controls. The poster is a frame
        // extracted from the video itself so the card shows content
        // immediately while the video buffers (the live video is the
        // same file; the live site shows its first frame the same way).
        <video
          className="work-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={project.media.poster}
        >
          <source src={project.media.src} type="video/mp4" />
        </video>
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
      {/* Live homepage YMU card: a full-area "Play video" link over the
          media plus a "▶ Play video" pill — both open the modal. No
          Play/Pause or Mute buttons on the card itself; those live
          inside the modal, as on the live site. */}
      {videoModalId && (
        <>
          <a
            href="#"
            className="work-card-play-link"
            onClick={(e) => {
              e.preventDefault();
              setVideoOpen(true);
            }}
            aria-label="Play video"
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 10,
              display: "block",
            }}
          >
            <span className="sr-only">Play video</span>
          </a>
          <button
            type="button"
            className="hero-showreel-btn"
            onClick={() => setVideoOpen(true)}
          >
            ▶ Play video
          </button>
        </>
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
  );

  const meta = (
    <>
      <div className="work-meta">
        <span>{project.year}</span>
        <span className="dot" />
        <span>{project.client}</span>
      </div>
      <h2>{project.tagline}</h2>
    </>
  );

  // With a video modal the card is no longer a single link (a link cannot
  // contain the Play-video trigger): the media carries the trigger and
  // the meta/tagline below stays the link to the case page.
  if (videoModalId) {
    return (
      <div className="work-card">
        {media}
        <a
          href={`/work/${project.slug}/`}
          style={{ display: "block", color: "inherit", textDecoration: "none" }}
        >
          {meta}
        </a>
        <VimeoModal
          videoId={videoModalId}
          title="Play video"
          onClose={() => setVideoOpen(false)}
          visible={videoOpen}
        />
      </div>
    );
  }

  return (
    <a href={`/work/${project.slug}/`} className="work-card">
      {media}
      {meta}
    </a>
  );
}
