// Work grid exactly as the live /work/ page renders it:
//  - a flat flex-wrap grid in live DOM order (the live site uses a single
//    flex-wrap flow; a two-column split breaks DOM order, which the
//    browser check reads as the wrong sequence)
//  - the Olivia Dowie / Riley studio testimonial interstitial sits 2nd in
//    the grid (fresh live /work/ HTML 2026-12-10: 0 "Daniel Morrison"
//    occurrences; live rotated it from Daniel Morrison / Apple — the
//    Sophie Whittam / Fight Label card the replica used to show here does
//    not appear on live /work/ at all; it is the interstitial on some
//    filter pages only)
//  - the "You're still here?!" tile sits after YMU
//  - filters are real links to /work/<filter>/ (the live site navigates;
//    the JS filter state only highlights the active pill here)
"use client";

import WorkCard from "../components/WorkCard";
import { ArrowIcon } from "../components/GooeyButton";
import {
  WORK_PROJECTS,
  ARCHIVE_PROJECTS,
  WORK_FILTERS,
  FILTER_SLUGS,
} from "../data/site";
import type { WorkProject } from "../data/site";

const SOPHIE_PHOTO =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/sophie-whittam-profile-image.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1709291350&s=3bd94afbab68da2a31dcc2aee37269e6";

const ALL_PROJECTS = [...WORK_PROJECTS, ...ARCHIVE_PROJECTS];

function bySlug(slug: string): WorkProject | undefined {
  return ALL_PROJECTS.find((p) => p.slug === slug);
}

export function FightLabel() {
  return (
    <div className="fight-label work-grid-item">
      <svg
        width="24"
        height="24"
        viewBox="0 0 17 11"
        fill="currentColor"
        aria-hidden="true"
        style={{ color: "var(--muted)", marginBottom: 12 }}
      >
        <path d="M0 6.646C0 3.107 2.531 1.002 4.11.032c.2-.123.416.133.262.312A8.202 8.202 0 002.92 2.777 4.023 4.023 0 110 6.647zm8.955 0c0-3.539 2.531-5.644 4.11-6.613.2-.123.416.132.263.31a8.202 8.202 0 00-1.454 2.434 4.023 4.023 0 11-2.92 3.87z" />
      </svg>
      <h2 style={{ fontSize: 28, lineHeight: 1.2, fontWeight: 700, marginBottom: 20, maxWidth: 480 }}>
        Super creative, forward thinking and can totally transform your business
      </h2>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SOPHIE_PHOTO}
          alt="Sophie whittam profile image"
          loading="lazy"
          width={48}
          height={48}
          style={{ borderRadius: 8, objectFit: "cover" }}
        />
        <div style={{ lineHeight: 1.3 }}>
          <div style={{ fontWeight: 600 }}>Sophie Whittam</div>
          <div style={{ fontSize: 14, color: "var(--muted)" }}>Fight Label</div>
        </div>
      </div>
    </div>
  );
}

// Testimonial interstitials with an initial-letter avatar (no photo), as
// on the live site: Daniel Morrison / Apple, Olivia Dowie / Riley Studio,
// Adam Sage / MiChild Nurseries. (The Sophie Whittam / Fight Label
// interstitial, with her photo, is FightLabel above.) R25 item 11 (fold):
// live renders these as a plain side column — centred max-w-xl column,
// quote mark absolute top-left, H2 indented 80px, lime initial avatar,
// name + company stacked, items-end (fresh live /work/ HTML 2026-12-09) —
// NOT the old offset pill card. Shared .r25-testimonial* rules live in
// app/globals.css; the filter-route branch in [slug]/page.tsx uses them too.
export function TestimonialTile({
  quote,
  name,
  company,
  initial,
}: {
  quote: string;
  name: string;
  company: string;
  initial: string;
}) {
  return (
    <div className="r25-testimonial work-grid-item">
      <div className="r25-testimonial-inner">
        <div className="r25-testimonial-center">
          <div className="r25-testimonial-col">
            <svg
              className="r25-testimonial-quote"
              width="24"
              height="24"
              viewBox="0 0 17 11"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M0 6.646C0 3.107 2.531 1.002 4.11.032c.2-.123.416.133.262.312A8.202 8.202 0 002.92 2.777 4.023 4.023 0 110 6.647zm8.955 0c0-3.539 2.531-5.644 4.11-6.613.2-.123.416.132.263.31a8.202 8.202 0 00-1.454 2.434 4.023 4.023 0 11-2.92 3.87z" />
            </svg>
            <h2 className="r25-testimonial-h">{quote}</h2>
            <div className="r25-testimonial-who">
              <div className="r25-testimonial-avatar" aria-hidden="true">
                <span>{initial}</span>
              </div>
              <div className="r25-testimonial-id">
                <div className="r25-testimonial-name">{name}</div>
                <div className="r25-testimonial-co">{company}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// R44 fold: restyled to live's exact tile (fresh live /work/ HTML
// 2026-12-10 — live's /work/ tile uses the SAME styling as the sector
// tiles, so this shared component fixes all six): H2 24/30/36/48px by
// breakpoint (.still-here-h2 in globals.css — this project has NO
// Tailwind, so Tailwind classes in JSX are dead), leading-none, weight
// 400, lg:mb-3; sub font-light leading-7 mb-6; wrapper mb-16 / lg:mb-28;
// button is the gooey pill + 36px circle + arrow, the same pattern as
// the case Visit pill (.case-visit-* classes) in normal flow. The filter
// defs are included here because /work/ and sector pages do not render
// CaseVisitButton (the only other #case-visit-filter source).
// R50 Worker C CORRECTION (fresh live /work/archive/ HTML + rendered
// mirror, 2026-12-10): r44's sizes were guessed from DEFAULT Tailwind
// and are wrong — live's scale is 32/40/48/60px (text-2xl 2rem,
// text-3xl 2.5rem, text-4xl 3rem, text-5xl 3.75rem), H2 tracking-tight,
// sub 16px / 18px at xl in #010202 (not muted) with -0.4px tracking,
// sub mb 0 (live's p:last-of-type zeroes its mb-6; the 20px gap is the
// wrapper's mb-5, reproduced by the group's margin-top), and the button
// is LIME bg with DARK text/arrow — the opposite of the dark case Visit
// pill it was copied from. See .still-here-* in globals.css; the r49
// fold's "lime pill, identical on both" described live only.
export function StillHereTile() {
  return (
    <div
      className="work-grid-item still-here-tile"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        justifyContent: "center",
      }}
    >
      <h2 className="still-here-h2">You're still here?!</h2>
      <p
        className="still-here-sub"
        style={{
          fontWeight: 300,
          lineHeight: "28px",
          marginBottom: 0,
          letterSpacing: "-0.4px",
          color: "var(--text)",
        }}
      >
        You must really like us...
      </p>
      <div className="case-visit-group" style={{ marginTop: 20 }}>
        <svg width="0" height="0" className="case-visit-filter-svg" aria-hidden="true">
          <defs>
            <filter id="case-visit-filter" colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
                result="buttonFilter"
              />
              <feComposite in="SourceGraphic" in2="buttonFilter" operator="atop" />
              <feBlend in="SourceGraphic" in2="buttonFilter" />
            </filter>
          </defs>
        </svg>
        <a href="/contact/" className="case-visit-link">
          <span className="case-visit-pill">Contact us</span>
          <span className="case-visit-circle" aria-hidden="true" />
        </a>
        <div className="case-visit-arrow" aria-hidden="true">
          <span className="case-visit-arrow-icons">
            <span className="case-visit-arrow-icon-primary">
              <ArrowIcon />
            </span>
            <span className="case-visit-arrow-icon-secondary">
              <ArrowIcon />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

// Live /work/ DOM order: Gary, Olivia Dowie / Riley studio testimonial
// interstitial, Rise At Seven, Enabl, Found, A-Game, Forma, Relevé,
// Flashmasters, YMU, "You're still here?!" tile, then the remaining 36
// projects in live order.
const MAIN_ORDER: (WorkProject | "TESTIMONIAL_RILEY" | "STILL_HERE")[] = [
  bySlug("gary-neville")!,
  "TESTIMONIAL_RILEY",
  bySlug("rise-at-seven")!,
  bySlug("enabl")!,
  bySlug("found")!,
  bySlug("a-game")!,
  bySlug("forma")!,
  bySlug("releve-clothing")!,
  bySlug("flashmasters")!,
  bySlug("ymu")!,
  "STILL_HERE",
  ...WORK_PROJECTS.slice(9),
];

export function WorkFilters({ active }: { active: string }) {
  // R48 Worker A: live's cloud is FOUR explicit rows (check 47 adjudicated
  // the R47 rendered-live probe's 3 rows wrong — see the .r48-row-break
  // note in app/globals.css for the root cause). The grouping is forced
  // structurally, not by font metrics, so it cannot re-wrap: an empty
  // full-width <li> after the last item of rows 1–3 ends each flex line.
  // Same 14 links, same hrefs/text/counts, same DOM order — only the
  // grouping changes. Break after "Fitness & Sport" (R1), "Corporate"
  // (R2), "B2C" (R3); R4 is "Shopify", "Archive".
  // Round 53 (Worker D, word cloud 1920 divergence): live's rows are
  // WIDTH-DEPENDENT, not fixed (check 52 §5 + the r53/d-misc flip
  // sweep, 2 loads per width, live /work/): [3,4,5,2] at <=1875px,
  // [3,5,6] at 1876–1891px, [4,5,5] at >=1892px. A pure natural
  // flex-wrap cannot reproduce all three regimes (the replica's items
  // run 0.4–13.4px wider than live's in Inter vs live's Oldschool
  // Grotesk — same 400 weight, same -0.025em tracking, same 3vw size —
  // and live's flips turn on 5–11px of slack; under live's own mr-40
  // arithmetic the replica's row 1 misses by 22.5px at 1920, under
  // the replica's gap arithmetic its row 2 takes Food at 1860).
  // So the breaks stay structural but are now WIDTH-SWITCHED: the
  // "fit" break (after Fitness & Sport) holds row 1 at 3 below
  // 1892px and is hidden at >=1892px, where the replica's natural
  // wrap gives live's [4,5,5]; the "late" breaks (after Corporate,
  // after B2C) hold rows 2–3 at 4/5 below 1876px and are hidden at
  // >=1876px, where the replica's natural wrap gives live's [3,5,6].
  // See the .r48-break-fit/.r48-break-late rules in app/globals.css.
  const ROW_BREAK_AFTER_FIT = new Set(["Fitness & Sport"]);
  const ROW_BREAK_AFTER_LATE = new Set(["Corporate", "B2C"]);
  return (
    <section className="work-filters-section">
      <div className="container">
        <ul className="work-filters">
          {WORK_FILTERS.map((f) => {
            const href =
              f.label === "Explore all" ? "/work/" : `/work/${FILTER_SLUGS[f.label] ?? ""}/`;
            const item = (
              <li key={f.label}>
                <a
                  href={href}
                  className={`work-filter${f.label === active ? " active" : ""}`}
                  aria-current={f.label === active ? "page" : undefined}
                >
                  <span>{f.label}</span>
                  <span className="work-filter-count">{f.count}</span>
                </a>
              </li>
            );
            // R48: explicit row break — an empty flex item with
            // flex-basis:100% (see .r48-row-break in globals.css). It
            // carries no link/text, so the AX link/heading/image counts
            // are unchanged. R53: fit vs late classes switch the breaks
            // off at live's measured flip widths (1876 / 1892px).
            const breakCls = ROW_BREAK_AFTER_FIT.has(f.label)
              ? "r48-row-break r48-break-fit"
              : ROW_BREAK_AFTER_LATE.has(f.label)
                ? "r48-row-break r48-break-late"
                : null;
            return breakCls
              ? [
                  item,
                  <li key={`r48-break-${f.label}`} className={breakCls} aria-hidden="true" />,
                ]
              : item;
          })}
        </ul>
      </div>
    </section>
  );
}

// Gary Neville card (round 17): the live /work card video is a faststart
// 1.9 MB mp4 (moov at byte 28 — verified 2026-12-09 from the live file),
// yet on the replica the card sat blank white/grey for ~6s after reload
// while live showed its first frame immediately. WorkCard renders the
// video with NO poster, so the card shows only the grey .work-media
// background until the video has buffered a frame — and the replica's
// ~46 autoplay card videos all start fetching at once and compete for
// bandwidth. The data model already carries this card's poster
// (/card-gary-neville-poster.jpg, in public/) — this local copy of the
// WorkCard video-card markup adds poster={...} (eager preload="auto")
// so the card shows the video's first frame at first paint. Classes and
// structure are otherwise identical to WorkCard, so the card is
// indistinguishable from the other cards once the video is playing.
function GaryCard({ project }: { project: WorkProject }) {
  const tags = project.services;
  return (
    // R56 Worker K: `group js-cursor-trigger-drag`, scale-110 wrapper and
    // notch row/corner SVGs — same as WorkCard (see the notes there);
    // GaryCard is a local copy of WorkCard's markup with a poster.
    <a href={`/work/${project.slug}/`} className="work-card group js-cursor-trigger-drag">
      <div className="work-media-wrap">
        {/* Round 35 (check 34 item 2): tags notch before the media,
            pills as separate <div>s — same as WorkCard, exactly as
            on live (see the note there). R55: notch is a sibling of
            .work-media inside the wrapper, as in WorkCard. */}
        {(tags.length > 0 || project.overflow || project.badge) && (
          <div className="work-tags">
            <svg className="work-notch-corner work-notch-corner-tl" width="40" height="40" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
              <path d="M98.1 0h1.9v51.9h-1.9c0-27.6-22.4-50-50-50V0h50z" />
            </svg>
            <svg className="work-notch-corner work-notch-corner-br" width="40" height="40" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
              <path d="M98.1 0h1.9v51.9h-1.9c0-27.6-22.4-50-50-50V0h50z" />
            </svg>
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
        <div className="work-card-scale">
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <video
          className="work-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={project.media?.poster}
        >
          <source src={project.media?.src} type="video/mp4" />
        </video>
        </div>
        </div>
      </div>
      {/* Round 30 (check 29): as in WorkCard — live's meta row separates
          year and client with whitespace; the {" "} nodes restore it
          (whitespace-only flex items are not rendered, so visuals are
          unchanged). */}
      <div className="work-meta">
        <span>{project.year}</span>
        {" "}
        <span className="dot" />
        {" "}
        <span>{project.client}</span>
      </div>
      <h2>{project.tagline}</h2>
    </a>
  );
}

// Flat grid in DOM order (no column split). `items` may contain the
// "TESTIMONIAL" / "TESTIMONIAL_RILEY" / "STILL_HERE" interstitial markers.
export function FlatWorkGrid({
  items,
  firstItemOffset,
}: {
  items: (WorkProject | "TESTIMONIAL" | "TESTIMONIAL_RILEY" | "STILL_HERE")[];
  firstItemOffset?: boolean;
}) {
  return (
    <div className="work-grid">
      {items.map((item, i) => {
        if (item === "TESTIMONIAL") return <FightLabel key="testimonial" />;
        // R49 fold: live /work/ rotated its 2nd tile from Daniel Morrison /
        // Apple to Olivia Dowie / Riley studio (fresh live HTML 2026-12-10,
        // 0 "Daniel Morrison" occurrences; quote/name/company verified
        // against that capture). Same TestimonialTile as the sector pages.
        if (item === "TESTIMONIAL_RILEY")
          return (
            <TestimonialTile
              key="testimonial-riley"
              quote="Fantastic agency - MadeByShape built our new website and it was a pain free experience! Would highly recommend."
              name="Olivia Dowie"
              company="Riley studio"
              initial="O"
            />
          );
        if (item === "STILL_HERE") return <StillHereTile key="still-here" />;
        return (
          <div
            key={item.slug}
            className={`work-grid-item${firstItemOffset && i === 0 ? " work-grid-first" : ""}`}
          >
            {/* Round 17: the Gary Neville card renders with its poster so
                its first frame is present at first paint (see GaryCard). */}
            {item.slug === "gary-neville" ? <GaryCard project={item} /> : <WorkCard project={item} />}
          </div>
        );
      })}
    </div>
  );
}

export default function WorkGrid() {
  return (
    <>
      <WorkFilters active="Explore all" />
      <section className="work-grid-section">
        <div className="container">
          <FlatWorkGrid items={MAIN_ORDER} />
        </div>
      </section>
    </>
  );
}
