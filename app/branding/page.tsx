import CtaBand from "../components/CtaBand";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";

export const metadata = {
  title: "Branding Agency Manchester | Brand Agency | MadeByShape",
  description:
    "Award-winning branding agency based in Manchester working with the likes of Gary Neville, and Sacha Lord.",
};

const FAQS = [
  {
    q: "Why use Shape for my Branding project?",
    a: "We create a brand that you're proud of and want to shout about. Branding isn't just about a logo, it's about creating a story with the correct visual impact, speaking with one voice that is consistent and coherent across all platforms, and designing for all applications.",
  },
  {
    q: "What separates Shape from other design agencies?",
    a: "We dig deep to understand who you are, what you offer, and who your audience is, looking to define problems and create effective solutions. We create brands with the correct tone of voice and visual impact that roll out across all different forms of advertising online and offline.",
  },
  {
    q: "How much does Branding cost?",
    a: "Unfortunately, we don't have set project prices. Every brief we work on has different requirements which alters the spec of the job. Once we've received the brief, we can give you an indication of the cost and timescale.",
  },
  {
    q: "What Branding Services do you offer?",
    a: "A whole variety of Branding services from research and strategy to brand design, brand guidelines, implementation, and many more — we can support the whole process through to launch and beyond.",
  },
  {
    q: "We have a limited budget, will you still work with us?",
    a: "Yes, if our visions align. Tell us what your budget is and we'll advise you on the best way to spend it.",
  },
];

export default function BrandingPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Branding
          </span>
          <h1>Branding Agency Manchester</h1>
          <p>
            We create a brand that you&apos;re proud of and want to shout
            about. Branding isn&apos;t just about a logo, it&apos;s about
            creating a story with the correct visual impact, speaking with one
            voice that is consistent and coherent across all platforms, and
            designing for all applications.
          </p>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <p className="sharing-text">
            We dig deep to understand who you are, what you offer, and who
            your audience is, looking to define problems and create effective
            solutions. We create brands with the correct tone of voice and
            visual impact that roll out across all different forms of
            advertising online and offline.
          </p>
          <p className="sharing-text">
            From research and strategy to brand design, brand guidelines,
            implementation, and many more, we can support the whole process
            through to launch and beyond.
          </p>
          <a className="btn btn-primary" href="/project-planner/">
            Start a branding project
          </a>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> FAQ
          </span>
          <h2 className="section-title">Branding questions, answered.</h2>
          <div className="faq-list">
            {FAQS.map((f) => (
              <div key={f.q} className="faq-item">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            More branding questions? See our{" "}
            <a href="/branding-faqs/">Branding FAQs</a>.
          </p>
        </div>
      </section>

      <WorkTogetherMarquee />

      <CtaBand />
    </>
  );
}
