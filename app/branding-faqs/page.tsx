import CtaBand from "../components/CtaBand";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";

export const metadata = {
  title: "Frequently Asked Branding Questions | MadeByShape",
  description:
    "A specialised Branding Agency in Manchester creating bespoke brands for clients all over the world. Let's answer your branding questions.",
};

const GENERAL = [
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
];

const BRANDING_QUESTIONS = [
  {
    q: "What Branding Services do you offer?",
    a: "A whole variety of Branding services from research and strategy to brand design, brand guidelines, implementation, and many more — we can support the whole process through to launch and beyond.",
  },
  {
    q: "We have a limited budget, will you still work with us?",
    a: "Yes, if our visions align. Tell us what your budget is and we'll advise you on the best way to spend it.",
  },
  {
    q: "Do you work with start-ups as well as global brands?",
    a: "Yes — we work with a range of clients, from start-up brands to large global organisations such as the NHS and Blackberry.",
  },
];

export default function BrandingFaqPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Branding FAQs
          </span>
          <h1>Frequently Asked Branding Questions</h1>
          <p>
            A specialised Branding Agency in Manchester creating bespoke
            brands for clients all over the world. Let&apos;s answer your
            branding questions.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">General</h2>
          <div className="faq-list">
            {GENERAL.map((f) => (
              <div key={f.q} className="faq-item">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <h2 className="section-title">Branding Questions</h2>
          <div className="faq-list">
            {BRANDING_QUESTIONS.map((f) => (
              <div key={f.q} className="faq-item">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            More about branding: <a href="/branding/">Our branding service</a>
          </p>
        </div>
      </section>

      <WorkTogetherMarquee />

      <CtaBand />
    </>
  );
}
