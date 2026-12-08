import CtaBand from "../components/CtaBand";
import GooeyButton from "../components/GooeyButton";

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";

const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION)}` },
];

// The 6-photo strip from the live sectors page, in live order.
const PHOTO_STRIP = [
  `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-204.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011711&s=91407c70e950560795c76d21d0a0c1bc`,
  `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-202.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143474&s=6287da9827b1456800f83ab0af89d419`,
  `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-189.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143461&s=b388995734b9c3dc3eb7a85c1ae836af`,
  `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-45.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011948&s=01f1a1363e579fe5a60a4880176712f7`,
  `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-34.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143425&s=eb9064e7c492b57edae97bf204c20027`,
  `${CDN}/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-231.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143372&s=802e7c480c2cd22bec35271e02d4c91b`,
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
            <a href="/branding/" className="blog-card">
              <div className="blog-card-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${CDN}/images/Sector-Image-Branding.jpg?w=320&h=213&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706021283&s=5560bec8e9aa1baae69959eb57ecbc09`}
                  alt="Sector Image Branding"
                  loading="lazy"
                />
              </div>
              <div className="blog-card-body">
                <h3>Branding</h3>
                <p>
                  Working with small business and startup brands in various
                  industry sectors through to large global organisations, we
                  can help create a new brand identity to wow your audience.
                </p>
              </div>
            </a>
            <a href="/web-design/" className="blog-card">
              <div className="blog-card-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${CDN}/images/Sector-Image-Website.jpg?w=320&h=213&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706021280&s=701bc3b70813acd6729945fd3044be13`}
                  alt="Sector Image Website"
                  loading="lazy"
                />
              </div>
              <div className="blog-card-body">
                <h3>Web Design</h3>
                <p>
                  Whether it&apos;s bespoke website solutions built in Craft
                  CMS, or customised Shopify projects we have experience in a
                  range of industry sectors.
                </p>
              </div>
            </a>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: 12,
              marginTop: 40,
            }}
          >
            {PHOTO_STRIP.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt="" loading="lazy" style={{ width: "100%", borderRadius: 12 }} />
            ))}
          </div>

          <div style={{ marginTop: 40 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${CDN}/images/Google-Review-Badge-White.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730706461&s=e43683f309f37723bac836d7b338a1e3`}
              alt="Google Review Badge White"
              loading="lazy"
              style={{ maxWidth: 220 }}
            />
          </div>
        </div>
      </section>

      <section className="ai-section">
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="ai-eyebrow">Don&apos;t believe the hype?</span>
          <h2>See what AI has to say about us</h2>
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
