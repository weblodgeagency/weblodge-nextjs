"use client";

import { useState } from "react";
import {
  BLOG_INDEX_TITLES,
  BLOG_INDEX_AUTHORS,
  BLOG_CATEGORIES,
  HOME_BLOG_POSTS,
  MAILING_LIST_IMAGE,
  slugifyTitleFull,
} from "../data/site";

// Category membership is keyword-based on titles: the live blog index does
// not expose per-post categories in text. Counts shown are the real site's.
const CATEGORY_KEYWORDS: Record<string, string[]> = {
  "Web Design": ["web design", "website", "web ", "design"],
  "Marketing": ["marketing", "seo", "content"],
  "Branding": ["brand"],
  "Digital": ["digital"],
  "E-commerce": ["shopify", "ecommerce", "e-commerce"],
  "Studio Life": ["studio", "agency", "creative industry", "workation"],
  "AI": ["ai ", "ai transformation", "ai tools"],
  "Culture": ["culture"],
  "Showreel": ["showreel", "wrapped"],
};

export default function BlogIndex() {
  const [active, setActive] = useState("Explore all");
  const [page, setPage] = useState(1);

  const posts = BLOG_INDEX_TITLES.map((title, i) => {
    const home = HOME_BLOG_POSTS.find((p) => p.title === title);
    return {
      title,
      slug: slugifyTitleFull(title),
      author: BLOG_INDEX_AUTHORS[i] ?? "",
      image: home?.image ?? "",
      readTime: home?.readTime ?? "",
      excerpt: home?.excerpt ?? "",
    };
  });

  const filtered =
    active === "Explore all"
      ? posts
      : posts.filter((p) => {
          const kws = CATEGORY_KEYWORDS[active] ?? [];
          const t = p.title.toLowerCase();
          return kws.some((k) => t.includes(k));
        });

  const mid = Math.ceil(filtered.length / 2);

  const renderCard = (post: (typeof posts)[number]) => (
    <article key={post.slug} className="blog-card">
      {post.image ? (
        <div className="blog-card-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.image} alt="" loading="lazy" />
        </div>
      ) : (
        <div className="blog-thumb" />
      )}
      <div className="blog-card-body">
        {post.readTime && <div className="blog-card-read">{post.readTime}</div>}
        <h3>
          <a href={`/web-design-blog/${post.slug}/`}>{post.title}</a>
        </h3>
        {post.excerpt && <p>{post.excerpt}</p>}
        {post.author && post.author !== "—" && (
          <p style={{ marginTop: 12 }}>
            <strong>{post.author}</strong>
          </p>
        )}
      </div>
    </article>
  );

  return (
    <>
      <div className="work-filters" style={{ marginBottom: 32 }}>
        {BLOG_CATEGORIES.map((c) => (
          <button
            key={c.label}
            type="button"
            className={`work-filter${c.label === active ? " active" : ""}`}
            onClick={() => {
              setActive(c.label);
              setPage(1);
            }}
            aria-pressed={c.label === active}
          >
            {c.label} {c.count}
          </button>
        ))}
      </div>

      <div className="blog-grid">
        {filtered.slice(0, mid).map(renderCard)}
      </div>

      {/* Newsletter block mid-list */}
      <div className="faq-item" style={{ margin: "48px 0", display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={MAILING_LIST_IMAGE} alt="Mailing list" loading="lazy" style={{ width: 120, height: "auto" }} />
        <div style={{ flex: "1 1 280px" }}>
          <h3>Join the mailing list</h3>
          <p>
            News, views and digital insights from MadeByShape, straight to
            your inbox.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}
          >
            <input type="email" required placeholder="Your email address" aria-label="Email address" style={{ flex: "1 1 220px", padding: "10px 14px", borderRadius: 999, border: "1px solid var(--hatch-widget-border, #ddd)" }} />
            <button type="submit" className="btn btn-primary">Sign up</button>
          </form>
        </div>
      </div>

      <div className="blog-grid">
        {filtered.slice(mid).map(renderCard)}
      </div>

      {filtered.length === 0 && (
        <p style={{ marginTop: 32 }}>No posts in this category yet.</p>
      )}

      {/* Pagination — 27 pages on the real site; this replica serves page 1. */}
      <nav aria-label="Blog pagination" style={{ marginTop: 48, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <button type="button" className="btn btn-dark" disabled={page <= 1} onClick={() => setPage(page - 1)}>
          ← Prev
        </button>
        {Array.from({ length: 27 }).map((_, i) => (
          <button
            key={i}
            type="button"
            className={`work-filter${page === i + 1 ? " active" : ""}`}
            onClick={() => setPage(i + 1)}
            aria-current={page === i + 1 ? "page" : undefined}
          >
            {i + 1}
          </button>
        ))}
        <button type="button" className="btn btn-dark" disabled={page >= 27} onClick={() => setPage(page + 1)}>
          Next →
        </button>
      </nav>
      <p style={{ marginTop: 16, fontSize: 14 }}>
        Page {page} of 27
      </p>
    </>
  );
}
