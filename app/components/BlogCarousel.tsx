// Blog cards as a horizontal carousel with Previous/Next Slide controls,
// like the live blog sections on /about/ and /meet-the-team/ (and the
// homepage). Cards show the post image, read time, title, excerpt and the
// author (small circular avatar + name) in the body.
"use client";

import { useRef } from "react";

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
        <button type="button" className="btn btn-dark" onClick={() => scroll(-1)} aria-label="Previous posts">← Prev</button>
        <button type="button" className="btn btn-dark" onClick={() => scroll(1)} aria-label="Next posts">Next →</button>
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
              </div>
            ) : (
              <div className="blog-thumb" />
            )}
            <div className="blog-card-body">
              {post.readTime && <div className="blog-card-read">{post.readTime}</div>}
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <div className="testimonial-author" style={{ marginTop: 16 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.authorImg} alt={post.author} loading="lazy" style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover" }} />
                <div>
                  <strong>{post.author}</strong>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
