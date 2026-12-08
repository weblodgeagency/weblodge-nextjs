import { notFound } from "next/navigation";
import CtaBand from "../../components/CtaBand";
import PhotoStrip from "../../components/PhotoStrip";
import BlogIndex from "../BlogIndex";
import { BLOG_POSTS } from "../../data/blog-posts";
import { BLOG_NEWER } from "../../data/blog-newer";
import { BLOG_NEWER_2 } from "../../data/blog-newer-2";
import { BLOG_PAGE_POSTS } from "../../data/blog-pages";
import { BLOG_POST_META } from "../../data/blog-post-meta";
import { BLOG_POST_BODIES, type BlogPostBlock } from "../../data/blog-post-bodies";
import { BLOG_INDEX_POSTS, HOME_BLOG_POSTS, RELATED_EXCERPTS, blogAuthorAlt } from "../../data/site";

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

const AI_SOCIALS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/madebyshape/mycompany/",
    viewBox: "0 0 448 512",
    path: "M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z",
  },
  {
    name: "X",
    href: "https://twitter.com/madebyshape",
    viewBox: "0 0 512 512",
    path: "M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8l164.9-188.5L26.8 48h145.6l100.5 132.9L389.2 48zm-24.8 373.8h39.1L151.1 88h-42l255.3 333.8z",
  },
  {
    name: "GitHub",
    href: "https://github.com/madebyshape/",
    viewBox: "0 0 496 512",
    path: "M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/madebyshape",
    viewBox: "0 0 448 512",
    path: "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z",
  },
  {
    name: "Behance",
    href: "https://www.behance.net/madebyshape",
    viewBox: "0 0 576 512",
    path: "M232 237.2c31.8-15.2 48.4-38.2 48.4-74 0-70.6-52.6-87.8-113.3-87.8H0v354.4h171.8c64.4 0 124.9-30.9 124.9-102.9 0-44.5-21.1-77.4-64.7-89.7zM77.9 135.9H151c28.1 0 53.4 7.9 53.4 40.5 0 30.1-19.7 42.2-47.5 42.2h-79v-82.7zm83.3 233.7H77.9V272h84.9c34.3 0 56 14.3 56 50.6 0 35.8-25.9 47-57.6 47zm358.5-240.7H376V94h143.7v34.9zM576 305.2c0-75.9-44.4-139.2-124.9-139.2-78.2 0-131.3 58.8-131.3 135.8 0 79.9 50.3 134.7 131.3 134.7 61.3 0 101-27.6 120.1-86.3H509c-6.7 21.9-34.3 33.5-55.7 33.5-41.3 0-63-24.2-63-65.3h185.1c.3-4.2.6-8.7.6-13.2zM390.4 274c2.3-33.7 24.7-54.8 58.5-54.8 35.4 0 53.2 20.8 56.2 54.8H390.4z",
  },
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
            <div className="ai-socials">
              {AI_SOCIALS.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={`${s.name} — MadeByShape`}>
                  <span className="sr-only">MadeByShape</span>
                  <svg viewBox={s.viewBox} aria-hidden="true">
                    <path d={s.path} />
                  </svg>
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
                    alt={blogAuthorAlt(meta.author)}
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
          {bodyBlocks.map((b, i) => renderBlock(b, i))}
          {meta?.author && (
            <a
              href={authorHref(meta.author)}
              className="testimonial-author"
              style={{ marginTop: 48, padding: 24, background: "var(--panel)", borderRadius: 16, textDecoration: "none", color: "inherit" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={meta.authorImg}
                alt={blogAuthorAlt(meta.author)}
                loading="lazy"
                style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover" }}
              />
              <div>
                <span style={{ fontSize: 12, color: "var(--muted)" }}>Written by</span>
                <strong style={{ display: "block" }}>{meta.author}</strong>
                <span style={{ fontSize: 13, color: "var(--muted)" }}>{meta.authorRole}</span>
              </div>
            </a>
          )}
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
              <button type="button" id="related-prev" className="btn btn-secondary">
                ← Previous Slide
              </button>
              <button type="button" id="related-next" className="btn btn-secondary">
                Next Slide →
              </button>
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
                      <img className="blog-card-photo" src={p.image} alt="" loading="lazy" />
                      {p.authorImg && (
                        <span className="blog-card-avatar-notch">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img className="blog-card-avatar" src={p.authorImg} alt={blogAuthorAlt(p.author)} loading="lazy" />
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
                    <h2>{p.title}</h2>
                    {p.excerpt && <p>{p.excerpt}</p>}
                  </div>
                </a>
              ))}
            </div>
            <script
              dangerouslySetInnerHTML={{
                __html: `(function(){var s=document.getElementById('related-scroller');var p=document.getElementById('related-prev');var n=document.getElementById('related-next');if(!s||!p||!n)return;function step(){var c=s.querySelector('.blog-card');return c?c.getBoundingClientRect().width+16:336;}function upd(){p.style.opacity=s.scrollLeft<=4?'0.3':'1';n.style.opacity=s.scrollLeft+s.clientWidth>=s.scrollWidth-4?'0.3':'1';}p.addEventListener('click',function(){s.scrollBy({left:-step(),behavior:'smooth'});});n.addEventListener('click',function(){s.scrollBy({left:step(),behavior:'smooth'});});s.addEventListener('scroll',upd);upd();})();`,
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
          <div className="ai-socials">
            {AI_SOCIALS.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={`${s.name} — MadeByShape`}>
                <span className="sr-only">MadeByShape</span>
                <svg viewBox={s.viewBox} aria-hidden="true">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
