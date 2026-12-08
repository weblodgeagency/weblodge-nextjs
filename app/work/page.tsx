import WorkGrid from "./WorkGrid";
import WorkStrip from "../components/WorkStrip";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";
import AiSocialLinks from "../components/AiSocialLinks";
import { WORK_PROJECTS } from "../data/site";

// Round 17: the Gary Neville card is the first card on /work/ — its video
// and poster are preloaded so the card's first frame is available at
// first paint instead of a blank grey box (see GaryCard in WorkGrid).
const GARY_MEDIA = WORK_PROJECTS.find((p) => p.slug === "gary-neville")?.media;

export const metadata = {
  title: "Web Design Portfolio | Work | MadeByShape",
  description:
    "Web Design, Web Development, Branding and SEO Portfolio from MadeByShape in Manchester. An award winning digital agency.",
};

export default function WorkPage() {
  return (
    <>
      {GARY_MEDIA?.src && (
        <link rel="preload" as="video" href={GARY_MEDIA.src} fetchPriority="high" />
      )}
      {GARY_MEDIA?.poster && (
        <link rel="preload" as="image" href={GARY_MEDIA.poster} fetchPriority="high" />
      )}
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

      {/* Live /work order: ticker → 7-image work strip → "Sexy stuff"
          heading + sub + button with NO photos (the 6 studio photos and
          the 7 sneak-preview images are NOT in the live /work markup). */}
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

      {/* Live: five "MadeByShape" social links follow the page content
          (LinkedIn, X, GitHub, Instagram, Behance). The live /work page
          has no AI section, so they sit here above the CTA band. */}
      <div className="container">
        <AiSocialLinks />
      </div>

    </>
  );
}
