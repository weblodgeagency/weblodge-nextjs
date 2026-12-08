import WorkCard from "../components/WorkCard";
import CtaBand from "../components/CtaBand";
import { WORK_PROJECTS, WORK_FILTERS } from "../data/site";
import { CASE_STUDIES } from "../data/case-studies";

const ARCHIVE_SLUGS = Object.keys(CASE_STUDIES).filter(
  (s) => !WORK_PROJECTS.some((p) => p.slug === s)
);

export const metadata = {
  title: "Web Design Portfolio | Work | MadeByShape",
  description:
    "Web Design, Web Development, Branding and SEO Portfolio from MadeByShape in Manchester. An award winning digital agency.",
};

export default function WorkPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Web Design Portfolio
          </span>
          <h1>Our Work</h1>
          <div className="work-filters">
            {WORK_FILTERS.map((f) => (
              <span
                key={f.label}
                className={`work-filter${f.label === "Explore all" ? " active" : ""}`}
              >
                {f.label} {f.count}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="work-grid">
            <div className="work-col-left">
              {WORK_PROJECTS.filter((_, i) => i % 2 === 0).map((p) => (
                <WorkCard key={p.slug} project={p} />
              ))}
            </div>
            <div className="work-col-right">
              {WORK_PROJECTS.filter((_, i) => i % 2 === 1).map((p) => (
                <WorkCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 64 }}>
          <span className="section-label">
            <span className="dot" /> Archive
          </span>
          <h2 className="section-title">From the archive</h2>
          <div className="faq-list">
            {ARCHIVE_SLUGS.map((slug) => {
              const study = CASE_STUDIES[slug];
              const name = study.title.replace(" | MadeByShape", "");
              return (
                <div key={slug} className="faq-item">
                  <h3>
                    <a href={`/work/${slug}/`}>{name}</a>
                  </h3>
                  <p>{study.blocks[0]?.text ?? ""}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="like">
        <div className="container">
          <h2>You&apos;re still here?!</h2>
          <p className="section-sub" style={{ margin: "0 auto 32px" }}>
            You must really like us...
          </p>
          <a className="btn btn-dark" href="/contact/">
            Contact us
          </a>
        </div>
      </section>

      <section>
        <div className="container center" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> Coming soon
          </span>
          <h2 className="section-title">
            Sexy stuff we&apos;re working on right now
          </h2>
          <p className="section-sub">
            Shhhh... sneak previews, don&apos;t tell anyone
          </p>
          <a className="btn btn-primary" href="/project-planner/">
            Start your project
          </a>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
