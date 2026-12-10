// Blog index grid, shared by /web-design-blog/ (page 1) and the
// /web-design-blog/p2/ ... /p27/ pages. The live index shows 18 posts per
// page and pagination "1, 2, 3 ... 27, Next page". Fresh live p1–p27 HTML
// (r37, 2026-12-09): the newsletter block appears ONLY on page 1, after
// the 12th card — p2–p27 have no newsletter markup at all (not even in
// scripts). Cards show the post image, read time and title, with the
// author's avatar overlaid on the image (no author name text, like the
// live cards).
"use client";

import { useState } from "react";
import {
  BLOG_CATEGORIES,
  BLOG_CATEGORY_MEMBERSHIP,
  MAILING_LIST_IMAGE,
} from "../data/site";
import { blogImageAlt, blogAvatarAlt, BLOG_POST_META } from "../data/blog-post-meta";
import { LongArrowIcon } from "../components/GooeyButton";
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

  const renderCard = (post: BlogIndexPost) => {
    // Two index posts (both Steph Farrow's) carry no author in the index
    // data, but the live cards still show her placeholder avatar — fall
    // back to the per-post meta, which has the author and avatar.
    const meta = BLOG_POST_META[post.slug];
    const author = post.author || meta?.author || "";
    const authorImg = post.authorImg || meta?.authorImg || "";
    return (
    // Round 35: live's index cards are plain <div> wrappers
    // (fresh live /web-design-blog/ HTML 2026-12-09 has zero
    // <article> elements anywhere); the replica wrapped each card in
    // <article>, adding role="article" nodes to the AX tree. AX-only
    // change — no CSS targets `article` (all .blog-card rules are
    // class selectors), so the visual layout is identical.
    <div key={post.slug} className="blog-card">
      <a href={`/web-design-blog/${post.slug}/`} style={{ display: "block", textDecoration: "none", color: "inherit" }}>
        <div className="blog-card-media">
          {/* R32 (check 31, item 5): live DOM order is author avatar
              FIRST, then the article image (fresh live
              /web-design-blog/ HTML) — the replica had them swapped,
              so the card link's accessible name read "Close up of
              Jason typing Tom Made By Shape …" instead of live's "Tom
              Made By Shape Close up of Jason typing …". Same swap as
              BlogCarousel (which already renders avatar-first): the
              notch is absolutely positioned, so the visual layout is
              unchanged by the DOM swap. */}
          {authorImg && (
            <span className="blog-card-avatar-notch">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="blog-card-avatar" src={authorImg} alt={blogAvatarAlt(author, authorImg)} loading="lazy" />
            </span>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="blog-card-photo" src={post.image} alt={blogImageAlt(post.slug, post.image)} loading="eager" />
        </div>
        <div className="blog-card-body">
          {post.readTime && (
            <div className="blog-card-read">
              <span className="blog-card-dot" />
              {post.readTime}
            </div>
          )}
          {/* Live card titles are plain text inside the link, not a heading
              — same 20px/700 styling as .blog-card h2, kept inline since
              globals.css must not change. */}
          <span style={{ display: "block", fontSize: 20, lineHeight: 1.25, letterSpacing: "-0.02em", fontWeight: 700, margin: "0 0 10px" }}>{post.title}</span>
        </div>
      </a>
    </div>
    );
  };

  const firstTwelve = posts.slice(0, 12);
  const rest = posts.slice(12);

  const pageHref = (n: number) =>
    n === 1 ? "/web-design-blog/" : `/web-design-blog/p${n}/`;

  return (
    <>
      {/* Live category counts (blogindex.html): the count is a separate
          14px div — "text-sm ml-1 mb-0.5 | lg:mb-2" — inside the
          "inline-flex items-end" category link, bottom-aligned with the
          big lowercase word, NOT a superscript (the old
          .blog-category-count vertical-align: super in globals.css made
          it render as a small raised number). globals.css is out of
          scope, so the live geometry is set here: inline-flex anchor,
          baseline count with ml-1 (4px) and mb-0.5 (2px, 8px at lg). */}
      <style
        dangerouslySetInnerHTML={{
          __html:
            ".blog-category-count{margin-bottom:2px}@media(min-width:1024px){.blog-category-count{margin-bottom:8px}}" +
            /* Round 24 (item 16): live category row (fresh live
               /web-design-blog/ HTML + live-render measurement
               2026-12-09, 1920x1000) — LEFT-aligned, not centred: the
               <ul> starts x=176 and the FIRST word carries
               lg:indent-32 | xl:indent-48 (128px at 1024–1279, 192px at
               >=1280), so its TEXT starts x=368 while the link box still
               starts at 176. Items are spaced by mr-4 | lg:mr-10 (16px,
               40px at >=1024) with NO vertical gap (rows sit exactly one
               line-height apart); the font is text-1xl | md:text-4vw |
               xl:text-3vw (27.6px base, 4vw at >=768, 3vw at >=1280 =
               57.6px at 1920) with line-height 1.15 (66.24px rows); row 1
               y=144. The replica had 32px gaps, 56px max font, 1.05
               line-height and row y=119.5, which put FOUR items on row 1.
               The first-link padding reproduces live's indent (it also
               widens the link box to ~470px, as live's). The 24px extra
               top margin moves the row from 119.5 to ~144. */
            ".blog-categories{gap:0 16px;margin-top:0}.blog-category{line-height:1.15}.blog-categories a:first-child{padding-left:0}@media(min-width:768px){.blog-category{font-size:4vw}}@media(min-width:1024px){.blog-categories{gap:0 40px}.blog-categories a:first-child{padding-left:128px}}@media(min-width:1280px){.blog-category{font-size:3vw}.blog-categories a:first-child{padding-left:192px}}" +
            /* Round 46 (Worker B, item 4): live's blog header (fresh live
               /web-design-blog/ HTML 2026-12-10) — the outer block is
               pt-20 | lg:pt-36 (80px, 144px at >=1024); the "The Blog" h1
               is lg:absolute lg:top-3 lg:left-4 (12px/16px) inside the
               relative header div, vertically centred with the first
               category row (live: h1 x=192, y=156 at 1920; the replica's
               old in-flow hero h1 sat at y=64, ~88px too high); the
               header div carries mb-7 | xl:mb-16 (28px, 64px at >=1280)
               under the categories, so the first card row starts at
               y=340 (replica was 284). The old .blog-categories
               margin-top:56px compensated the old hero layout and is
               now 0 — the section top padding provides the 144px. */
            ".blog-index-top{padding-top:80px}@media(min-width:1024px){.blog-index-top{padding-top:144px}}" +
            ".blog-categories-wrap{position:relative;margin-bottom:28px}@media(min-width:1280px){.blog-categories-wrap{margin-bottom:64px}}" +
            ".blog-index-h1{display:inline-flex;align-items:center;margin:0 0 8px;font-size:14px;line-height:20px;font-weight:300}.blog-index-h1 .section-label{font-size:inherit;line-height:inherit;font-weight:inherit;margin-bottom:0}@media(min-width:1024px){.blog-index-h1{position:absolute;top:12px;left:16px;margin:0;font-size:16px;line-height:24px}}",
        }}
      />
      {/* Round 46 (Worker B, item 4): live's "The Blog" h1 sits INSIDE the
          relative header div, absolutely positioned over the first
          category row (lg:top-3 lg:left-4) — below lg it is in flow
          above the categories. It is rendered here, with the categories,
          so the label and the category rows share one positioning
          context (the old page-hero h1 above the categories sat ~88px
          too high). The wrapper's bottom margin is live's mb-7 |
          xl:mb-16 under the header. */}
      <div className="blog-categories-wrap">
        <h1 className="blog-index-h1">
          <span className="section-label">
            <span className="dot" /> The Blog
          </span>
        </h1>
      <div className="blog-categories" role="list">
        {BLOG_CATEGORIES.map((c) => (
          <a
            key={c.label}
            href={
              c.label === "Explore all"
                ? "/web-design-blog/"
                : `/web-design-blog/category/${CATEGORY_SLUG[c.label] ?? ""}/`
            }
            className={`blog-category${c.label === active ? " active" : ""}`}
            style={{ display: "inline-flex", alignItems: "flex-end" }}
            onClick={(e) => {
              e.preventDefault();
              setActive(c.label);
            }}
            aria-current={c.label === active ? "page" : undefined}
          >
            {c.label}
            <span
              className="blog-category-count"
              style={{ verticalAlign: "baseline", marginLeft: 4 }}
            >
              {c.count}
            </span>
          </a>
        ))}
      </div>
      </div>

      <div className="blog-grid">{firstTwelve.map(renderCard)}</div>

      {/* Newsletter block after the 12th post, PAGE 1 ONLY. Fresh live
          p1–p27 HTML (r37, 2026-12-09): the block sits between card 12
          and 13 on p1 and does not exist on p2–p27 at all. */}
      {page === 1 && (
      <div className="faq-item" style={{ margin: "48px 0", display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 280px" }}>
          {/* Live: "Spam Free Newsletter" is a small eyebrow with a dot, not
              a heading — the block's only H3 is the line below. */}
          <span className="section-label" style={{ marginBottom: 16 }}>
            <span className="dot" /> Spam Free Newsletter
          </span>
          <h3 style={{ fontSize: "clamp(28px, 3vw, 40px)", lineHeight: 1.05, letterSpacing: "-0.025em", fontWeight: 700, margin: "0 0 12px" }}>Receive the most up to date insights &amp; strategies</h3>
          <form
            onSubmit={(e) => e.preventDefault()}
            style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}
          >
            {/* Round 38: live's email field is a floating-label input — the
                input has id="form-input-emailAddress" and placeholder=" ",
                and a <label for="form-input-emailAddress">Email Address</label>
                sits AFTER the input, absolutely positioned over its top
                (live: ml-5 top-4, pointer-events-none). The label association
                is what exposes it as a clickable LabelText in the AX tree;
                the replica previously had no <label> at all (aria-label only),
                so the label never appeared. Input padding is top-heavy like
                live's (pt-6 pb-2.5) so typed text sits below the small label. */}
            <div style={{ position: "relative", flex: "1 1 220px" }}>
              <input
                type="email"
                id="form-input-emailAddress"
                name="emailAddress"
                required
                placeholder=" "
                style={{ width: "100%", padding: "22px 14px 8px", borderRadius: 999, border: "1px solid var(--hatch-widget-border, #ddd)" }}
              />
              <label
                htmlFor="form-input-emailAddress"
                style={{ position: "absolute", left: 14, top: 6, fontSize: 12, color: "var(--muted)", pointerEvents: "none" }}
              >
                Email Address
              </label>
            </div>
            {/* Round 39: live DOES serve a "Submit" button, but it is
                never exposed in the AX tree — live's head <style> hides
                the whole Freeform controls wrapper:
                `[data-freeform-controls]{display:none !important}`
                (blog p1 HTML, byte offset 573), and the button sits
                inside it with live's exact attributes. The replica
                previously rendered a VISIBLE btn-primary "Submit", which
                check 38 saw as an extra named button. Mirror live: same
                button, same wrapper, hidden by the same rule (added to
                globals.css). The form still submits on Enter in the
                email field, as on live. */}
            <div data-freeform-controls="">
              <div>
                <div>
                  <button type="submit" name="form_page_submit" data-freeform-action="submit" data-button-container="submit">Submit</button>
                </div>
              </div>
              <div />
            </div>
          </form>
        </div>
        {/* Round 38: live's newsletter image sits AFTER the textbox — it is
            the second flex child (right-hand column, items-end justify-end),
            not before the heading. Same image/alt as before, only moved. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={MAILING_LIST_IMAGE} alt="Mailing list" loading="lazy" style={{ width: 120, height: "auto" }} />
      </div>
      )}

      <div className="blog-grid">{rest.map(renderCard)}</div>

      {posts.length === 0 && (
        <p style={{ marginTop: 32 }}>No posts in this category yet.</p>
      )}

      {/* Pagination — the live site's page-aware window, verified against
          FRESH live p1–p27 HTML (r35): a 5-page window centred on the
          current page (current ±2, clamped to 1–27), plus "1" + "..." before
          it ONLY when the window starts at 5 or later (p7+ — live omits
          "1" on p4/p5/p6, where the window starts at 2/3/4), plus "..." +
          "27" after it ONLY when the window ends at 24 or earlier (up to
          p22 — live omits the trailing "..." + "27" on p23, where the window
          ends at 25). "Previous page" when not on page 1, "Next page"
          when not on 27. Round 37 (item 10): live has NO <nav> wrapper
          and NO aria-label on the pagination — it is plain divs
          (flex justify-center > inline-flex rounded-full pill) — and the
          current page is a plain <div>, not a link and with no
          aria-current. The replica's <nav aria-label="Blog pagination">
          and aria-current are removed here. */}
      <div style={{ marginTop: 48, display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
        {page > 1 && (
          <a className="work-filter" href={pageHref(page - 1)} aria-label="Previous page">
            {/* Live pagination "Previous page" link: an SVG long arrow (flipped), not a "←" character. */}
            <LongArrowIcon flip />
          </a>
        )}
        {(() => {
          const lo = Math.max(1, page - 2);
          const hi = Math.min(TOTAL_PAGES, page + 2);
          const items: (number | "...")[] = [];
          if (lo > 4) items.push(1, "...");
          for (let n = lo; n <= hi; n++) items.push(n);
          if (hi < TOTAL_PAGES - 2) items.push("...", TOTAL_PAGES);
          return items.map((item, i) =>
            item === "..." ? (
              // Live pagination ellipsis: a small centred "..." div (w-6 h-8
              // flex items-center justify-center), NOT a link and with NO
              // aria-hidden — aria-hidden made it invisible to text-based
              // page dumps, which is why checks kept reporting it missing.
              // Round 38: live uses three ASCII periods "...", NOT the single
              // U+2026 character — verified against fresh live p1/p5/p23 HTML
              // (2026-12-10): zero U+2026 on all three pages, "..." in the
              // pagination div on each.
              <div
                key={`ellipsis-${i}`}
                style={{ width: 24, height: 32, display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <div>...</div>
              </div>
            ) : item === page ? (
              // Round 37 (item 10): live's current page is plain text in
              // a <div> — no link, no aria-current. The replica used
              // <span class="work-filter active" aria-current="page">;
              // .work-filter carries `cursor: pointer`, which is why the
              // current page read as [clickable] in the AX tree. Plain
              // span now, with the same .work-filter.active typography
              // inlined so the look is unchanged.
              <span
                key={item}
                style={{
                  display: "inline-flex",
                  alignItems: "flex-end",
                  fontSize: "clamp(28px, 3.2vw, 44px)",
                  lineHeight: 1.1,
                  fontWeight: 700,
                  letterSpacing: "-0.025em",
                  color: "var(--text)",
                  opacity: 1,
                }}
              >
                <span>{item}</span>
              </span>
            ) : (
              <a key={item} className="work-filter" href={pageHref(item)}>
                <span>{item}</span>
              </a>
            )
          );
        })()}
        {page < TOTAL_PAGES && (
          <a className="work-filter" href={pageHref(page + 1)} aria-label="Next page">
            {/* Live pagination "Next page" link: an SVG long arrow, not a "→" character. */}
            <LongArrowIcon />
          </a>
        )}
      </div>
    </>
  );
}
