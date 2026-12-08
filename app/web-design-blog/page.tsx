import CtaBand from "../components/CtaBand";
import PhotoStrip from "../components/PhotoStrip";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";
import BlogIndex from "./BlogIndex";
import { BLOG_INDEX_POSTS } from "../data/site";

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
      {/* Live blog header: only the small "• The Blog" eyebrow as the H1;
          the large category words are rendered by BlogIndex below. No intro
          paragraph on the live page. */}
      <section className="page-hero">
        <div className="container">
          <h1>
            <span className="section-label">
              <span className="dot" /> The Blog
            </span>
          </h1>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <BlogIndex posts={BLOG_INDEX_POSTS} page={1} />
        </div>
      </section>

      <WorkTogetherMarquee />

      <PhotoStrip />

      <section className="ai-section">
        <div className="container">
          <span className="ai-eyebrow">Don&apos;t believe the hype?</span>
          <h1>See what AI has to say about us</h1>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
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
