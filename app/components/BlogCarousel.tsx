// Blog cards as a horizontal carousel with Previous/Next Slide controls,
// like the live blog sections on /about/ and /meet-the-team/ (and the
// homepage). Cards show the post image, read time, title, excerpt and the
// author (small circular avatar + name) in the body.
"use client";

import { useRef } from "react";
import { blogAuthorAlt } from "../data/site";

export type BlogCarouselPost = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  authorImg: string;
  readTime: string;
  image: string;
};

export default function BlogCarousel({ posts }: { posts: BlogCarouselPost[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <>
      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        <button type="button" className="carousel-nav-btn" onClick={() => scroll(-1)} aria-label="Previous Slide">
          <span className="sr-only">Previous Slide</span>
          <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
            <path d="M25.4 278.6L2.7 256l22.6-22.6 144-144L192 66.7l45.2 45.3-22.6 22.6-89.4 89.4H448v64H125.3l89.4 89.4 22.5 22.6-45.2 45.3-22.6-22.6-144-144z" />
          </svg>
        </button>
        <button type="button" className="carousel-nav-btn" onClick={() => scroll(1)} aria-label="Next Slide">
          <span className="sr-only">Next Slide</span>
          <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
            <path d="M422.6 278.6l22.7-22.6-22.6-22.6-144-144L256 66.7 210.8 112l22.6 22.6 89.4 89.4H0v64h322.7l-89.4 89.4-22.5 22.6 45.2 45.3 22.6-22.6 144-144z" />
          </svg>
        </button>
      </div>
      <div
        ref={trackRef}
        className="blog-grid"
        style={{ display: "flex", overflowX: "auto", gap: 24, scrollSnapType: "x mandatory", paddingBottom: 8 }}
      >
        {posts.map((post) => (
          <a
            key={post.slug}
            href={`/web-design-blog/${post.slug}/`}
            className="blog-card"
            style={{ flex: "0 0 min(420px, 85vw)", scrollSnapAlign: "start" }}
          >
            {post.image ? (
              <div className="blog-card-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="blog-card-photo" src={post.image} alt="" loading="eager" />
                {post.authorImg && (
                  <span className="blog-card-avatar-notch">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="blog-card-avatar" src={post.authorImg} alt={blogAuthorAlt(post.author)} loading="lazy" />
                  </span>
                )}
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
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
