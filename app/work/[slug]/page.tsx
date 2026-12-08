import { notFound } from "next/navigation";
import WorkCard from "../../components/WorkCard";
import CtaBand from "../../components/CtaBand";
import { WORK_PROJECTS } from "../../data/site";
import { CASE_STUDIES } from "../../data/case-studies";

const ARCHIVE_SLUGS = Object.keys(CASE_STUDIES).filter(
  (s) => !WORK_PROJECTS.some((p) => p.slug === s)
);

export function generateStaticParams() {
  const slugs = new Set<string>(WORK_PROJECTS.map((p) => p.slug));
  for (const s of ARCHIVE_SLUGS) slugs.add(s);
  return [...slugs].map((slug) => ({ slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((p) => p.slug === slug);
  const study = CASE_STUDIES[slug];
  if (!project && !study) notFound();

  const title = study?.blocks?.[0]?.text ?? project!.tagline;
  const idx = WORK_PROJECTS.findIndex((p) => p.slug === slug);
  const next =
    idx >= 0 ? WORK_PROJECTS[(idx + 1) % WORK_PROJECTS.length] : null;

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
