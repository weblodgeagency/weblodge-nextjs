import CtaBand from "../components/CtaBand";
import GooeyButton from "../components/GooeyButton";
import { SERVICES } from "../data/site";

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";

const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION)}` },
];

export const metadata = {
  title: "Industry Sectors We Work In | MadeByShape",
  description:
    "MadeByShape work across a range of sectors within Branding and Web Design, for all different size of businesses.",
};

export default function SectorsPage() {
  const branding = SERVICES[0];
  const websites = SERVICES[1];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Sectors
          </span>
          <h1>Industry Sectors We Work In</h1>
          <p>
            Working with small business and startup brands in various industry
            sectors through to large global organisations, we can help create
            a new brand identity to wow your audience.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
            }}
          >
            <a href="/branding/" className="blog-card">
              <div className="blog-card-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={branding.image} alt="Branding" loading="lazy" />
              </div>
              <div className="blog-card-body">
                <h3>Branding</h3>
                <p>{branding.desc}</p>
              </div>
            </a>
            <a href="/web-design/" className="blog-card">
              <div className="blog-card-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={websites.image} alt="Web Design" loading="lazy" />
              </div>
              <div className="blog-card-body">
                <h3>Web Design</h3>
                <p>{websites.desc}</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="ai-section">
        <div className="container" style={{ paddingBottom: 96 }}>
          <h2>
            Don&apos;t believe the hype?
            <br />
            See what AI has to say about us
          </h2>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a key={l.name} className="btn btn-dark" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
          <div style={{ marginTop: 24 }}>
            <GooeyButton href="/project-planner/">
              Do you like what you&apos;ve seen so far? Start a project
            </GooeyButton>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
