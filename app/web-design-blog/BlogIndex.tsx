// Blog index grid, shared by /web-design-blog/ (page 1) and the
// /web-design-blog/p2/ … /p27/ pages. The live index shows 18 posts per
// page, a newsletter block after the 12th post, and pagination
// "1, 2, 3 … 27, Next page". Cards show the post image, read time and
// title, with the author's avatar overlaid on the image (no author name
// text, like the live cards).
"use client";

import { useState } from "react";
import {
  BLOG_CATEGORIES,
  BLOG_CATEGORY_MEMBERSHIP,
  MAILING_LIST_IMAGE,
} from "../data/site";
import type { BlogIndexPost } from "../data/site";

// Live category slugs for the filter links.
const CATEGORY_SLUG: Record<string, string> = {
  "Explore all": "",
  "Web Development": "web-development",
  "Web Design": "web-design",
  "Branding": "branding",
  "News & Culture": "news-culture",
  "Archive": "archive",
};

const TOTAL_PAGES = 27;

export default function BlogIndex({
  posts: pagePosts,
  page = 1,
}: {
  posts: BlogIndexPost[];
  page?: number;
}) {
  const [active, setActive] = useState("Explore all");

  const posts =
    active === "Explore all"
      ? pagePosts
      : pagePosts.filter((p) =>
          (BLOG_CATEGORY_MEMBERSHIP[CATEGORY_SLUG[active] ?? ""] ?? []).includes(p.slug)
        );

  const renderCard = (post: BlogIndexPost) => (
    <article key={post.slug} className="blog-card">
      <a href={`/web-design-blog/${post.slug}/`} style={{ display: "block", textDecoration: "none", color: "inherit" }}>
        <div className="blog-card-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.image} alt="" loading="lazy" />
          {post.authorImg && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="blog-card-avatar" src={post.authorImg} alt={post.author} loading="lazy" />
          )}
        </div>
        <div className="blog-card-body">
          {post.readTime && <div className="blog-card-read">{post.readTime}</div>}
          <h3>{post.title}</h3>
        </div>
      </a>
    </article>
  );

  const firstTwelve = posts.slice(0, 12);
  const rest = posts.slice(12);

  const pageHref = (n: number) =>
    n === 1 ? "/web-design-blog/" : `/web-design-blog/p${n}/`;

  return (
    <>
      <div className="work-filters" style={{ marginBottom: 32 }} role="list">
        {BLOG_CATEGORIES.map((c) => (
          <button
            key={c.label}
            type="button"
            className={`work-filter${c.label === active ? " active" : ""}`}
            onClick={() => setActive(c.label)}
            aria-pressed={c.label === active}
          >
            <span>{c.label}</span>
            <span className="work-filter-count">{c.count}</span>
          </button>
        ))}
      </div>

      <div className="blog-grid">{firstTwelve.map(renderCard)}</div>

      {/* Newsletter block after the 12th post, like the live index */}
      <div className="faq-item" style={{ margin: "48px 0", display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={MAILING_LIST_IMAGE} alt="Mailing list" loading="lazy" style={{ width: 120, height: "auto" }} />
        <div style={{ flex: "1 1 280px" }}>
          <h3>Spam Free Newsletter</h3>
          <p>Receive the most up to date insights &amp; strategies</p>
          <form
            onSubmit={(e) => e.preventDefault()}
            style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}
          >
            <input type="email" required placeholder="Email Address" aria-label="Email Address" style={{ flex: "1 1 220px", padding: "10px 14px", borderRadius: 999, border: "1px solid var(--hatch-widget-border, #ddd)" }} />
            <button type="submit" className="btn btn-primary">Submit</button>
          </form>
        </div>
      </div>

      <div className="blog-grid">{rest.map(renderCard)}</div>

      {posts.length === 0 && (
        <p style={{ marginTop: 32 }}>No posts in this category yet.</p>
      )}

      {/* Pagination — 27 pages on the real site. */}
      <nav aria-label="Blog pagination" style={{ marginTop: 48, display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
        {page === 1 ? (
          <span className="work-filter active" aria-current="page">
            <span>1</span>
          </span>
        ) : (
          <a className="work-filter" href="/web-design-blog/">
            <span>1</span>
          </a>
        )}
        {[2, 3].map((n) =>
          n === page ? (
            <span key={n} className="work-filter active" aria-current="page">
              <span>{n}</span>
            </span>
          ) : (
            <a key={n} className="work-filter" href={pageHref(n)}>
              <span>{n}</span>
            </a>
          )
        )}
        <span className="work-filter" aria-hidden="true">
          <span>…</span>
        </span>
        {page === TOTAL_PAGES ? (
          <span className="work-filter active" aria-current="page">
            <span>27</span>
          </span>
        ) : (
          <a className="work-filter" href="/web-design-blog/p27/">
            <span>27</span>
          </a>
        )}
        {page < TOTAL_PAGES && (
          <a className="work-filter" href={pageHref(page + 1)}>
            <span>Next page</span>
          </a>
        )}
      </nav>
    </>
  );
}
