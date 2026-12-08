import WorkGrid from "./WorkGrid";
import CtaBand from "../components/CtaBand";
import { ARCHIVE_IMAGES } from "../data/site";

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
        </div>
      </section>

      <WorkGrid />

      <section>
        <div className="container center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://made-byshape.transforms.svdcdn.com/production/uploads/images/Google-Review-Badge-White.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730706461&s=e43683f309f37723bac836d7b338a1e3"
            alt="Google Review Badge White"
            loading="lazy"
            style={{ maxWidth: 220 }}
          />
        </div>
      </section>

      <section>
        <div className="container center" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> Sexy stuff we&apos;re working on right now
          </span>
          <h2 className="section-title">
            Sexy stuff we&apos;re working on right now
          </h2>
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

      <CtaBand />
    </>
  );
}
