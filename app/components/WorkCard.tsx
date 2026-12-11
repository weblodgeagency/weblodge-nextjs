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

// R57 I: live home card images are <picture> with a webp source
// srcset (400/800/1200w, sizes 100vw) over the img's own auto-format
// srcset — the browser picks the 1200w file at desktop widths and
// naturalWidth reads viewport-sized (density scaling), same focal
// crop. The replica's bare w=800 src read 800x600 at every width and
// looked softer on large/retina. Signed URLs verbatim from live
// (2026-12-11 probe). Other projects keep their w=800 file as a
// single 800w candidate with sizes 100vw, matching live's
// natural-size behaviour without changing the crop.
const CARD_SRCSETS: Record<string, { src: string; webp: string; srcset: string }> = {
  "sketch-studios": {
    src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=616287fc56a50b14248e688eb5430935",
    webp: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=616287fc56a50b14248e688eb5430935 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=8aada66e324d89bda82f3f617af21d0e 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=1200&h=900&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=438e1e3662fb9fbb53df517ff93b4a4a 1200w",
    srcset: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=400&h=300&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=2386de92f2dfb07ed312081fb21a328f 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=800&h=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=0668421925c4117a6ce4112b6e3f5ee3 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=1200&h=900&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=cf032428cb0d3b4b3254c2e99d3dc63c 1200w",
  },
  "nth-degree": {
    src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Nth-Degree/Camera_6_Sun_loungers_Dining_set_Final_300dpi.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.2303&fp-y=0.6967&dm=1754560483&s=56e523baec3e79733347aae4d3e04747",
    webp: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Nth-Degree/Camera_6_Sun_loungers_Dining_set_Final_300dpi.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.2303&fp-y=0.6967&dm=1754560483&s=56e523baec3e79733347aae4d3e04747 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Nth-Degree/Camera_6_Sun_loungers_Dining_set_Final_300dpi.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.2303&fp-y=0.6967&dm=1754560483&s=4a82e30e2ceb6bca6116379e9d72df5d 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Nth-Degree/Camera_6_Sun_loungers_Dining_set_Final_300dpi.jpg?w=1200&h=900&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.2303&fp-y=0.6967&dm=1754560483&s=7a042a7f984806a6f179ccc410ac584c 1200w",
    srcset: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Nth-Degree/Camera_6_Sun_loungers_Dining_set_Final_300dpi.jpg?w=400&h=300&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.2303&fp-y=0.6967&dm=1754560483&s=a9d2faf4f41d1adba8e76ba1918aa954 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Nth-Degree/Camera_6_Sun_loungers_Dining_set_Final_300dpi.jpg?w=800&h=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.2303&fp-y=0.6967&dm=1754560483&s=2595351c57530bcde91d0000b5d6ce39 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/workImages/Nth-Degree/Camera_6_Sun_loungers_Dining_set_Final_300dpi.jpg?w=1200&h=900&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.2303&fp-y=0.6967&dm=1754560483&s=4c106d390390ea01e2d08be927fe611c 1200w",
  },
};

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
  // R56 Worker K: live's card link carries `group js-cursor-trigger-drag`
  // (fresh live home HTML) — the trigger class is what grows live's
  // global 96px lime cursor circle over the card. The replica's plain
  // `work-card` anchor had neither, so no lime arrow ever appeared.
  const media = (
    <div className="work-media-wrap">
      {(tags.length > 0 || project.overflow || project.badge) && (
        <div className="work-tags">
          {/* R56 Worker K: live's two white quarter-circle corner SVGs
              (fresh live home HTML, exact path/viewBox) — the concave
              cutouts where the notch meets the media at its top-left
              and bottom-right ends. Fill matches the notch background
              (var(--surface)) in both themes, as live's dark variant
              matches its dark notch. */}
          <svg className="work-notch-corner work-notch-corner-tl" width="40" height="40" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
            <path d="M98.1 0h1.9v51.9h-1.9c0-27.6-22.4-50-50-50V0h50z" />
          </svg>
          <svg className="work-notch-corner work-notch-corner-br" width="40" height="40" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
            <path d="M98.1 0h1.9v51.9h-1.9c0-27.6-22.4-50-50-50V0h50z" />
          </svg>
          {/* R56 Worker K: live's inner pills row (flex, -mb-3/-mr-2 at
              lg) — its negative margins are what make the notch 44.5px
              tall instead of 62.8px (see globals.css .work-tags-row). */}
          <div className="work-tags-row">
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
        </div>
      )}
      <div className="work-media">
      {/* R56 Worker K: live's scale-110 wrapper (fresh live home HTML:
          `w-full transform scale-110 transition-transform |
          xl:group-hover:-translate-y-2.5`, 0.9s) — the image is zoomed
          10% at rest and slides straight up 10px on hover, scale
          unchanged. The replica had the bare img/video, so its rest
          crop differed and nothing moved on hover. */}
      <div className="work-card-scale">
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
        CARD_SRCSETS[project.slug] ? (
          <picture>
            <source type="image/webp" srcSet={CARD_SRCSETS[project.slug].webp} sizes="100vw" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="work-img" src={CARD_SRCSETS[project.slug].src} srcSet={CARD_SRCSETS[project.slug].srcset} sizes="100vw" alt={project.media.alt ?? project.client} loading="lazy" />
          </picture>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="work-img" src={project.media.src} srcSet={`${project.media.src} 800w`} sizes="100vw" alt={project.media.alt ?? project.client} loading="lazy" />
        )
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
    <a href={`/work/${project.slug}/`} className="work-card group js-cursor-trigger-drag">
      {media}
      {meta}
    </a>
  );
}
