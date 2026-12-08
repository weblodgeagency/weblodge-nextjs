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
        </div>
      </section>

      <section>
        <div className="container">
          {/* Live sector cards: the H2 sits in a tab at the TOP-LEFT of the
              image; the description and the green arrow button are overlaid
              on the BOTTOM of the (darkened) image. */}
          <style>{`
            .sector-card-live { display: block; text-decoration: none; color: #fff; }
            .sector-card-live-media { position: relative; background: #000; border-radius: 24px; border-top-left-radius: 0; overflow: hidden; aspect-ratio: 16 / 9; min-height: 320px; }
            .sector-card-live-media > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.3; transition: transform 0.5s ease; }
            .sector-card-live:hover .sector-card-live-media > img { transform: scale(1.05) translateY(-8px); }
            .sector-card-live-tab { position: absolute; top: 0; left: 0; z-index: 10; display: inline-flex; background: var(--bg); padding: 0 32px 16px 0; border-bottom-right-radius: 24px; }
            .sector-card-live-tab h2 { margin: 0; font-size: clamp(24px, 2.5vw, 36px); line-height: 1.1; letter-spacing: -0.02em; font-weight: 700; color: var(--text); }
            .sector-card-live-tab svg { position: absolute; width: 40px; height: 40px; fill: var(--bg); }
            .sector-card-live-bottom { position: absolute; bottom: 0; left: 0; z-index: 10; width: 100%; display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; padding: 20px; }
            @media (min-width: 1024px) { .sector-card-live-bottom { padding: 32px; } }
            .sector-card-live-bottom p { margin: 0; font-size: 16px; line-height: 1.5; color: #fff; max-width: 32rem; font-weight: 300; }
            .sector-card-live-arrow { flex-shrink: 0; width: 48px; height: 48px; border-radius: 50%; background: var(--lime); color: var(--text); align-items: center; justify-content: center; }
            .sector-card-live-arrow-top { position: absolute; top: 20px; right: 20px; z-index: 10; display: inline-flex; }
            .sector-card-live-arrow-bottom { display: none; }
            @media (min-width: 1280px) { .sector-card-live-arrow-top { display: none; } .sector-card-live-arrow-bottom { display: inline-flex; } }
          `}</style>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
            }}
          >
            <a href="/branding/" className="sector-card-live">
              <div className="sector-card-live-media">
                <div className="sector-card-live-tab">
                  <svg viewBox="0 0 100 100" aria-hidden="true" style={{ bottom: -1, left: -1, transform: "translateY(100%)" }}>
                    <path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" />
                  </svg>
                  <svg viewBox="0 0 100 100" aria-hidden="true" style={{ top: -1, right: -1, transform: "translateX(100%)" }}>
                    <path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" />
                  </svg>
                  <h2>Branding</h2>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${CDN}/images/Sector-Image-Branding.jpg?w=320&h=213&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706021283&s=5560bec8e9aa1baae69959eb57ecbc09`}
                  alt="Sector Image Branding"
                  loading="lazy"
                />
                <span className="sector-card-live-arrow sector-card-live-arrow-top" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                    <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
                  </svg>
                </span>
                <div className="sector-card-live-bottom">
                  <p>
                    Working with small business and startup brands in various
                    industry sectors through to large global organisations, we
                    can help create a new brand identity to wow your audience.
                  </p>
                  <span className="sector-card-live-arrow sector-card-live-arrow-bottom" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                      <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
                    </svg>
                  </span>
                </div>
              </div>
            </a>
            <a href="/web-design/" className="sector-card-live">
              <div className="sector-card-live-media">
                <div className="sector-card-live-tab">
                  <svg viewBox="0 0 100 100" aria-hidden="true" style={{ bottom: -1, left: -1, transform: "translateY(100%)" }}>
                    <path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" />
                  </svg>
                  <svg viewBox="0 0 100 100" aria-hidden="true" style={{ top: -1, right: -1, transform: "translateX(100%)" }}>
                    <path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" />
                  </svg>
                  <h2>Web Design</h2>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${CDN}/images/Sector-Image-Website.jpg?w=320&h=213&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706021280&s=701bc3b70813acd6729945fd3044be13`}
                  alt="Sector Image Website"
                  loading="lazy"
                />
                <span className="sector-card-live-arrow sector-card-live-arrow-top" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                    <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
                  </svg>
                </span>
                <div className="sector-card-live-bottom">
                  <p>
                    Whether it&apos;s bespoke website solutions built in Craft
                    CMS, or customised Shopify projects we have experience in a
                    range of industry sectors.
                  </p>
                  <span className="sector-card-live-arrow sector-card-live-arrow-bottom" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                      <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
                    </svg>
                  </span>
                </div>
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
