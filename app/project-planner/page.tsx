import PlannerForm from "./PlannerForm";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";

export const metadata = {
  title: "Project Planner | MadeByShape",
  description:
    "Tell us about your project — MadeByShape's project planner. The more info you can provide, the more accurate the quotation will be.",
};

export default function ProjectPlannerPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Project Planner
          </span>
          <h1>Start your project</h1>
          <p>
            We&apos;re a Creative &amp; Digital Agency who creates bespoke
            solutions for your brand. The more info you can provide, the more
            accurate the quotation will be.
          </p>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 48,
              alignItems: "start",
            }}
          >
            <div>
              <div className="hero-panel-video" style={{ position: "relative", paddingTop: "56.25%", overflow: "hidden", borderRadius: 24 }}>
                <iframe
                  src="https://player.vimeo.com/video/922839949?title=0&byline=0&portrait=0"
                  title="A cheeky intro from Andy, Co-Founder"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                />
              </div>
              <p style={{ marginTop: 16 }}>
                <strong>This should take about 2 minutes</strong>
              </p>
              <p>A cheeky intro from Andy, Co-Founder</p>
            </div>
            <div>
              <PlannerForm />
            </div>
          </div>
        </div>
      </section>

      <WorkTogetherMarquee />
    </>
  );
}
