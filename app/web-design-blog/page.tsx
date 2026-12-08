import CtaBand from "../components/CtaBand";
import GooeyButton from "../components/GooeyButton";
import BlogIndex from "./BlogIndex";
import { BLOG_INDEX_POSTS } from "../data/site";
import { PHOTO_STRIP_6 } from "../data/team";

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
  title: "Web Design Blog | MadeByShape",
  description:
    "News, views and digital insights around the topics of Branding, Web Design and Digital Agency from MadeByShape, a Brand and Web Agency in Manchester, UK.",
};

export default function BlogIndexPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Web Design Blog
          </span>
          <h1>The Blog</h1>
          <p>
            News, views and digital insights around the topics of Branding,
            Web Design and Digital Agency from MadeByShape, a Brand and Web
            Agency in Manchester, UK.
          </p>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <BlogIndex posts={BLOG_INDEX_POSTS} page={1} />
        </div>
      </section>

      {/* 6-photo strip, like the live blog index (after pagination). */}
      <section>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: 12,
            }}
          >
            {PHOTO_STRIP_6.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt="" loading="lazy" style={{ width: "100%", borderRadius: 12 }} />
            ))}
          </div>
        </div>
      </section>

      <section className="ai-section">
        <div className="container">
          <span className="ai-eyebrow">Don&apos;t believe the hype?</span>
          <h2>See what AI has to say about us</h2>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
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
