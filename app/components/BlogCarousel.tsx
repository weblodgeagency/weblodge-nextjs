// Blog cards as a horizontal carousel with Previous/Next Slide controls,
// like the live blog sections on /about/ and /meet-the-team/ (and the
// homepage). Cards show the post image, read time, title, excerpt and the
// author (small circular avatar + name) in the body.
"use client";

import { useRef } from "react";
import GooeyButton from "./GooeyButton";
import { blogImageAlt, blogAvatarAlt, BLOG_POST_META } from "../data/blog-post-meta";

export type BlogCarouselPost = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  authorImg: string;
  readTime: string;
  image: string;
};

export default function BlogCarousel({ posts, viewBlogLabel = "View the Blog" }: { posts: BlogCarouselPost[]; viewBlogLabel?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    // R56: live advances exactly one slide per click (homepage verified
    // by worker C; /about/ cards are 496 + 32 gap). Step = pitch between
    // the first two cards, falling back to one card width.
    const cards = el.querySelectorAll<HTMLElement>(".blog-card");
    const step =
      cards.length > 1
        ? cards[1].offsetLeft - cards[0].offsetLeft
        : cards[0]?.getBoundingClientRect().width || el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <>
      {/* Round 19: live order (fresh r19 /about + /meet-the-team HTML):
          "View the Blog" FIRST, then Previous/Next, then the cards —
          /about: View @747434, Prev @748957, Next @749582, first card
          @755150; /meet-the-team: View @230811, Prev @232337, Next
          @232965, first card @238536. Same order as the homepage,
          which was already correct. The button used to be rendered
          AFTER the carousel by the calling page. NOTE: the task brief
          for this round said "View the Blog first, then the cards, then
          Previous/Next" — that last pair is swapped vs the live HTML
          above, so the live DOM order (View → controls → cards) is
          what is implemented here. Label varies by page (live /about:
          "View the Blog"; live /meet-the-team: "View the blog"), so
          callers pass viewBlogLabel; the default matches /about. */}
      {/* Round 53: the View/controls/track/card layout lives in
          globals.css classes (.blog-carousel-*) now, not inline styles
          — same values (24px margins/gaps, 420px cards) — so a page
          that re-lays the carousel out (/about/'s side-by-side grid)
          can override them with plain specificity. */}
      <div className="blog-carousel-view">
        <GooeyButton href="/web-design-blog/">{viewBlogLabel}</GooeyButton>
      </div>
      <div className="blog-carousel-controls">
        {/* Round 17 (item 11c): live carousel controls are LINKS — <a
            href="#"> with sr-only "Previous Slide" / "Next Slide" (fresh
            r17/home.html) — not buttons. Same click behaviour, same
            styling; href="#" + preventDefault keeps the page in place. */}
        <a href="#" className="carousel-nav-btn" onClick={(e) => { e.preventDefault(); scroll(-1); }} aria-label="Previous Slide">
          <span className="sr-only">Previous Slide</span>
          <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
            <path d="M25.4 278.6L2.7 256l22.6-22.6 144-144L192 66.7l45.2 45.3-22.6 22.6-89.4 89.4H448v64H125.3l89.4 89.4 22.5 22.6-45.2 45.3-22.6-22.6-144-144z" />
          </svg>
        </a>
        <a href="#" className="carousel-nav-btn" onClick={(e) => { e.preventDefault(); scroll(1); }} aria-label="Next Slide">
          <span className="sr-only">Next Slide</span>
          <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
            <path d="M422.6 278.6l22.7-22.6-22.6-22.6-144-144L256 66.7 210.8 112l22.6 22.6 89.4 89.4H0v64h322.7l-89.4 89.4-22.5 22.6 45.2 45.3 22.6-22.6 144-144z" />
          </svg>
        </a>
      </div>
      <div
        ref={trackRef}
        className="blog-grid blog-carousel-track"
      >
        {posts.map((post) => {
          // Same fallback as the blog index: the live card still shows the
          // author's avatar even where the carousel data omits it.
          const meta = BLOG_POST_META[post.slug];
          const author = post.author || meta?.author || "";
          const authorImg = post.authorImg || meta?.authorImg || "";
          return (
          <a
            key={post.slug}
            href={`/web-design-blog/${post.slug}/`}
            className="blog-card blog-carousel-card js-cursor-trigger-drag"
          >
            {post.image ? (
              <div className="blog-card-media">
                {/* Live DOM order: author avatar FIRST, then the article
                    image (fresh r18 live /about + /meet-the-team HTML).
                    The notch is absolutely positioned, so the visual
                    layout is unchanged by the DOM swap. */}
                {authorImg && (
                  <span className="blog-card-avatar-notch">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="blog-card-avatar" src={authorImg} alt={blogAvatarAlt(author, authorImg)} loading="lazy" />
                  </span>
                )}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="blog-card-photo" src={post.image} alt={blogImageAlt(post.slug, post.image)} loading="eager" />
              </div>
            ) : (
              <div className="blog-thumb" />
            )}
            <div className="blog-card-body">
              {post.readTime && (
                <div className="blog-card-read">
                  <span className="blog-card-dot" />
                  {post.readTime}
                </div>
              )}
              {/* Live card titles are plain text inside the link, not a
                  heading — R56: live xl:text-1xl 27.6px/400 via
                  .blog-card-title in globals.css. */}
              <span className="blog-card-title">{post.title}</span>
              <p>{post.excerpt}</p>
            </div>
          </a>
          );
        })}
      </div>
    </>
  );
}
