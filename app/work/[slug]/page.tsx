import { notFound } from "next/navigation";
import WorkCard from "../../components/WorkCard";
import PhotoStrip from "../../components/PhotoStrip";
import WorkStrip from "../../components/WorkStrip";
import WorkTogetherMarquee from "../../components/WorkTogetherMarquee";
import OutcomeCarousel from "../OutcomeCarousel";
import CaseMarquee from "../CaseMarquee";
import CaseMp4Video from "../CaseMp4Video";
import CaseStats from "../CaseStats";
import type { CaseMediaBlock } from "../../data/case-studies-featured";
import CaseVideo, { CaseVisitButton } from "../CaseVideo";
import MoreGoodStuff from "../MoreGoodStuff";
import { WorkFilters, FightLabel, TestimonialTile, StillHereTile } from "../WorkGrid";
import { WORK_PROJECTS, ARCHIVE_PROJECTS, FILTER_ORDER, WORK_FILTERS } from "../../data/site";
import { CASE_STUDIES } from "../../data/case-studies";
import { CASE_STUDIES_FEATURED, MORE_GOOD_STUFF } from "../../data/case-studies-featured";
import { HERO_SRCSETS } from "../../data/hero-srcsets"; // R46 Worker C (item 16): live's hero srcsets

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
];

const ARCHIVE_SLUGS = Object.keys(CASE_STUDIES).filter(
  (s) => !WORK_PROJECTS.some((p) => p.slug === s)
);

function findProject(slug: string) {
  return (
    WORK_PROJECTS.find((p) => p.slug === slug) ??
    ARCHIVE_PROJECTS.find((p) => p.slug === slug)
  );
}

// R24-C: live case copy contains inline links (e.g. Nufox -> nufox.com,
// genesis-creative -> brand-brief templates) stored in the data as
// [[label|href]] markers. Render them as real <a> nodes (live has them
// in the AX tree); plain text passes through unchanged.
function CaseRichText({ text }: { text: string }) {
  const parts = text.split(/(\[\[[^\]]+\|[^\]]+\]\])/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = /^\[\[([^\]|]+)\|([^\]]+)\]\]$/.exec(part);
        if (m) {
          return (
            <a key={i} href={m[2]}>
              {m[1]}
            </a>
          );
        }
        return part;
      })}
    </>
  );
}

// R24-C: render a section's ordered media blocks as on live — plain image
// grids, Swiper carousels (marquee, x3 loop), section videos, and the
// millennium-care statistics carousel.
function SectionMedia({
  media,
  client,
  marginTop = 24,
}: {
  media: CaseMediaBlock[];
  client: string;
  marginTop?: number;
}) {
  return (
    <>
      {media.map((block, i) => {
        if (block.kind === "images") {
          return (
            <div
              key={i}
              className="case-gallery"
              style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop }}
            >
              {block.images.map((src, j) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt={block.alts?.[j] ?? ""} loading="eager" style={{ width: "100%", borderRadius: 12 }} />
              ))}
            </div>
          );
        }
        if (block.kind === "marquee") {
          return <CaseMarquee key={i} images={block.images} alts={block.alts} controls={block.controls ?? true} />;
        }
        if (block.kind === "video") {
          return <CaseVideo key={i} vimeo={block.vimeo} title={client} />;
        }
        if (block.kind === "videobg") {
          // Live background-only Vimeo embed (ymu): portrait 3/4, no
          // overlay, no pill, no modal — the iframe appears once.
          return (
            <div
              key={i}
              style={{ position: "relative", overflow: "hidden", borderRadius: 16, aspectRatio: "3 / 4", background: "var(--panel)", marginTop }}
            >
              <iframe
                src={`https://player.vimeo.com/video/${block.vimeo}?background=1`}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                allow="autoplay; fullscreen; picture-in-picture"
              />
            </div>
          );
        }
        if (block.kind === "mp4") {
          return <CaseMp4Video key={i} mp4={block.mp4} />;
        }
        if (block.kind === "stats") {
          return <CaseStats key={i} stats={block.stats} />;
        }
        return null;
      })}
    </>
  );
}

export function generateStaticParams() {
  const slugs = new Set<string>(WORK_PROJECTS.map((p) => p.slug));
  for (const s of ARCHIVE_SLUGS) slugs.add(s);
  // Real filter-route pages: /work/fashion/, /work/b2b/, …
  for (const f of Object.keys(FILTER_ORDER)) slugs.add(f);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // Filter-route pages: "Fashion | MadeByShape", etc. (live titles).
  if (FILTER_ORDER[slug]) {
    const label =
      slug === "fitness-sport"
        ? "Fitness & Sport"
        : slug === "food-drink"
          ? "Food & Drink"
          : slug === "ecommerce"
            ? "eCommerce"
            : slug === "b2b"
              ? "B2B"
              : slug === "b2c"
                ? "B2C"
                : slug === "archive"
                  ? "Archive"
                  : slug === "shopify"
                    ? "Shopify"
                    : slug.charAt(0).toUpperCase() + slug.slice(1);
    return { title: `${label} | MadeByShape` };
  }
  // R44-A: same archive-with-FEATURED resolution as CaseStudyPage below —
  // unpolished's live title is "Unpolished | MadeByShape" (client name),
  // not its H1 text; without this the metadata falls back to the H1.
  const project = WORK_PROJECTS.find((p) => p.slug === slug) ?? (CASE_STUDIES_FEATURED[slug] ? ARCHIVE_PROJECTS.find((p) => p.slug === slug) : undefined);
  const detail = CASE_STUDIES_FEATURED[slug];
  const study = CASE_STUDIES[slug];
  // Live title (fresh live HTML 2026-12-09): "Natterjack Marketing |
  // MadeByShape" — the client name alone would give "Natterjack".
  if (slug === "natterjack") return { title: "Natterjack Marketing | MadeByShape" };
  const title = detail?.title ?? study?.blocks?.[0]?.text ?? project?.tagline ?? "Work";
  return { title: `${project?.client ?? title} | MadeByShape` };
}

function CaseFooter() {
  return (
    <>
      <PhotoStrip />

      <section className="ai-section">
        <div className="container">
          <span className="ai-eyebrow">Don't believe the hype?</span>
          {/* Live H1 breaks after "has" (fresh live HTML 2026-12-09):
              "See what AI has<br /> to say about us". */}
          <h1>See what AI has<br /> to say about us</h1>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Filter-route pages: /work/fashion/ etc. render the filtered grid in
  // the live page's own DOM order, with the testimonial interstitial.
  if (FILTER_ORDER[slug]) {
    const activeLabel =
      slug === "fitness-sport"
        ? "Fitness & Sport"
        : slug === "food-drink"
          ? "Food & Drink"
          : slug === "ecommerce"
            ? "eCommerce"
            : slug === "b2b"
              ? "B2B"
              : slug === "b2c"
                ? "B2C"
                : slug === "archive"
                  ? "Archive"
                  : slug === "shopify"
                    ? "Shopify"
                    : slug.charAt(0).toUpperCase() + slug.slice(1);
    const items = FILTER_ORDER[slug].map((s) =>
      s === "TESTIMONIAL"
        ? ("TESTIMONIAL" as const)
        : s === "TESTIMONIAL_APPLE"
          ? ("TESTIMONIAL_APPLE" as const)
          : s === "TESTIMONIAL_RILEY"
            ? ("TESTIMONIAL_RILEY" as const)
            : s === "TESTIMONIAL_MICHILD"
              ? ("TESTIMONIAL_MICHILD" as const)
              : s === "TESTIMONIAL_STACY"
                ? ("TESTIMONIAL_STACY" as const)
                : s === "STILL_HERE"
                  ? ("STILL_HERE" as const)
                  : findProject(s)
    ).filter((p): p is NonNullable<typeof p> => Boolean(p));
    return (
      <>
        <style dangerouslySetInnerHTML={{ __html: `
      /* R25 item 11 rules moved to app/globals.css (.r25-testimonial*) so
         the /work/ index tile shares them — see the fold note there. */
      ` }} />
        {/* Live filter-page heading: the H1 is SMALL and sits INLINE with
            the category cloud — a dot + "Our Work" label, absolutely
            positioned at the top-left of the filters row on desktop. */}
        <div className="work-index-head">
          <h1 className="work-index-label">
            <span className="dot" aria-hidden="true" />
            Our Work
          </h1>
          <WorkFilters active={activeLabel} />
        </div>
        <section className="work-grid-section">
          <div className="container" style={{ paddingBottom: 96 }}>
            <div className="work-grid">
              {items.map((item) => {
                if (item === "TESTIMONIAL") return <FightLabel key="testimonial" />;
                if (item === "TESTIMONIAL_APPLE")
                  // R25 item 11: the Daniel Morrison / Apple testimonial
                  // as live's plain side column (fresh live /work/ +
                  // /work/fitness-sport/ HTML 2026-12-09) — centred
                  // max-w-xl column, quote mark absolute top-left, H2
                  // indented past it, lime initial avatar, name +
                  // company stacked. Quote and attribution unchanged.
                  return (
                    <div key="testimonial-apple" className="r25-testimonial work-grid-item">
                      <div className="r25-testimonial-inner">
                        <div className="r25-testimonial-center">
                          <div className="r25-testimonial-col">
                            <svg className="r25-testimonial-quote" width="24" height="24" viewBox="0 0 17 11" fill="currentColor" aria-hidden="true">
                              <path d="M0 6.646C0 3.107 2.531 1.002 4.11.032c.2-.123.416.133.262.312A8.202 8.202 0 002.92 2.777 4.023 4.023 0 110 6.647zm8.955 0c0-3.539 2.531-5.644 4.11-6.613.2-.123.416.132.263.31a8.202 8.202 0 00-1.454 2.434 4.023 4.023 0 11-2.92 3.87z" />
                            </svg>
                            <h2 className="r25-testimonial-h">Your company shows great design which is important for us at Apple</h2>
                            <div className="r25-testimonial-who">
                              <div className="r25-testimonial-avatar" aria-hidden="true"><span>D</span></div>
                              <div className="r25-testimonial-id">
                                <div className="r25-testimonial-name">Daniel Morrison</div>
                                <div className="r25-testimonial-co">Apple</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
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
                if (item === "TESTIMONIAL_MICHILD")
                  return (
                    <TestimonialTile
                      key="testimonial-michild"
                      quote="Shape implicitly understood our vision for the brand and were able to translate our ideas into a tangible and exciting new concept."
                      name="Adam Sage"
                      company="MiChild Nurseries"
                      initial="A"
                    />
                  );
                // R44: Stacy / Miller Metcalfe — 2nd on health, corporate,
                // agency, shopify (fresh live HTML 2026-12-10, 2 loads
                // each; the R43 "NONE" audit was wrong — see the
                // FILTER_ORDER comment in app/data/site.ts). Same
                // TestimonialTile as the other sector tiles: lime initial
                // avatar, no photo. Quote apostrophe is straight (0x27)
                // on live, as written here.
                if (item === "TESTIMONIAL_STACY")
                  return (
                    <TestimonialTile
                      key="testimonial-stacy"
                      quote="Shape understands the client's concept & turns ideas into a reality"
                      name="Stacy"
                      company="Miller Metcalfe"
                      initial="S"
                    />
                  );
                // R44: "You're still here?!" interstitial — after the 10th
                // grid cell on b2c, property, ecommerce, b2b, agency (R50:
                // archive too — fresh live /work/archive/ HTML 2026-12-10
                // puts it 11th, after Moude). Same StillHereTile as the
                // /work/ index (after YMU there).
                if (item === "STILL_HERE") return <StillHereTile key="still-here" />;
                return (
                  <div key={item.slug} className="work-grid-item">
                    <WorkCard project={item} />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Live filter pages: the "Let's work together." ticker sits
            mid-page, then the 7-image work strip, then the "Sexy stuff"
            heading + sub + button with NO images (the 7 sneak-preview
            images are NOT in the live markup), then the 6-photo studio
            strip below it. */}
        <WorkTogetherMarquee href="/project-planner/" />

        <WorkStrip />

        <section>
          <div className="container center" style={{ paddingBottom: 96 }}>
            <span className="section-label">
              <span className="dot" /> Sexy stuff we’re working on right now
            </span>
            <h1 className="section-title">
              Sexy stuff we’re working on right now
            </h1>
            <p className="section-sub">
              Shhhh... sneak previews, don’t tell anyone
            </p>
            <div style={{ marginTop: 40 }}>
              <a className="btn btn-primary" href="/project-planner/">
                Start your project
              </a>
            </div>
          </div>
        </section>

        {/* Round 51 (Worker B, item 2): the AI footer section and the
            6-photo studio strip are SUPPRESSED on the ARCHIVE route
            only. Fresh live /work/archive/ HTML 2026-12-10 has
            NEITHER — 0 occurrences of "See what AI has", 0 of the
            six "Shape April 2022 HR …" strip photos (only 1 studio
            photo on the whole page), 0 AI chat links; live goes from
            "Start your project" straight to the footer links. The
            other filter pages keep both (live b2c/fashion/shopify
            have them). Suppressing both brings archive refs 156 → 145
            (= live); do NOT remove them from any other route. */}
        {slug !== "archive" && (
          <>
            <PhotoStrip />

            <section className="ai-section">
              <div className="container">
                <span className="ai-eyebrow">Don't believe the hype?</span>
                <h1>See what AI has<br /> to say about us</h1>
                <div className="ai-buttons">
                  {AI_LINKS.map((l) => (
                    <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                      {l.name}
                    </a>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

      </>
    );
  }

  // R44-A: unpolished is archive-only (ARCHIVE_PROJECTS) but carries a
  // full FEATURED entry; without its project record the featured branch
  // below is unreachable and the page falls back to the stripped legacy
  // template. Only slugs with a FEATURED entry resolve to the archive
  // list — every other archive slug keeps project undefined, as before.
  const project = WORK_PROJECTS.find((p) => p.slug === slug) ?? (CASE_STUDIES_FEATURED[slug] ? ARCHIVE_PROJECTS.find((p) => p.slug === slug) : undefined);
  const detail = CASE_STUDIES_FEATURED[slug];
  const study = CASE_STUDIES[slug];
  if (!project && !study && !detail) notFound();

  const idx = WORK_PROJECTS.findIndex((p) => p.slug === slug);

  if (detail && project) {
    // Tag pills exactly as on the live case page: all tags on desktop,
    // first 2 + "+ N" overflow on mobile (only when there are more than 2).
    const tags = detail.caseTags ?? project.services;
    // R24-C: live's notch overflow is verbatim ("+ -1" / "+ -2" on
    // single-tag pages); fall back to the computed value when absent.
    const overflow = detail.overflow ?? (tags.length > 2 ? `+ ${tags.length - 2}` : null);
    const moreSlugs =
      MORE_GOOD_STUFF[slug] ??
      [1, 2, 3, 4, 5].map((n) => WORK_PROJECTS[(idx + n) % WORK_PROJECTS.length]?.slug).filter(Boolean);
    const moreProjects = moreSlugs.map(findProject).filter((p): p is NonNullable<typeof p> => Boolean(p));

    return (
      <>
        {/* Round 44 (item 8, 2026-12-10, fresh live HTML of Rise /
            Flashmasters / Natterjack / Three Little Words / Gary): live's
            "Visit Website" pill is a DIRECT child of <body>, immediately
            after the header and BEFORE all page content (child #5 of the
            body; the hero is child #6) — so in the AX tree it sits right
            after the nav links and before the H1. The replica rendered it
            after the hero section, so its AX order was later than live's.
            Moved here (first child of the page, directly after SiteNav)
            so its AX order matches live's. Visuals unchanged: the pill is
            position:fixed bottom-centre (.case-visit-sticky). */}
        {detail.visitUrl && (
          <CaseVisitButton href={detail.visitUrl} label={detail.visitLabel ?? "Visit Website"} />
        )}

        {/* Live hero composition: tags top-left; "2025 • Client" + title in a
            white card overlapping the top-right of the photo; the photo
            (laptop shot) pulled up under the card; "Visit Website" as a
            fixed bottom-centre button (CaseVisitButton, above — first child
            of the page, matching live's body-level pill). No tagline
            in the hero — the live page does not render one. */}
        <section className="case-hero">
          <div className="container">
            <div className="case-hero-top">
              <div className="case-hero-tags">
                {/* Round 35: live renders each tag pill as its own <div>
                    (fresh live Gary HTML 2026-12-09) — the replica's
                    adjacent <span>s joined into one AX name
                    ("BrandingWebsiteSEO"). Divs in this flex container
                    render identically and give each pill its own node. */}
                {tags.map((t) => (
                  <div key={t} className="work-tag">{t}</div>
                ))}
              </div>
              <div className="case-hero-card">
                {/* Live renders the year • client line as a <div>, not a
                    <p> (R24-C: the replica's <p> added one extra <p> per
                    work page in the refs count). */}
                {/* Round 35 (check 34 item 1): live renders the year and
                    the client in SEPARATE <div>s
                    (`<div class="font-light">2023</div> … <div
                    class="font-light">Gary Neville</div>`, fresh live
                    Gary HTML 2026-12-09) — two AX nodes. The replica's
                    bare text + literal spaces in one <div> rendered
                    `2023<!-- --> <span/> <!-- -->Gary Neville` in the
                    HTML, but Chrome's AX-name computation drops the
                    whitespace-only text nodes, so the live browser read
                    one joined node "2023Gary Neville". Separate elements
                    (as on live, and as WorkCard's meta already does)
                    give the two nodes; no {" "} here — live has no space
                    text between its divs either, and this flex row's
                    12px gap is the visual spacing. */}
                <div className="case-hero-meta">
                  <div>{project.year}</div>
                  <span className="case-hero-meta-dot" aria-hidden="true" />
                  <div>{project.client}</div>
                </div>
                {/* R40-B: titleBreakAfter inserts live's rendered break
                    (see CaseStudyDetail) — Space Grotesk balances these
                    two titles onto the wrong word; the <br> reproduces
                    live's break with identical AX text. */}
                {/* R41-A: titleTight adds .case-h1-tight (see globals.css)
                    — the four titles whose live 2-line break overflows in
                    Space Grotesk at live's size/tracking. Gary/Natterjack
                    keep the base rule untouched. */}
                {/* R53: titleWeight400 adds .case-h1-400 (live's 400 weight,
                    Gary only — see case-studies-featured.ts). */}
                <h1
                  className={
                    [
                      detail.titleTight ? "case-h1-tight" : "",
                      detail.titleWeight400 ? "case-h1-400" : "",
                    ]
                      .filter(Boolean)
                      .join(" ") || undefined
                  }
                >
                  {detail.titleBreakAfter
                    ? (() => {
                        const i = detail.title.indexOf(detail.titleBreakAfter);
                        const before = detail.title.slice(0, i + detail.titleBreakAfter.length);
                        const after = detail.title.slice(i + detail.titleBreakAfter.length);
                        return (
                          <>
                            {before}
                            <br />
                            {after.trimStart()}
                          </>
                        );
                      })()
                    : detail.title}
                </h1>
              </div>
            </div>
            <div className="case-hero-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={detail.heroImage} srcSet={HERO_SRCSETS[slug]} sizes="100vw" alt={detail.heroAlt ?? project.client} />
              <div className="case-hero-notch">
                {/* R24-C: live's notch holds ALL tag pills + the overflow
                    pill (the replica showed only the first 2); the notch
                    is display:none at >=1024px, so no 1920 effect. */}
                {/* Round 35: live's notch pills are separate <div>s too —
                    same joining fix as the hero tags above. */}
                {tags.map((t) => (
                  <div key={t} className="work-tag">{t}</div>
                ))}
                {overflow && <div className="case-hero-overflow">{overflow}</div>}
              </div>
            </div>
          </div>
        </section>

        <section className="sharing">
          <div className="container">
            <h2>{detail.intro}</h2>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", margin: "24px 0" }}>
              {detail.team.map((m) => (
                <span key={m.name} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  {/* Live: team avatars only — the names live in the img
                      alt text ("Ellaprofikle", "Andy Made By Shape", …),
                      NOT as visible text nodes (fresh live Rise HTML
                      2026-12-09: ">Ella<" / ">Andy<" / ">Tom<" = 0). */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.img} alt={m.alt ?? m.name} width={48} height={48} style={{ borderRadius: "50%", objectFit: "cover" }} loading="lazy" />
                </span>
              ))}
            </div>
            {detail.sections[0] && (
              <p>
                <CaseRichText text={detail.sections[0].text} />
              </p>
            )}
            {/* Round 35 (check 34 item 1): live renders each stat's
                label and value in SEPARATE <div>s (label above value,
                fresh live Gary HTML 2026-12-09) — two AX nodes. The
                replica's adjacent <span>s joined into one node
                ("ClientGary Neville") and even rendered inline-adjacent
                with no space. Divs stack label-above-value exactly as
                on live; .stat-label's margin-bottom now applies. */}
            <div className="case-stats" style={{ display: "flex", gap: 48, flexWrap: "wrap", marginTop: 32 }}>
              <div className="case-stat"><div className="stat-label">Client</div><div className="stat-value">{detail.client}</div></div>
              <div className="case-stat"><div className="stat-label">Industry</div><div className="stat-value">{detail.industry}</div></div>
              <div className="case-stat"><div className="stat-label">Duration</div><div className="stat-value">{detail.duration}</div></div>
            </div>
            {/* Live order (verified on /work/rise-at-seven/ and
                /work/gary-neville/): intro text + stats, then the case
                video, THEN the first image strip (Rise: Stage, Beanie,
                Coffee — live offsets: inline video 114430, Stage 118329,
                Beanie 123001, Coffee 125362, "Brand Identity" 127971),
                then the labelled sections. The strip used to render
                before the video. */}
            {detail.vimeo && <CaseVideo vimeo={detail.vimeo} title={project.client} />}
            {/* R24-C: section 0's ordered media (images, marquees, stats
                carousel) as on live — replaces the plain images grid. */}
            {detail.sections[0]?.media ? (
              <SectionMedia media={detail.sections[0].media} client={project.client} marginTop={32} />
            ) : (
              detail.sections[0]?.images && (
                <div className="case-gallery" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 32 }}>
                  {detail.sections[0].images.map((src, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={src} src={src} alt={detail.sections[0].imageAlts?.[i] ?? ""} loading="eager" style={{ width: "100%", borderRadius: 12 }} />
                  ))}
                </div>
              )
            )}
            {detail.sections.slice(1).map((s, i) => (
              <div key={i}>
                {s.label && (
                  <span className="section-label" style={{ marginTop: 48 }}>
                    <span className="dot" /> {s.label}
                  </span>
                )}
                {s.heading && <h2 style={{ fontSize: 32, marginTop: s.label ? 12 : 48 }}>{s.heading}</h2>}
                <p>
                  <CaseRichText text={s.text} />
                  {/* R47 Worker B (item 7): live's trailing empty link at
                      the end of this section's paragraph (Unpolished /
                      Vision only — see trailingLink on CaseStudySection).
                      Verbatim live markup: href + target + rel + the
                      <br> child; the class list is live's Tailwind
                      classes (inert here — this project has no Tailwind)
                      kept for markup parity. */}
                  {s.trailingLink && (
                    <a
                      href={s.trailingLink}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="underline duration-500 bg-transparent rounded-md py-0.5 px-1 | bg-gray-50 xl:hover:bg-primary-600 dark:bg-grayDark-400 dark:text-grayDark-100 xl:dark:hover:bg-primary-600 xl:dark:hover:text-grayDark-600"
                    >
                      <br />
                    </a>
                  )}
                </p>
                {s.text2 && (
                  <p>
                    <CaseRichText text={s.text2} />
                  </p>
                )}
                {s.extraTexts?.map((t, k) => (
                  <p key={k}>
                    <CaseRichText text={t} />
                  </p>
                ))}
                {s.images && s.label === "Outcome" ? (
                  <OutcomeCarousel images={s.images} alts={s.imageAlts} />
                ) : s.media ? (
                  <SectionMedia media={s.media} client={project.client} />
                ) : s.images ? (
                  <div className="case-gallery" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 24 }}>
                    {s.images.map((src, j) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={src} src={src} alt={s.imageAlts?.[j] ?? ""} loading="eager" style={{ width: "100%", borderRadius: 12 }} />
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            {detail.gallery && (
              <div className="case-gallery" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 32 }}>
                {detail.gallery.map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={src} alt="" loading="eager" style={{ width: "100%", borderRadius: 12 }} />
                ))}
              </div>
            )}
          </div>
        </section>

        {moreProjects.length > 0 && (
          <MoreGoodStuff projects={moreProjects} />
        )}

        {/* Round 31 (item 4): same marquee-clickability wiring as the
            archive path below — this featured-case return is a separate
            JSX tree, so the script must be present here too. See the
            note there for the mechanism. Round 32: the listener is
            now INTENTIONALLY EMPTY — check 31 proved live's plain
            click on the testimonials track advances nothing, and
            live's marquee click behaviour could not be isolated from
            auto-rotation, so parity means advancing nothing here
            too; the listener stays attached only to carry the
            [clickable] flag. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){function wire(){var all=document.querySelectorAll('.scroller[tabindex="-1"]');for(var i=0;i<all.length;i++){var t=all[i];if(!t.getAttribute('data-r31-click')){t.setAttribute('data-r31-click','1');t.addEventListener('click',function(){});/* Round 32: intentionally empty — see note above. */}}}wire();var tries=0;var timer=setInterval(function(){tries++;wire();if(tries>120)clearInterval(timer);},500);})();`,
          }}
        />

        <CaseFooter />
      </>
    );
  }

  // Archive / legacy text-only case studies.
  const title = study?.blocks?.[0]?.text ?? project!.tagline;
  const next = idx >= 0 ? WORK_PROJECTS[(idx + 1) % WORK_PROJECTS.length] : null;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          {project && (
            <p style={{ fontSize: 16, marginBottom: 12 }}>
              {/* Round 35: same join fix as the featured hero meta —
                  year and client in their own elements (spans here,
                  since <div>s are invalid inside a <p>), with {" "}
                  separators as WorkCard's meta already does. Currently
                  unreachable (every WORK_PROJECTS slug has a FEATURED
                  entry), but the pattern was present. */}
              <span>{project.year}</span> {" "} <span aria-hidden="true">•</span> {" "} <span>{project.client}</span>
            </p>
          )}
          <h1>{title}</h1>
          {project && <p>{project.tagline}</p>}
        </div>
      </section>

      {project?.media && (
        <section>
          <div className="container">
            <div className="hero-panel-video">
              {project.media.type === "video" ? (
                <video src={project.media.src} autoPlay muted loop playsInline preload="auto" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.media.src}
                  alt={project.client}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}
            </div>
          </div>
        </section>
      )}

      {study && (
        <section className="sharing">
          <div className="container">
            {study.blocks.slice(1).map((b, i) =>
              b.tag === "h2" || b.tag === "h3" ? (
                <h2 key={i} style={{ fontSize: 32, marginTop: 48 }}>
                  {b.text}
                </h2>
              ) : (
                <p key={i}>{b.text}</p>
              )
            )}
          </div>
        </section>
      )}

      {next && (
        <section>
          <div className="container">
            <span className="section-label">
              <span className="dot" /> Next project
            </span>
            <div style={{ maxWidth: 640 }}>
              <WorkCard project={next} />
            </div>
          </div>
        </section>
      )}

      {/* Round 31 (item 4): AX [clickable] on the case marquees.
          Check 30 found live marks the Gary / Natterjack / Rise iPad
          marquees [clickable] (its Swiper containers carry the drag
          handlers) while the replica did not. Same mechanism as the
          round-30 culture-quotes fix, proven live by check 30: a real
          DOM click listener attached DIRECTLY to the track element
          (React onClick would sit on the root, not the track, and
          hydration is broken anyway, #418), plus cursor:pointer on
          the track. Round 32: the listener is INTENTIONALLY EMPTY —
          check 31 proved live's plain click on the testimonials
          track advances nothing, and live's marquee click behaviour
          could not be isolated from auto-rotation, so parity means
          advancing nothing here too; the listener stays attached
          only to carry the [clickable] flag (the flag comes from
          the listener's presence alone — the empty certificates
          listener proves it). The selector is scoped to
          .scroller[tabindex="-1"],
          which is exactly the CaseMarquee + OutcomeCarousel tracks:
          the CaseStats / MoreGoodStuff scrollers carry no tabindex
          and are NOT wired. Polls like the stats script (fresh nodes
          after a #418 hydration replacement are re-wired;
          data-r31-click marks wired tracks). No layout, content or
          drag change. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){function wire(){var all=document.querySelectorAll('.scroller[tabindex="-1"]');for(var i=0;i<all.length;i++){var t=all[i];if(!t.getAttribute('data-r31-click')){t.setAttribute('data-r31-click','1');t.addEventListener('click',function(){});/* Round 32: intentionally empty — see note above. */}}}wire();var tries=0;var timer=setInterval(function(){tries++;wire();if(tries>120)clearInterval(timer);},500);})();`,
        }}
      />

      <CaseFooter />
    </>
  );
}
