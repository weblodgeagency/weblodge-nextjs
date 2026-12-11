// Work card exactly as the live /work/ page renders it:
//  - 4:3 media with the tag pills overlaid in a white notch at the top-right
//    corner (desktop shows up to 3 pills, the 3rd hidden below lg; mobile
//    shows the first 2 pills plus the verbatim overflow pill, e.g. "+ 1" —
//    and the live site really does render "+ -1" for one-tag projects)
//  - meta row: year • client
//  - tagline heading (H2, as on the live site)
//  - video cards are a plain autoplay/muted/loop <video> with a <source>
//    child — no iframe, no controls, NO poster, and NO per-card Play/Pause
//    or Mute/Unmute buttons: the live site has none anywhere on a work
//    card. Verified against fresh live HTML 2026-12-09: the homepage YMU
//    card is `<video class="w-full h-full object-cover absolute top-0
//    left-0" autoplay loop muted playsinline loading="lazy"><source
//    src=".../ymu-thumbnail.mp4" type="video/mp4"></video>` inside the
//    plain link to the case page — no poster attribute, no "Play video"
//    pill, no modal trigger, and no Play/Pause or Mute/Unmute links after
//    the card (the h2 is followed directly by the next grid item). The
//    homepage's four "Play/Pause video" / "Mute/Unmute video" sets all
//    live INSIDE the four Vimeo modals (showreel 423709, hero pill
//    430895, Stoneletters 430950, Andy 426302) — none belongs to the YMU
//    card. Round 11's opt-in videoModalId pill/modal on the YMU card was
//    therefore wrong and is removed: every WorkCard is the plain link
//    card again, exactly as the live /work page renders it (live /work
//    has exactly 1× "Play/Pause video" in its HTML — the site-wide
//    showreel modal only).
"use client";

import type { WorkProject } from "../data/site";

export default function WorkCard({ project }: { project: WorkProject }) {
  const tags = project.services;

  // Round 35 (check 34 item 2): live's card link renders the tag
  // notch BEFORE the media in DOM order (fresh live /work/ HTML
  // 2026-12-09: notch div, then <picture>/<video>, then the meta row,
  // then the h2 — on /work/, More good stuff AND the homepage). The
  // replica had media-then-tags, so its AX link name put the image alt
  // before the category words while live's puts the tags first; the
  // adjacent <span> pills also joined ("BrandingWebsiteSEO+ 1"). The
  // notch is position:absolute within .work-media-wrap (R55: moved out
  // of .work-media so the media's rounded overflow clip never cuts its
  // square top-right corner — that clip produced a stray gray arc on
  // hover), so moving it first among its siblings changes no layout;
  // each pill is now its own
  // <div> exactly as on live, so Chrome spaces them in the name.
  const media = (
    <div className="work-media-wrap">
      {(tags.length > 0 || project.overflow || project.badge) && (
        <div className="work-tags">
          {tags.slice(0, 2).map((t) => (
            <div key={t} className="work-tag">
              {t}
            </div>
          ))}
          {tags[2] && (
            <div key={tags[2]} className="work-tag work-tag-desktop">
              {tags[2]}
            </div>
          )}
          {project.badge && (
            <div className="work-tag work-tag-badge">{project.badge}</div>
          )}
          {project.overflow && (
            <div className="work-tag-overflow">{project.overflow}</div>
          )}
        </div>
      )}
      <div className="work-media">
      {project.media?.type === "video" ? (
        // Live card video markup: plain autoplay/muted/loop video with a
        // <source> child — no iframe, no controls, no poster. The live
        // video shows its first frame the same way without one.
        <video
          className="work-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src={project.media.src} type="video/mp4" />
        </video>
      ) : project.media?.type === "image" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="work-img" src={project.media.src} alt={project.media.alt ?? project.client} loading="lazy" />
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
      </div>
    </div>
  );

  const meta = (
    <>
      {/* Round 30 (check 29): live's meta row separates year and client
          with whitespace (textContent "\n2025\nRise At Seven") — the
          replica's JSX stripped inter-element whitespace, giving
          "2025Rise At Seven". The {" "} nodes restore the separation
          (whitespace-only flex items are not rendered, so the 12px gap
          and dot visuals are unchanged); the case-study pages already
          separate this way. */}
      <div className="work-meta">
        <span>{project.year}</span>
        {" "}
        <span className="dot" />
        {" "}
        <span>{project.client}</span>
      </div>
      <h2>{project.tagline}</h2>
    </>
  );

  return (
    <a href={`/work/${project.slug}/`} className="work-card">
      {media}
      {meta}
    </a>
  );
}
