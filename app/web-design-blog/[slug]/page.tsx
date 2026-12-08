import { notFound } from "next/navigation";
import AiSocialLinks from "../../components/AiSocialLinks";
import PhotoStrip from "../../components/PhotoStrip";
import BlogIndex from "../BlogIndex";
import { BLOG_POSTS } from "../../data/blog-posts";
import { BLOG_NEWER } from "../../data/blog-newer";
import { BLOG_NEWER_2 } from "../../data/blog-newer-2";
import { BLOG_PAGE_POSTS } from "../../data/blog-pages";
import { BLOG_POST_META, AUTHOR_BIOS, blogImageAlt, blogAvatarAlt } from "../../data/blog-post-meta";
import { BLOG_POST_BODIES, type BlogPostBlock } from "../../data/blog-post-bodies";
import { BLOG_INDEX_POSTS, HOME_BLOG_POSTS, RELATED_EXCERPTS } from "../../data/site";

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

// Live homepage excerpts for the "You might also like" cards.
const HOME_EXCERPTS: Record<string, string> = {};
for (const p of HOME_BLOG_POSTS) {
  if (p.excerpt) HOME_EXCERPTS[p.slug] = p.excerpt;
}

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION)}` },
];


// The live byline is a link to the author's /about/ page, e.g.
// https://madebyshape.co.uk/about/andy-golpys/ and
// https://madebyshape.co.uk/about/mike-ashurst/ (both verified live;
// the other authors follow the same first-last slug pattern).
function authorHref(author: string): string {
  const slug = author.trim().toLowerCase().replace(/\s+/g, "-");
  return `https://madebyshape.co.uk/about/${slug}/`;
}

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

// Escape plain text for the legacy-blocks fallback (the full bodies in
// blog-post-bodies.ts already carry safe inline HTML).
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

// Excerpt for a related card: the live excerpt override where we have one,
// then the live homepage excerpt, otherwise the post's own first paragraph,
// trimmed.
function relatedExcerpt(slug: string): string {
  if (RELATED_EXCERPTS[slug]) return RELATED_EXCERPTS[slug];
  if (HOME_EXCERPTS[slug]) return HOME_EXCERPTS[slug];
  const blocks = BLOG_POST_BODIES[slug];
  const firstP = blocks?.find((b) => b.tag === "p");
  if (!firstP || firstP.tag !== "p") return "";
  const text = stripTags(firstP.html);
  return text.length > 160 ? `${text.slice(0, 157).trimEnd()}…` : text;
}

function renderBlock(b: BlogPostBlock, i: number) {
  switch (b.tag) {
    case "h2":
      return (
        <h2
          key={i}
          style={{ fontSize: 32, marginTop: 48 }}
          dangerouslySetInnerHTML={{ __html: b.html }}
        />
      );
    case "h3":
      return (
        <h3
          key={i}
          style={{ fontSize: 26, marginTop: 40 }}
          dangerouslySetInnerHTML={{ __html: b.html }}
        />
      );
    case "h4":
      return (
        <h4
          key={i}
          style={{ fontSize: 20, marginTop: 32 }}
          dangerouslySetInnerHTML={{ __html: b.html }}
        />
      );
    case "p":
      return <p key={i} dangerouslySetInnerHTML={{ __html: b.html }} />;
    case "blockquote":
      return (
        <blockquote
          key={i}
          style={{
            fontSize: 22,
            lineHeight: 1.5,
            margin: "32px 0",
            paddingLeft: 24,
            borderLeft: "4px solid var(--border)",
            color: "var(--muted)",
          }}
          dangerouslySetInnerHTML={{ __html: b.html }}
        />
      );
    case "ul":
      return (
        <ul key={i} style={{ paddingLeft: 24, margin: "16px 0 24px" }}>
          {b.items.map((item, j) => (
            <li
              key={j}
              style={{ marginBottom: 8 }}
              dangerouslySetInnerHTML={{ __html: item }}
            />
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={i} style={{ paddingLeft: 24, margin: "16px 0 24px" }}>
          {b.items.map((item, j) => (
            <li
              key={j}
              style={{ marginBottom: 8 }}
              dangerouslySetInnerHTML={{ __html: item }}
            />
          ))}
        </ol>
      );
    case "img":
      return (
        <figure key={i} style={{ margin: "32px 0 0" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={b.src}
            srcSet={b.srcset}
            sizes="100vw"
            alt={b.alt}
            loading="lazy"
            style={{ width: "100%", borderRadius: 16, display: "block" }}
          />
          {b.caption && (
            <figcaption style={{ fontSize: 14, color: "var(--muted)", marginTop: 8 }}>
              {b.caption}
            </figcaption>
          )}
        </figure>
      );
    case "video":
      return (
        // eslint-disable-next-line jsx-a11y/media-has-caption
        <video
          key={i}
          src={b.src}
          poster={b.poster}
          controls
          loop
          muted
          playsInline
          preload="metadata"
          style={{ width: "100%", borderRadius: 16, marginTop: 32, display: "block" }}
        />
      );
    case "iframe":
      return (
        <div
          key={i}
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "16 / 9",
            marginTop: 32,
            borderRadius: 16,
            overflow: "hidden",
          }}
        >
          <iframe
            src={b.src}
            title={b.title ?? "Embedded video"}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }}
          />
        </div>
      );
    case "table":
      return (
        <div key={i} className="post-table" style={{ overflowX: "auto", marginTop: 32 }}>
          <div dangerouslySetInnerHTML={{ __html: b.html }} />
        </div>
      );
    default:
      return null;
  }
}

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
        {/* Same header fix as the page-1 index: reset the H1's font metrics
            (see app/web-design-blog/page.tsx) and keep the eyebrow tight
            against the large category words below. */}
        <section className="page-hero" style={{ paddingBottom: 0 }}>
          <div className="container">
            <h1 style={{ fontSize: 15, lineHeight: 1.4, margin: "0 0 8px" }}>
              <span className="section-label" style={{ marginBottom: 0 }}>
                <span className="dot" /> The Blog
              </span>
            </h1>
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="container" style={{ paddingBottom: 96 }}>
            <BlogIndex posts={posts} page={n} />
          </div>
        </section>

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
            <AiSocialLinks />
          </div>
        </section>

      </>
    );
  }

  const post = ALL_POSTS[slug];
  if (!post) notFound();

  const meta = BLOG_POST_META[slug];
  const readTime = READ_TIMES[slug];

  // Full article body from the live post pages; fall back to the legacy
  // (truncated) blocks for any slug without a full body.
  const bodyBlocks: BlogPostBlock[] = BLOG_POST_BODIES[slug] ??
    post.blocks
      .filter((b) => b.tag !== "h1")
      .map((b) => ({
        tag: (b.tag === "h2" || b.tag === "h3" ? b.tag : "p") as "h2" | "h3" | "p",
        html: escapeHtml(b.text),
      }));
  const hasTable = bodyBlocks.some((b) => b.tag === "table");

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

  // Related articles: the live post's own related slugs where we have the
  // post locally, topped up to 6 with the most recent other posts.
  const allSlugs = Object.keys(ALL_POSTS);
  const liveRelated = (meta?.related ?? []).filter((s) => ALL_POSTS[s] && s !== slug);
  const relatedSlugs = [...liveRelated];
  const recentOrder = [
    ...BLOG_INDEX_POSTS.map((p) => p.slug),
    ...Object.values(BLOG_PAGE_POSTS)
      .flat()
      .map((p) => p.slug),
  ];
  const seen = new Set([slug, ...relatedSlugs]);
  for (const s of recentOrder) {
    if (relatedSlugs.length >= 6) break;
    if (!seen.has(s) && ALL_POSTS[s]) {
      relatedSlugs.push(s);
      seen.add(s);
    }
  }
  if (relatedSlugs.length < 6) {
    for (const s of allSlugs) {
      if (relatedSlugs.length >= 6) break;
      if (!seen.has(s)) {
        relatedSlugs.push(s);
        seen.add(s);
      }
    }
  }
  const relatedPosts = relatedSlugs
    .map((s) => {
      const p = ALL_POSTS[s];
      if (!p) return null;
      const img =
        BLOG_INDEX_POSTS.find((x) => x.slug === s)?.image ??
        Object.values(BLOG_PAGE_POSTS)
          .flat()
          .find((x) => x.slug === s)?.image ??
        BLOG_POST_META[s]?.heroImage ??
        "";
      const idx = BLOG_INDEX_POSTS.find((x) => x.slug === s);
      const pageEntry = Object.values(BLOG_PAGE_POSTS)
        .flat()
        .find((x) => x.slug === s);
      const authorMeta = BLOG_POST_META[s];
      return {
        slug: s,
        title: p.title,
        image: img,
        readTime: READ_TIMES[s] ?? "",
        excerpt: relatedExcerpt(s),
        author: authorMeta?.author ?? idx?.author ?? pageEntry?.author ?? "",
        authorImg: authorMeta?.authorImg ?? idx?.authorImg ?? pageEntry?.authorImg ?? "",
      };
    })
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const postUrl = `https://madebyshape.co.uk/web-design-blog/${slug}/`;
  const shareLinks = [
    {
      name: "Share on LinkedIn",
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(postUrl)}&title=${encodeURIComponent(post.title)}`,
    },
    {
      name: "Share on Twitter",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${post.title} - ${postUrl}`)}`,
    },
    {
      name: "Share on Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`,
    },
  ];

  return (
    <>
      {hasTable && (
        <style
          dangerouslySetInnerHTML={{
            __html:
              ".post-table table{width:100%;border-collapse:collapse}.post-table th,.post-table td{border:1px solid var(--border);padding:10px 14px;text-align:left;font-size:15px;vertical-align:top}.post-table th{background:var(--panel);font-weight:700}",
          }}
        />
      )}

      {/* Hero: the live post page's split layout — on desktop the photo is
          absolute on the right, full height, starting ~5/16 from the left,
          and the white title card on the left (7/16 wide) overlaps the
          photo's left edge; the byline sits below the card in the same
          left column. On mobile the photo is on top and the title card
          sits below it. */}
      <style
        dangerouslySetInnerHTML={{
          __html:
            ".post-hero{position:relative}.post-hero-inner{position:relative;display:flex;flex-wrap:wrap;justify-content:space-between}.post-hero-copy{position:relative;z-index:20;order:2;width:100%;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start}.post-hero-card{width:100%;background:transparent;border-radius:0 24px 24px 0;padding:16px 16px 0}.post-hero-byline{padding:24px 16px 0}.post-hero-photo{position:relative;order:1;width:100%;height:240px}.post-hero-photo-inner{position:relative;width:100%;height:100%;overflow:hidden;border-radius:16px;background:#f5f5f5}.post-hero-photo-inner img{width:100%;height:100%;object-fit:cover;display:block}@media (min-width:640px){.post-hero-photo{height:384px}}@media (min-width:768px){.post-hero-inner{min-height:560px}.post-hero-copy{order:1;width:43.75%}.post-hero-card{background:#fff;padding:40px 24px 40px 0;box-shadow:0 24px 48px rgba(0,0,0,0.08)}.post-hero-byline{padding:32px 0 0}.post-hero-photo{position:absolute;top:0;right:0;height:100%;order:2;padding-left:31.25%}.post-hero-photo-inner{border-radius:24px 0 0 24px}}",
        }}
      />
      <section className="page-hero post-hero">
        <div className="container">
          <div className="post-hero-inner">
            <div className="post-hero-copy">
              <div className="post-hero-card">
                {readTime && (
                  <span className="section-label" style={{ color: "#1a1b1e", marginBottom: 16 }}>
                    <span className="dot" /> {readTime}
                  </span>
                )}
                <h1
                  style={{
                    color: "#1a1b1e",
                    fontSize: "clamp(32px, 3.4vw, 56px)",
                    lineHeight: 1.05,
                    letterSpacing: "-0.025em",
                    fontWeight: 700,
                    margin: 0,
                  }}
                >
                  {post.title}
                </h1>
                {post.updated && (
                  <p style={{ color: "#5a5a5a", marginTop: 16 }}>Updated on {post.updated}</p>
                )}
              </div>
              {meta?.author && (
                <a
                  href={authorHref(meta.author)}
                  className="testimonial-author post-hero-byline"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={meta.authorImg}
                    alt={blogAvatarAlt(meta.author, meta.authorImg)}
                    loading="lazy"
                    style={{ width: 64, height: 64, borderRadius: 12, objectFit: "cover" }}
                  />
                  <div>
                    <span style={{ fontSize: 12, color: "#5a5a5a" }}>Written by</span>
                    <strong style={{ display: "block", color: "#1a1b1e" }}>{meta.author}</strong>
                    <span style={{ fontSize: 13, color: "#5a5a5a" }}>{meta.authorRole}</span>
                  </div>
                </a>
              )}
            </div>
            {heroImage && (
              <div className="post-hero-photo">
                <div className="post-hero-photo-inner">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={heroImage} alt={post.title} loading="eager" />
                </div>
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
              {`Caution! This article is ${meta.bannerYears} years old, and our opinions may have changed.`}
            </div>
          )}
          {/* Live: the byline sits in the hero, then a second byline row
              with the author's bio paragraph appears above the article
              body (verified on live post pages for every author). The
              bio is the author's own text, copied verbatim. */}
          {meta?.author && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start", marginBottom: 32 }}>
              <a
                href={authorHref(meta.author)}
                className="testimonial-author"
                style={{ textDecoration: "none", color: "inherit", flex: "0 0 auto" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={meta.authorImg}
                  alt={blogAvatarAlt(meta.author, meta.authorImg)}
                  loading="lazy"
                  style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover" }}
                />
                <div>
                  <span style={{ fontSize: 12, color: "var(--muted)" }}>Written by</span>
                  <strong style={{ display: "block" }}>{meta.author}</strong>
                  <span style={{ fontSize: 13, color: "var(--muted)" }}>{meta.authorRole}</span>
                </div>
              </a>
              {AUTHOR_BIOS[meta.author] && (
                <p style={{ flex: "1 1 280px", margin: 0, fontSize: 16, lineHeight: 1.75, fontWeight: 300 }}>{AUTHOR_BIOS[meta.author]}</p>
              )}
            </div>
          )}
          {bodyBlocks.map((b, i) => renderBlock(b, i))}
          <div style={{ marginTop: 32 }}>
            <span style={{ fontSize: 14, color: "var(--muted)" }}>Share</span>
            <div style={{ display: "flex", gap: 12, marginTop: 8, flexWrap: "wrap" }}>
              {shareLinks.map((l) => (
                <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  {l.name}
                </a>
              ))}
              {/* The live site's "Share on Email" button copies the post URL
                  and shows a "Copied!" tooltip below the button. */}
              <span style={{ position: "relative", display: "inline-flex" }}>
                <button
                  type="button"
                  id="share-copy-btn"
                  className="btn btn-secondary"
                  data-share-url={postUrl}
                >
                  Share on Email
                </button>
                <span
                  id="share-copied-tip"
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: "50%",
                    transform: "translate(-50%, 40px)",
                    paddingTop: 12,
                    fontSize: 12,
                    lineHeight: 1.2,
                    letterSpacing: "-0.01em",
                    whiteSpace: "nowrap",
                    opacity: 0,
                    transition: "opacity 0.3s, transform 0.3s",
                    pointerEvents: "none",
                  }}
                >
                  Copied!
                </span>
              </span>
            </div>
            <script
              dangerouslySetInnerHTML={{
                __html: `(function(){var b=document.getElementById('share-copy-btn');var t=document.getElementById('share-copied-tip');if(!b||!t)return;b.addEventListener('click',function(){var u=b.getAttribute('data-share-url')||window.location.href;function done(){t.style.opacity='1';t.style.transform='translate(-50%, 24px)';setTimeout(function(){t.style.opacity='0';t.style.transform='translate(-50%, 40px)';},2000);}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(done,function(){done();});}else{var ta=document.createElement('textarea');ta.value=u;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(e){}document.body.removeChild(ta);done();}});})();`,
              }}
            />
          </div>
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section>
          <div className="container">
            <span className="section-label">
              <span className="dot" /> The Blog
            </span>
            <h2 className="section-title">You might also like</h2>
            <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap", alignItems: "center" }}>
              <a href="/web-design-blog/" className="btn btn-primary">
                View our Blog
              </a>
              {/* Live: the carousel controls are <a href="#"> links with a
                  sr-only label and an arrow icon, not <button>s. */}
              <a href="#" id="related-prev" className="carousel-nav-btn" aria-label="Previous Slide">
                <span className="sr-only">Previous Slide</span>
                <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                  <path d="M25.4 278.6L2.7 256l22.6-22.6 144-144L192 66.7l45.2 45.3-22.6 22.6-89.4 89.4H448v64H125.3l89.4 89.4 22.5 22.6-45.2 45.3-22.6-22.6-144-144z" />
                </svg>
              </a>
              <a href="#" id="related-next" className="carousel-nav-btn" aria-label="Next Slide">
                <span className="sr-only">Next Slide</span>
                <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                  <path d="M422.6 278.6l22.7-22.6-22.6-22.6-144-144L256 66.7 210.8 112l22.6 22.6 89.4 89.4H0v64h322.7l-89.4 89.4-22.5 22.6 45.2 45.3 22.6 22.6 144-144z" />
                </svg>
              </a>
            </div>
            <div className="scroller" id="related-scroller">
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
                      <img className="blog-card-photo" src={p.image} alt={blogImageAlt(p.slug, p.image)} loading="lazy" />
                      {p.authorImg && (
                        <span className="blog-card-avatar-notch">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img className="blog-card-avatar" src={p.authorImg} alt={blogAvatarAlt(p.author, p.authorImg)} loading="lazy" />
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="blog-thumb" />
                  )}
                  <div className="blog-card-body">
                    {p.readTime && (
                      <div className="blog-card-read">
                        <span className="blog-card-dot" />
                        {p.readTime}
                      </div>
                    )}
                    {/* Live card titles are plain text inside the link, not
                        a heading — same 20px/700 styling as .blog-card h2,
                        kept inline since globals.css must not change. */}
                    <span style={{ display: "block", fontSize: 20, lineHeight: 1.25, letterSpacing: "-0.02em", fontWeight: 700, margin: "0 0 10px" }}>{p.title}</span>
                    {p.excerpt && <p>{p.excerpt}</p>}
                  </div>
                </a>
              ))}
            </div>
            <script
              dangerouslySetInnerHTML={{
                __html: `(function(){var s=document.getElementById('related-scroller');var p=document.getElementById('related-prev');var n=document.getElementById('related-next');if(!s||!p||!n)return;function step(){var c=s.querySelector('.blog-card');return c?c.getBoundingClientRect().width+16:336;}function upd(){p.style.opacity=s.scrollLeft<=4?'0.3':'1';n.style.opacity=s.scrollLeft+s.clientWidth>=s.scrollWidth-4?'0.3':'1';}p.addEventListener('click',function(e){e.preventDefault();s.scrollBy({left:-step(),behavior:'smooth'});});n.addEventListener('click',function(e){e.preventDefault();s.scrollBy({left:step(),behavior:'smooth'});});s.addEventListener('scroll',upd);upd();})();`,
              }}
            />
          </div>
        </section>
      )}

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
          <AiSocialLinks />
        </div>
      </section>

    </>
  );
}
