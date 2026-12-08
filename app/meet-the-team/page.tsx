import CtaBand from "../components/CtaBand";
import GooeyButton from "../components/GooeyButton";
import { HOME_BLOG_POSTS, ANDY_SQUARE, ELLA_PHOTO, NATASIA_SQUARE } from "../data/site";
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

const STUDIO_POSTS = [
  { ...HOME_BLOG_POSTS[1], readTime: "6 min read" }, // Our Culture, Our Value & Our Studio
  { ...HOME_BLOG_POSTS[2], readTime: "10 min read" }, // Why haven't we upscaled our web design business?
  { ...HOME_BLOG_POSTS[5], readTime: "3 min read" }, // Why I chose to work for a small design agency
  { ...HOME_BLOG_POSTS[3], readTime: "4 min read" }, // Why our studio just outside of Manchester works for us
  { ...HOME_BLOG_POSTS[4], readTime: "6 min read" }, // Types of clients we want to work with
  {
    slug: "joe-buckley-why-i-chose-shape",
    title: "Joe Buckley, why I chose Shape",
    readTime: "2 min read",
    excerpt: "I'm the newest addition to the team here at Shape, if you want to get to know me better, go and take a read of my profile. ...",
    image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-37.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341641&s=4e8597f5a100fd70b02e27b8e9106f9a",
    author: "Joe",
    authorImg: `${CDN}/images/profile-images-2024/square/Joe-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887835&s=ad103af45b338c8452657f4d1feccd0b`,
  },
];

export const metadata = {
  title: "Meet the Team | MadeByShape",
  description:
    "Experts at Branding, Websites and SEO — meet the MadeByShape team in our Manchester office.",
};

export default function TeamPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Meet the Team
          </span>
          <h1>Meet the team</h1>
          <p>Experts at Branding, Websites and SEO</p>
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
                <div className="work-card-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.portrait} alt={m.name} loading="lazy" />
                  {m.hover && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.hover} alt="" aria-hidden="true" loading="lazy" className="work-card-hover" />
                  )}
                </div>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </a>
            ))}
            <a href="/careers/" className="team-card" style={{ textDecoration: "none", color: "inherit" }}>
              <div className="work-card-media" style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "var(--panel)" }}>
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
          <h2>
            Don&apos;t believe the hype?
            <br />
            See what AI has to say about us
          </h2>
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
            {STUDIO_POSTS.map((post) => (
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
