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
"use client";

import type { WorkProject } from "../data/site";

export default function WorkCard({ project }: { project: WorkProject }) {
  const tags = project.services;

  return (
    <a href={`/work/${project.slug}/`} className="work-card">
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
