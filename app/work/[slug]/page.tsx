import { notFound } from "next/navigation";
import WorkCard from "../../components/WorkCard";
import CtaBand from "../../components/CtaBand";
import { WORK_PROJECTS } from "../../data/site";
import { CASE_STUDIES } from "../../data/case-studies";
import { CASE_STUDIES_FEATURED } from "../../data/case-studies-featured";

const ARCHIVE_SLUGS = Object.keys(CASE_STUDIES).filter(
  (s) => !WORK_PROJECTS.some((p) => p.slug === s)
);

export function generateStaticParams() {
  const slugs = new Set<string>(WORK_PROJECTS.map((p) => p.slug));
  for (const s of ARCHIVE_SLUGS) slugs.add(s);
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

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((p) => p.slug === slug);
  const detail = CASE_STUDIES_FEATURED[slug];
  const study = CASE_STUDIES[slug];
  if (!project && !study && !detail) notFound();

  const idx = WORK_PROJECTS.findIndex((p) => p.slug === slug);
  const nextTiles =
    idx >= 0
      ? [WORK_PROJECTS[(idx + 1) % WORK_PROJECTS.length], WORK_PROJECTS[(idx + 2) % WORK_PROJECTS.length]]
      : [];

  if (detail && project) {
    return (
      <>
        <section className="page-hero">
          <div className="container">
            <span className="section-label">
              <span className="dot" /> {project.client} · {project.year}
            </span>
            <h1>{detail.title}</h1>
            <p>
              {project.services.join(" · ")} — {project.tagline}
            </p>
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
                {s.images && (
                  <div className="case-gallery" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 24 }}>
                    {s.images.map((src) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={src} src={src} alt="" loading="lazy" style={{ width: "100%", borderRadius: 12 }} />
                    ))}
                  </div>
                )}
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

        {nextTiles.length > 0 && (
          <section>
            <div className="container">
              <span className="section-label">
                <span className="dot" /> Next project
              </span>
              <div className="work-grid" style={{ marginTop: 24 }}>
                {nextTiles.map((n) => (
                  <WorkCard key={n.slug} project={n} />
                ))}
              </div>
            </div>
          </section>
        )}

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
            <span className="section-label">
              <span className="dot" /> {project.client} · {project.year}
            </span>
          )}
          <h1>{title}</h1>
          {project && (
            <p>
              {project.services.join(" · ")} — {project.tagline}
            </p>
          )}
        </div>
      </section>

      {project?.media && (
        <section>
          <div className="container">
            <div className="hero-panel-video">
              {project.media.type === "video" ? (
                <video src={project.media.src} autoPlay muted loop playsInline />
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

      <CtaBand />
    </>
  );
}
