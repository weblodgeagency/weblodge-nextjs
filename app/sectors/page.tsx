import CtaBand from "../components/CtaBand";
import PhotoStrip from "../components/PhotoStrip";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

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
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Sectors
          </span>
          <h1>We work across a range of sectors…</h1>
          <p>
            Working with small business and startup brands in various industry
            sectors through to large global organisations, we can help create
            a new brand identity to wow your audience.
          </p>
          <p>
            Whether it&apos;s bespoke website solutions built in Craft CMS, or
            customised Shopify projects we have experience in a range of
            industry sectors.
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
            {/* Live sector cards: the H2 heading overlays the image with an
                arrow button; the description sits below the image. */}
            <a href="/branding/" className="sector-card">
              <div className="sector-card-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${CDN}/images/Sector-Image-Branding.jpg?w=320&h=213&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706021283&s=5560bec8e9aa1baae69959eb57ecbc09`}
                  alt="Sector Image Branding"
                  loading="lazy"
                />
                <div className="sector-card-overlay">
                  <h2>Branding</h2>
                  <span className="sector-card-arrow" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                      <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
                    </svg>
                  </span>
                </div>
              </div>
              <div className="sector-card-body">
                <p>
                  Working with small business and startup brands in various
                  industry sectors through to large global organisations, we
                  can help create a new brand identity to wow your audience.
                </p>
              </div>
            </a>
            <a href="/web-design/" className="sector-card">
              <div className="sector-card-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${CDN}/images/Sector-Image-Website.jpg?w=320&h=213&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706021280&s=701bc3b70813acd6729945fd3044be13`}
                  alt="Sector Image Website"
                  loading="lazy"
                />
                <div className="sector-card-overlay">
                  <h2>Web Design</h2>
                  <span className="sector-card-arrow" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                      <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
                    </svg>
                  </span>
                </div>
              </div>
              <div className="sector-card-body">
                <p>
                  Whether it&apos;s bespoke website solutions built in Craft
                  CMS, or customised Shopify projects we have experience in a
                  range of industry sectors.
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <WorkTogetherMarquee />

      <PhotoStrip />

      <section className="ai-section">
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="ai-eyebrow">Don&apos;t believe the hype?</span>
          <h1>See what AI has to say about us</h1>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a key={l.name} className="btn btn-dark" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
