import { notFound } from "next/navigation";
import CtaBand from "../../components/CtaBand";
import PhotoStrip from "../../components/PhotoStrip";
import WorkTogetherMarquee from "../../components/WorkTogetherMarquee";
import BlogIndex from "../BlogIndex";
import { BLOG_POSTS } from "../../data/blog-posts";
import { BLOG_NEWER } from "../../data/blog-newer";
import { BLOG_NEWER_2 } from "../../data/blog-newer-2";
import { BLOG_PAGE_POSTS } from "../../data/blog-pages";
import { BLOG_POST_META } from "../../data/blog-post-meta";
import { BLOG_INDEX_POSTS } from "../../data/site";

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
            <h1>
              <span className="section-label">
                <span className="dot" /> The Blog
              </span>
            </h1>
          </div>
        </section>

        <section>
          <div className="container" style={{ paddingBottom: 96 }}>
            <BlogIndex posts={posts} page={n} />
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

  const post = ALL_POSTS[slug];
  if (!post) notFound();

  const meta = BLOG_POST_META[slug];
  const body = post.blocks.filter((b) => b.tag !== "h1");
  const readTime = READ_TIMES[slug];

  // Hero photo: the live post's hero image; when the live hero could not be
  // isolated, fall back to the post's blog-index image (the same image the
  // live card uses).
  const indexImage =
    BLOG_INDEX_POSTS.find((p) => p.slug === slug)?.image ??
    Object.values(BLOG_PAGE_POSTS)
      .flat()
      .find((p) => p.slug === slug)?.image ??
    "";
  const heroImage = meta?.heroImage ?? indexImage;

  // Inline article images, interleaved through the body (after every 3rd
  // paragraph), like the live post pages.
  const inlineImages = meta?.inlineImages ?? [];
  const bodyWithImages: React.ReactNode[] = [];
  let imgIdx = 0;
  let pCount = 0;
  body.forEach((b, i) => {
    if (b.tag === "h2" || b.tag === "h3") {
      bodyWithImages.push(
        <h2 key={i} style={{ fontSize: 32, marginTop: 48 }}>
          {b.text}
        </h2>
      );
    } else {
      pCount += 1;
      bodyWithImages.push(<p key={i}>{b.text}</p>);
      if (pCount % 3 === 0 && imgIdx < inlineImages.length) {
        const src = inlineImages[imgIdx];
        imgIdx += 1;
        bodyWithImages.push(
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={`img-${i}`}
            src={src}
            alt=""
            loading="lazy"
            style={{ width: "100%", borderRadius: 16, marginTop: 32 }}
          />
        );
      }
    }
  });

  // Related articles: the live post's own related slugs where we have the
  // post locally, otherwise the most recent other posts from the index.
  const allSlugs = Object.keys(ALL_POSTS);
  const liveRelated = (meta?.related ?? []).filter((s) => ALL_POSTS[s] && s !== slug);
  const fallbackRelated = allSlugs.filter((s) => s !== slug).slice(0, 4);
  const relatedSlugs = (liveRelated.length > 0 ? liveRelated : fallbackRelated).slice(0, 4);
  const relatedPosts = relatedSlugs
    .map((s) => {
      const p = ALL_POSTS[s];
      const img =
        BLOG_INDEX_POSTS.find((x) => x.slug === s)?.image ??
        Object.values(BLOG_PAGE_POSTS)
          .flat()
          .find((x) => x.slug === s)?.image ??
        BLOG_POST_META[s]?.heroImage ??
        "";
      return p ? { slug: s, title: p.title, image: img, readTime: READ_TIMES[s] ?? "" } : null;
    })
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const postUrl = `https://madebyshape.co.uk/web-design-blog/${slug}/`;
  const shareLinks = [
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(postUrl)}&title=${encodeURIComponent(post.title)}`,
    },
    {
      name: "X",
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(postUrl)}&text=${encodeURIComponent(post.title)}`,
    },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`,
    },
  ];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div style={{ display: "flex", gap: 48, flexWrap: "wrap", alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 420px" }}>
              {readTime && (
                <span className="section-label">
                  <span className="dot" /> {readTime}
                </span>
              )}
              <h1>{post.title}</h1>
              {post.updated && <p>Updated on {post.updated}</p>}
              {meta?.author && (
                <div className="testimonial-author" style={{ marginTop: 24 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={meta.authorImg}
                    alt={meta.author}
                    loading="lazy"
                    style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover" }}
                  />
                  <div>
                    <span style={{ fontSize: 12, color: "var(--muted)" }}>Written by</span>
                    <strong style={{ display: "block" }}>{meta.author}</strong>
                    <span style={{ fontSize: 13, color: "var(--muted)" }}>{meta.authorRole}</span>
                  </div>
                </div>
              )}
            </div>
            {heroImage && (
              <div style={{ flex: "1 1 320px", borderRadius: 24, overflow: "hidden" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroImage}
                  alt={post.title}
                  loading="eager"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          {meta?.bannerYears != null && (
            <div
              style={{
                display: "inline-flex",
                borderRadius: 999,
                background: "var(--panel)",
                padding: "6px 16px",
                marginBottom: 32,
                fontSize: 14,
              }}
            >
              Caution! This article is {meta.bannerYears} years old, and our
              opinions may have changed.
            </div>
          )}
          {bodyWithImages}
          {meta?.author && (
            <div
              className="testimonial-author"
              style={{ marginTop: 48, padding: 24, background: "var(--panel)", borderRadius: 16 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={meta.authorImg}
                alt={meta.author}
                loading="lazy"
                style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover" }}
              />
              <div>
                <span style={{ fontSize: 12, color: "var(--muted)" }}>Written by</span>
                <strong style={{ display: "block" }}>{meta.author}</strong>
                <span style={{ fontSize: 13, color: "var(--muted)" }}>{meta.authorRole}</span>
              </div>
            </div>
          )}
          <div style={{ marginTop: 32 }}>
            <span style={{ fontSize: 14, color: "var(--muted)" }}>Share</span>
            <div style={{ display: "flex", gap: 12, marginTop: 8, flexWrap: "wrap" }}>
              {shareLinks.map((l) => (
                <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  {l.name}
                </a>
              ))}
            </div>
          </div>
          <p style={{ marginTop: 32 }}>
            <a href="/web-design-blog/">← Back to the blog</a>
          </p>
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section>
          <div className="container">
            <span className="section-label">
              <span className="dot" /> The Blog
            </span>
            <h2 className="section-title">Related Articles</h2>
            <div style={{ marginBottom: 24 }}>
              <a href="/web-design-blog/" className="btn btn-primary">
                View our Blog
              </a>
            </div>
            <div className="scroller">
              {relatedPosts.map((p) => (
                <a
                  key={p.slug}
                  href={`/web-design-blog/${p.slug}/`}
                  className="blog-card"
                  style={{ minWidth: 320, flex: "0 0 auto", textDecoration: "none", color: "inherit" }}
                >
                  {p.image ? (
                    <div className="blog-card-media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="blog-card-photo" src={p.image} alt="" loading="lazy" />
                    </div>
                  ) : (
                    <div className="blog-thumb" />
                  )}
                  <div className="blog-card-body">
                    {p.readTime && <div className="blog-card-read">{p.readTime}</div>}
                    <h3>{p.title}</h3>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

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
