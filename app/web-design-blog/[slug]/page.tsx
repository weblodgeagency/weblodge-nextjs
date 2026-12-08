import { notFound } from "next/navigation";
import CtaBand from "../../components/CtaBand";
import BlogIndex from "../BlogIndex";
import { BLOG_POSTS } from "../../data/blog-posts";
import { BLOG_NEWER } from "../../data/blog-newer";
import { BLOG_NEWER_2 } from "../../data/blog-newer-2";
import { BLOG_PAGE_POSTS } from "../../data/blog-pages";
import { BLOG_INDEX_POSTS } from "../../data/site";
import { PHOTO_STRIP_6 } from "../../data/team";

// Read time per post slug, from the live blog index data (the live post
// page hero shows the read time as its eyebrow, e.g. "10 min read").
const READ_TIMES: Record<string, string> = {};
for (const p of BLOG_INDEX_POSTS) {
  if (p.readTime) READ_TIMES[p.slug] = p.readTime;
}
for (const posts of Object.values(BLOG_PAGE_POSTS)) {
  for (const p of posts) {
    if (p.readTime) READ_TIMES[p.slug] = p.readTime;
  }
}

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION)}` },
];

type Post = {
  title: string;
  updated?: string;
  author?: string;
  blocks: { tag: string; text: string }[];
};

const ALL_POSTS: Record<string, Post> = {
  ...BLOG_POSTS,
  ...BLOG_NEWER,
  ...BLOG_NEWER_2,
};

export function generateStaticParams() {
  const slugs = Object.keys(ALL_POSTS).map((slug) => ({ slug }));
  // Blog index pagination: /web-design-blog/p2/ … /p27/ (the live site's
  // index pages; partial dynamic segments like p[page] are not supported
  // by Next.js, so the pN slugs are served from this [slug] route).
  for (const n of Object.keys(BLOG_PAGE_POSTS)) slugs.push({ slug: `p${n}` });
  return slugs;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pageMatch = /^p(\d+)$/.exec(slug);
  if (pageMatch && BLOG_PAGE_POSTS[Number(pageMatch[1])]) {
    return {
      title: `Web Design Blog — Page ${pageMatch[1]} | MadeByShape`,
      description:
        "News, views and digital insights around the topics of Branding, Web Design and Digital Agency from MadeByShape, a Brand and Web Agency in Manchester, UK.",
    };
  }
  const post = ALL_POSTS[slug];
  return {
    title: post ? `${post.title} | MadeByShape` : "Web Design Blog | MadeByShape",
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Blog index pagination pages p2–p27.
  const pageMatch = /^p(\d+)$/.exec(slug);
  if (pageMatch) {
    const n = Number(pageMatch[1]);
    const posts = BLOG_PAGE_POSTS[n];
    if (!posts) notFound();
    return (
      <>
        <section className="page-hero">
          <div className="container">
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
            <BlogIndex posts={posts} page={n} />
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

  const post = ALL_POSTS[slug];
  if (!post) notFound();

  const body = post.blocks.filter((b) => b.tag !== "h1");

  return (
    <>
      <section className="page-hero">
        <div className="container">
          {READ_TIMES[slug] && (
            <span className="section-label">
              <span className="dot" /> {READ_TIMES[slug]}
            </span>
          )}
          <h1>{post.title}</h1>
          {post.updated && <p>Updated on {post.updated}</p>}
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          {body.map((b, i) =>
            b.tag === "h2" || b.tag === "h3" ? (
              <h2 key={i} style={{ fontSize: 32, marginTop: 48 }}>
                {b.text}
              </h2>
            ) : (
              <p key={i}>{b.text}</p>
            )
          )}
          {post.author && (
            <p style={{ marginTop: 48 }}>
              <em>{post.author}</em>
            </p>
          )}
          <p style={{ marginTop: 32 }}>
            <a href="/web-design-blog/">← Back to the blog</a>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
