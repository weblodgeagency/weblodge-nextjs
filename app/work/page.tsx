import WorkGrid from "./WorkGrid";
import CtaBand from "../components/CtaBand";
import PhotoStrip from "../components/PhotoStrip";
import WorkStrip from "../components/WorkStrip";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";
import AiSocialLinks from "../components/AiSocialLinks";
import { ARCHIVE_IMAGES } from "../data/site";

export const metadata = {
  title: "Web Design Portfolio | Work | MadeByShape",
  description:
    "Web Design, Web Development, Branding and SEO Portfolio from MadeByShape in Manchester. An award winning digital agency.",
};

export default function WorkPage() {
  return (
    <>
      {/* Live /work/ heading: the H1 is SMALL and sits INLINE with the
          category cloud — a dot + "Our Work" label (font-light text-sm /
          lg:text-base), absolutely positioned at the top-left of the
          filters row on desktop, above it on mobile — NOT a huge
          standalone heading. */}
      <div className="work-index-head">
        <h1 className="work-index-label">
          <span className="dot" aria-hidden="true" />
          Our Work
        </h1>
        <WorkGrid />
      </div>

      {/* Live /work order: ticker → 7-image work strip → studio photo
          strip → "Sexy stuff" → CTA band (no AI section on the /work
          page, as live). */}
      <WorkTogetherMarquee href="/project-planner/" />

      <WorkStrip />

      <PhotoStrip />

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

      {/* Live: five "MadeByShape" social links follow the page content
          (LinkedIn, X, GitHub, Instagram, Behance). The live /work page
          has no AI section, so they sit here above the CTA band. */}
      <div className="container">
        <AiSocialLinks />
      </div>

      <CtaBand />
    </>
  );
}
