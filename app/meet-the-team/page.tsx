"use client";

import CtaBand from "../components/CtaBand";
import GooeyButton from "../components/GooeyButton";
import { BLOG_PAGE_POSTS } from "../data/blog-pages";
import { TEAM_MEMBERS, TEAM_QA_VIDEOS } from "../data/team";

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION)}` },
];

// Live team-page blog carousel, in live order (from the live
// /meet-the-team/ page and the live blog index).
const TEAM_BLOG_SLUGS = [
  "our-culture-our-value-our-studio",
  "andy-golpys-right-aligned-events-video-conversation",
  "our-workation-to-whalley-via-airbnb",
  "why-i-chose-to-work-for-a-small-design-agency",
  "why-our-studio-just-outside-of-manchester-works-for-us",
  "joe-buckley-why-i-chose-shape",
];

// Excerpts for the carousel cards (from the live blog index / post pages).
const TEAM_BLOG_EXCERPTS: Record<string, string> = {
  "our-culture-our-value-our-studio":
    "In our own words, how important culture, values and studio environment is to us as a web design agency at MadeByShape",
  "andy-golpys-right-aligned-events-video-conversation":
    "Andy Golpys, Co-Founder of MadeByShape, in conversation with Right Aligned Events about video, events and the studio.",
  "our-workation-to-whalley-via-airbnb":
    "The Shape team headed to Whalley for a workation — a week of working, walking and eating together, away from the studio.",
  "why-i-chose-to-work-for-a-small-design-agency":
    "The size of the business you work for should be well-considered when looking for a job in design. Here's why I chose to work for a small design agency...",
  "why-our-studio-just-outside-of-manchester-works-for-us":
    "Hi, I'm Andy Golpys, Co-Founder here at MadeByShape. I started my web career 18 years ago as a freelancer, whilst at University. I pr...",
  "joe-buckley-why-i-chose-shape":
    "I'm the newest addition to the team here at Shape, if you want to get to know me better, go and take a read of my profile. ...",
};

function findBlogPost(slug: string) {
  for (const page of Object.values(BLOG_PAGE_POSTS)) {
    const p = page.find((x) => x.slug === slug);
    if (p) return p;
  }
  return null;
}

export default function TeamPage() {
  const studioPosts = TEAM_BLOG_SLUGS.map((slug) => {
    const p = findBlogPost(slug);
    return {
      slug,
      title: p?.title ?? slug,
      readTime: p?.readTime ?? "",
      image: p?.image ?? "",
      author: p?.author ?? "",
      authorImg: p?.authorImg ?? "",
      excerpt: TEAM_BLOG_EXCERPTS[slug] ?? "",
    };
  });

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Meet the Team
          </span>
          <h1>Meet the Team</h1>
          <p className="section-sub" style={{ fontSize: 28, fontWeight: 700, color: "var(--text)", maxWidth: 720 }}>
            Experts at Branding, Websites and SEO
          </p>
          <p>
            Our team spans Branding, Web Design, Web Development and Organic
            and Technical SEO — all from our Manchester office.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="team-grid">
            {TEAM_MEMBERS.map((m) => (
              <a key={m.slug} href={m.profile} className="team-card" style={{ textDecoration: "none", color: "inherit" }}>
                <div className="team-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.portrait} alt={m.name} />
                  {m.hover && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.hover} alt="" aria-hidden="true" loading="lazy" className="work-card-hover" />
                  )}
                  {m.linkedin && (
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="team-card-linkedin"
                      aria-label={`${m.name} on LinkedIn`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <svg width="14" height="14" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                        <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
                      </svg>
                    </a>
                  )}
                  <span className="team-card-btn" aria-hidden="true">+</span>
                </div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </a>
            ))}
            <a href="/careers/" className="team-card" style={{ textDecoration: "none", color: "inherit" }}>
              <div className="team-media" style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "var(--panel)", aspectRatio: "3 / 4" }}>
                <span style={{ fontSize: 64 }}>+</span>
              </div>
              <h3>This could be you...</h3>
              <p>Browse positions</p>
            </a>
          </div>
        </div>
      </section>

      {/* Video Q&A — Hear it from our team */}
      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Hear it from our team
          </span>
          <h2 className="section-title">Hear it from our team</h2>
          <p style={{ fontSize: 18, maxWidth: 900 }}>
            Meet the people who will be working on your project
          </p>
          <div className="team-grid" style={{ marginTop: 32 }}>
            {TEAM_QA_VIDEOS.map((v) => (
              <div key={v.q} className="team-card">
                <h3>{v.q}</h3>
                <video src={v.src} controls playsInline preload="metadata" style={{ width: "100%", borderRadius: 12, marginTop: 12 }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Review badge + AI section */}
      <section>
        <div className="container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${CDN}/images/Google-Review-Badge-White.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730706461&s=e43683f309f37723bac836d7b338a1e3`}
            alt="Google Review Badge White"
            loading="lazy"
            style={{ maxWidth: 220 }}
          />
        </div>
      </section>

      <section className="ai-section">
        <div className="container">
          <span className="ai-eyebrow">Don&apos;t believe the hype?</span>
          <h2>See what AI has to say about us</h2>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <GooeyButton href="/project-planner/">
              Do you like what you&apos;ve seen so far? Start a project
            </GooeyButton>
          </div>
        </div>
      </section>

      {/* Blog carousel */}
      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> Blog
          </span>
          <h2 className="section-title">Articles from inside the studio</h2>
          <div className="blog-grid">
            {studioPosts.map((post) => (
              <a key={post.slug} href={`/web-design-blog/${post.slug}/`} className="blog-card">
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
          <div style={{ marginTop: 40 }}>
            <GooeyButton href="/web-design-blog/">View the Blog</GooeyButton>
          </div>
          <p style={{ marginTop: 32 }}>
            Want to work with this lot?{" "}
            <a href="/careers/">View open roles</a> ·{" "}
            <a href="/culture/">Our culture</a>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
