import { notFound } from "next/navigation";
import WorkCard from "../../components/WorkCard";
import CtaBand from "../../components/CtaBand";
import OutcomeCarousel from "../OutcomeCarousel";
import { WorkFilters, FlatWorkGrid, FightLabel } from "../WorkGrid";
import { WORK_PROJECTS, ARCHIVE_PROJECTS, FILTER_ORDER, WORK_FILTERS, ARCHIVE_IMAGES } from "../../data/site";
import { CASE_STUDIES } from "../../data/case-studies";
import { CASE_STUDIES_FEATURED, MORE_GOOD_STUFF } from "../../data/case-studies-featured";
import { PHOTO_STRIP_6 } from "../../data/team";

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION)}` },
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

export function generateStaticParams() {
  const slugs = new Set<string>(WORK_PROJECTS.map((p) => p.slug));
  for (const s of ARCHIVE_SLUGS) slugs.add(s);
  // Real filter-route pages: /work/fashion/, /work/b2b/, …
  for (const f of Object.keys(FILTER_ORDER)) slugs.add(f);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((p) => p.slug === slug);
  const detail = CASE_STUDIES_FEATURED[slug];
  const study = CASE_STUDIES[slug];
  const title = detail?.title ?? study?.blocks?.[0]?.text ?? project?.tagline ?? "Work";
  return { title: `${project?.client ?? title} | MadeByShape` };
}

function CaseFooter() {
  return (
    <>
      <section>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: 12,
              marginTop: 32,
            }}
          >
            {PHOTO_STRIP_6.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt="" loading="lazy" style={{ width: "100%", borderRadius: 12 }} />
            ))}
          </div>
        </div>
      </section>

      <section className="ai-section">
        <div className="container">
          <span className="ai-eyebrow">Don&apos;t believe the hype?</span>
          <h1>See what AI has to say about us</h1>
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
      s === "TESTIMONIAL" ? ("TESTIMONIAL" as const) : findProject(s)
    ).filter((p): p is NonNullable<typeof p> => Boolean(p));
    return (
      <>
        <section className="page-hero">
          <div className="container">
            <span className="section-label">
              <span className="dot" /> Web Design Portfolio
            </span>
            <h1>Our Work</h1>
          </div>
        </section>
        <WorkFilters active={activeLabel} />
        <section>
          <div className="container" style={{ paddingBottom: 96 }}>
            <FlatWorkGrid items={items} />
          </div>
        </section>

        {/* "Sexy stuff" sneak-preview strip + AI block, like the live
            filter pages (and the /work page). */}
        <section>
          <div className="container center" style={{ paddingBottom: 96 }}>
            <span className="section-label">
              <span className="dot" /> Sexy stuff we&apos;re working on right now
            </span>
            <h1 className="section-title">
              Sexy stuff we&apos;re working on right now
            </h1>
            <p className="section-sub">
              Shhhh... sneak previews, don&apos;t tell anyone
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                gap: 16,
                marginTop: 40,
                textAlign: "left",
              }}
            >
              {ARCHIVE_IMAGES.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={src}
                  alt="Sneak preview of work in progress"
                  loading="lazy"
                  style={{ width: "100%", borderRadius: 12 }}
                />
              ))}
            </div>
            <div style={{ marginTop: 40 }}>
              <a className="btn btn-primary" href="/project-planner/">
                Start your project
              </a>
            </div>
          </div>
        </section>

        <section className="ai-section">
          <div className="container">
            <span className="ai-eyebrow">Don&apos;t believe the hype?</span>
            <h1>See what AI has to say about us</h1>
            <div className="ai-buttons">
              {AI_LINKS.map((l) => (
                <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.name}
                </a>
              ))}
            </div>
          </div>
        </section>

        <CtaBand />
      </>
    );
  }

  const project = WORK_PROJECTS.find((p) => p.slug === slug);
  const detail = CASE_STUDIES_FEATURED[slug];
  const study = CASE_STUDIES[slug];
  if (!project && !study && !detail) notFound();

  const idx = WORK_PROJECTS.findIndex((p) => p.slug === slug);

  if (detail && project) {
    // Tag pills exactly as on the live case page: all tags on desktop,
    // first 2 + "+ N" overflow on mobile (only when there are more than 2).
    const tags = detail.caseTags ?? project.services;
    const overflow = tags.length > 2 ? `+ ${tags.length - 2}` : null;
    const moreSlugs =
      MORE_GOOD_STUFF[slug] ??
      [1, 2, 3, 4, 5].map((n) => WORK_PROJECTS[(idx + n) % WORK_PROJECTS.length]?.slug).filter(Boolean);
    const moreProjects = moreSlugs.map(findProject).filter((p): p is NonNullable<typeof p> => Boolean(p));

    return (
      <>
        <section className="page-hero">
          <div className="container">
            <p style={{ fontSize: 16, marginBottom: 12 }}>
              {project.year} <span aria-hidden="true">•</span> {project.client}
            </p>
            <h1>{detail.title}</h1>
            <p>{project.tagline}</p>
            {detail.visitUrl && (
              <p style={{ marginTop: 16 }}>
                <a href={detail.visitUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                  {detail.visitLabel ?? "Visit Website"} ↗
                </a>
              </p>
            )}
          </div>
        </section>

        <section>
          <div className="container">
            <div className="hero-panel-video">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={detail.heroImage}
                alt={project.client}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div className="work-tags">
                {tags.slice(0, 2).map((t) => (
                  <span key={t} className="work-tag">{t}</span>
                ))}
                {tags.slice(2).map((t) => (
                  <span key={t} className="work-tag work-tag-desktop">{t}</span>
                ))}
                {overflow && <span className="work-tag work-tag-overflow">{overflow}</span>}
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
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.img} alt={m.name} width={48} height={48} style={{ borderRadius: "50%", objectFit: "cover" }} loading="lazy" />
                  <span>{m.name}</span>
                </span>
              ))}
            </div>
            {detail.sections[0] && <p>{detail.sections[0].text}</p>}
            <div className="case-stats" style={{ display: "flex", gap: 48, flexWrap: "wrap", marginTop: 32 }}>
              <div className="case-stat"><span className="stat-label">Client</span><span className="stat-value">{detail.client}</span></div>
              <div className="case-stat"><span className="stat-label">Industry</span><span className="stat-value">{detail.industry}</span></div>
              <div className="case-stat"><span className="stat-label">Duration</span><span className="stat-value">{detail.duration}</span></div>
            </div>
            {detail.sections[0]?.images && (
              <div className="case-gallery" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 32 }}>
                {detail.sections[0].images.map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={src} alt="" loading="lazy" style={{ width: "100%", borderRadius: 12 }} />
                ))}
              </div>
            )}
            {detail.vimeo && (
              <div className="hero-panel-video" style={{ marginTop: 32 }}>
                <iframe
                  src={`https://player.vimeo.com/video/${detail.vimeo}?autoplay=1&loop=1&autopause=0&mute=1&controls=0&background=1`}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                  allow="autoplay; fullscreen"
                  title={`${project.client} video`}
                />
              </div>
            )}
            {detail.sections.slice(1).map((s, i) => (
              <div key={i}>
                {s.label && (
                  <span className="section-label" style={{ marginTop: 48 }}>
                    <span className="dot" /> {s.label}
                  </span>
                )}
                {s.heading && <h2 style={{ fontSize: 32, marginTop: s.label ? 12 : 48 }}>{s.heading}</h2>}
                <p>{s.text}</p>
                {s.images && s.label === "Outcome" ? (
                  <OutcomeCarousel images={s.images} />
                ) : s.images ? (
                  <div className="case-gallery" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 24 }}>
                    {s.images.map((src) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={src} src={src} alt="" loading="lazy" style={{ width: "100%", borderRadius: 12 }} />
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            {detail.gallery && (
              <div className="case-gallery" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 32 }}>
                {detail.gallery.map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={src} alt="" loading="lazy" style={{ width: "100%", borderRadius: 12 }} />
                ))}
              </div>
            )}
          </div>
        </section>

        {moreProjects.length > 0 && (
          <section>
            <div className="container">
              <span className="section-label">
                <span className="dot" /> More good stuff
              </span>
              <h2 className="section-title">What next?</h2>
              <div style={{ marginTop: 16 }}>
                <a href="/work/" className="text-link" style={{ fontSize: 18, fontWeight: 700 }}>
                  Browse more Work →
                </a>
              </div>
              <div className="scroller" style={{ marginTop: 24 }}>
                {moreProjects.map((n) => (
                  <div key={n.slug} style={{ minWidth: 300, flex: "0 0 auto" }}>
                    <WorkCard project={n} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <CaseFooter />
        <CtaBand />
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
              {project.year} <span aria-hidden="true">•</span> {project.client}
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

      <CaseFooter />
      <CtaBand />
    </>
  );
}
