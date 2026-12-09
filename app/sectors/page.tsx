import PhotoStrip from "../components/PhotoStrip";

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";

const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
];

export const metadata = {
  title: "Industry Sectors We Work In | MadeByShape",
  description:
    "MadeByShape work across a range of sectors within Branding and Web Design, for all different size of businesses.",
};

export default function SectorsPage() {
  return (
    <>
      <section className="page-hero sectors-hero">
        {/* Live /sectors/ hero (fresh live HTML + local render, 2026-12-09,
            1920x1000 and 1440x900): the H1 is "We work across a <br/>
            range of sectors..." — an EXPLICIT break, 2 lines at both
            viewports — in Oldschool Grotesk 400, text-2-5xl (36px) base,
            md:text-7vw, lg:text-5vw (96px @1920, 72px @1440),
            leading-0.9, tracking-tight (-0.025em), lg:indent-32 (128px
            first-line indent at >=1024px). The hero padding is pt-20
            (80px) | lg:pt-32 (128px) | xl:pt-40 (160px) with pb-10 (40px)
            | lg:pb-16 (64px), and the eyebrow is ABSOLUTE at >=1024px
            (lg:top-3 lg:left-4 — 12px from the top of the hero content,
            aligned with the content's left edge), in flow below that
            (mb-3 = 12px). The replica's generic .page-hero h1
            (clamp 40px/6vw/88px, lh 1, weight 700, no indent, no break)
            rendered ONE line at 88px at 1920 with the H1 49px too high
            (y=111 vs live 160) — check 22 item 7. The scoped rules below
            reproduce live's scale, break, indent and hero spacing; the
            eyebrow goes absolute at >=1024px exactly as live (the
            .sectors-hero-inner wrapper is the positioning context, so
            its left edge follows the container's content edge even if
            the container padding changes). Weight stays 700: live's 400
            is in Oldschool Grotesk (a heavy grotesque the project does
            not copy); 700 in the replica's Space Grotesk display face
            is the established visual match used by every other passing
            hero. */}
        <style>{`
          section.page-hero.sectors-hero { padding: 80px 0 40px; }
          section.page-hero.sectors-hero h1 { font-size: 36px; line-height: 0.9; font-weight: 700; letter-spacing: -0.025em; text-indent: 0; margin: 0; }
          .sectors-hero-inner { position: relative; }
          .sectors-hero .section-label { margin-bottom: 12px; }
          @media (min-width: 768px) { section.page-hero.sectors-hero h1 { font-size: 7vw; } }
          @media (min-width: 1024px) {
            section.page-hero.sectors-hero { padding: 128px 0 64px; }
            section.page-hero.sectors-hero h1 { font-size: 5vw; text-indent: 128px; }
            .sectors-hero .section-label { position: absolute; top: 12px; left: 0; margin-bottom: 0; }
            /* Live cards geometry (fresh live render, 2026-12-09): the
               cards sit directly below the hero — H1 bottom + 64px (the
               hero's own pb-16), i.e. cards top y=397 @1920 and y=354
               @1440 — and the gap below the cards to the PhotoStrip is
               160px @1920 / 128px @1440 (live column mb-16 64px + outer
               pb-16 64px @<1450 / pb-24 96px @>=1450). The replica's
               generic section padding (96px top) put the cards 96px too
               low and the strip gap 64/32px short. Scoped to >=1024px
               (the measured range); mobile keeps the prior spacing. */
            section.sectors-cards { padding-top: 0; padding-bottom: 128px; }
          }
          @media (min-width: 1280px) { section.page-hero.sectors-hero { padding-top: 160px; } }
          @media (min-width: 1450px) { section.sectors-cards { padding-bottom: 160px; } }
        `}</style>
        <div className="container">
          <div className="sectors-hero-inner">
            <span className="section-label">
              <span className="dot" /> Sectors
            </span>
            <h1>
              We work across a <br />
              range of sectors...
            </h1>
          </div>
        </div>
      </section>

      <section className="sectors-cards">
        <div className="container">
          {/* Live sector cards: the H2 sits in a tab at the TOP-LEFT of the
              image; the description and the green arrow button are overlaid
              on the BOTTOM of the (darkened) image. Live grid (fresh live
              render, 2026-12-09): two 50% columns with a 32px gutter —
              cards 768x432 @1920 and 640x360 @1440 (16:9). */}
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
              gap: 32,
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
                    Whether it's bespoke website solutions built in Craft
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


      <PhotoStrip />

      <section className="ai-section">
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="ai-eyebrow">Don't believe the hype?</span>
          <h1>See what AI has<br /> to say about us</h1>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a key={l.name} className="btn btn-dark" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
