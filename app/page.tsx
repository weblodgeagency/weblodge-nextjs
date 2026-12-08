"use client";

import { useEffect, useRef, useState } from "react";
import GooeyButton from "./components/GooeyButton";
import WorkCard from "./components/WorkCard";
import CtaBand from "./components/CtaBand";
import { WORK_PROJECTS, HOME_WORK_SLUGS, SERVICES, HOME_BLOG_POSTS, ANDY_PHOTO, STONELETTERS_IMAGE, HANNAH_PHOTO } from "./data/site";

const SHOWREEL_DESKTOP =
  "https://servd-made-byshape.b-cdn.net/production/uploads/videos/shape-showreel-2024_looping-v3.mp4";
const SHOWREEL_MOBILE =
  "https://servd-made-byshape.b-cdn.net/production/uploads/videos/showreel-2024-portrait_cropped.mp4";

const CLIENT_LOGOS = Array.from({ length: 15 }, (_, i) => `/logos/client-${i}.svg`);

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION)}` },
];

function VideoModal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="showreel-modal" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        className="showreel-modal-close"
        style={{ position: "fixed", top: 16, right: 16, zIndex: 1002, background: "rgba(0,0,0,0.6)", borderRadius: 999, padding: "10px 18px", cursor: "pointer" }}
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
      >
        Close ✕
      </button>
      <div className="showreel-modal-inner" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

export default function Home() {
  const [openService, setOpenService] = useState<string | null>(null);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [andyOpen, setAndyOpen] = useState(false);
  const [testimonialOpen, setTestimonialOpen] = useState(false);
  const blogTrackRef = useRef<HTMLDivElement>(null);

  // Open the showreel modal when arriving via the nav "Watch our Showreel" link.
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === "#showreel") setShowreelOpen(true);
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  const featured = HOME_WORK_SLUGS.map(
    (slug) => WORK_PROJECTS.find((p) => p.slug === slug)!
  );
  const [gary, sketch, nth, ymu] = featured;

  const scrollBlog = (dir: number) => {
    const el = blogTrackRef.current;
    if (el) el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero" id="showreel">
        <div className="container">
          <div className="hero-panel-wrap">
            <div className="hero-panel-video">
              <video autoPlay muted loop playsInline preload="metadata">
                <source src={SHOWREEL_MOBILE} type="video/mp4" media="(max-width: 1023px)" />
                <source src={SHOWREEL_DESKTOP} type="video/mp4" media="(min-width: 1024px)" />
              </video>
              <button
                type="button"
                className="hero-showreel-btn"
                onClick={() => setAndyOpen(true)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ANDY_PHOTO} alt="Andy" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover", verticalAlign: "middle", marginRight: 8 }} />
                Hear from Andy — Co-Founder of Shape
              </button>
            </div>

            <div className="hero-copy">
              <div className="hero-eyebrow">
                <span className="dot" />
                Hiya, we&apos;re Shape <span className="wave">👋</span>
              </div>
              <h1>
                <span className="h1-line">A web design and</span>
                <span className="h1-line">branding agency</span>
                <span className="h1-line">in Manchester</span>
              </h1>
              <div className="hero-actions">
                <GooeyButton href="/work/" dark>
                  View our work
                </GooeyButton>
                <a href="/meet-the-team/" className="text-link">
                  Meet the team →
                </a>
              </div>
              <svg className="notch notch-br" viewBox="0 0 40 40" aria-hidden="true">
                <path d="M40 0H0V40C22 40 40 22 40 0Z" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- STATEMENT ---------- */}
      <section className="statement">
        <div className="container">
          <div className="statement-grid">
            <div className="statement-label">
              <span className="dot" /> Who are we?
            </div>
            <div>
              <p className="statement-text">
                An independent web design and branding agency in Manchester set
                up in 2010 who care, build relationships, have industry
                experience, and win awards.
              </p>
              <div className="statement-actions">
                <GooeyButton href="/about/">About Shape</GooeyButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CLIENT LOGO MARQUEE ---------- */}
      <section className="logo-marquee" aria-label="Our clients">
        <div className="logo-marquee-track">
          {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={src} alt="" loading="lazy" style={{ height: 56, width: "auto" }} />
          ))}
        </div>
      </section>

      {/* ---------- WORK ---------- */}
      <section id="work">
        <div className="container">
          <div className="work-grid">
            <div className="work-col-left">
              <WorkCard project={gary} />
            </div>
            <div className="work-col-right">
              <WorkCard project={sketch} />
            </div>
          </div>

          <div className="work-head">
            <span className="section-label">
              <span className="dot" /> Our Work
            </span>
            <h2 className="work-title">Take a look at our projects</h2>
          </div>

          <div className="work-grid">
            <div className="work-col-left">
              <a href="/contact/" className="work-card like-tile">
                <div className="work-media" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 320, background: "var(--lime)", borderRadius: 24 }}>
                  <h3 style={{ fontSize: 32, textAlign: "center", padding: 32 }}>
                    Like what you see?
                    <br />
                    Contact us
                  </h3>
                </div>
              </a>
              <WorkCard project={ymu} />
            </div>
            <div className="work-col-right">
              <WorkCard project={nth} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- LIKE WHAT YOU SEE? ---------- */}
      <section className="like">
        <div className="container">
          <h2>Like what you see?</h2>
          <GooeyButton href="/contact/">Contact us</GooeyButton>
        </div>
      </section>

      {/* ---------- BLACK EXPERTISE / SERVICES ---------- */}
      <section id="services" className="expertise">
        <div className="container">
          <div className="expertise-inner">
            <div className="container">
              <div className="expertise-head">
                <div className="expertise-label">
                  <span className="dot" /> Our Expertise
                </div>
                <div style={{ display: "flex", gap: 32, flexWrap: "wrap", alignItems: "flex-start" }}>
                  <div style={{ flex: "1 1 320px", minWidth: 280 }}>
                    <div className="hero-panel-video" style={{ aspectRatio: "16/9" }}>
                      <iframe
                        src="https://player.vimeo.com/video/822986690?autoplay=0&loop=1&autopause=0&mute=0&controls=1"
                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                        allow="autoplay; fullscreen"
                        title="Hear from Andy, Co-Founder of Shape"
                      />
                    </div>
                    <p style={{ marginTop: 12, fontSize: 15 }}>Hear from Andy — Co-Founder of Shape</p>
                  </div>
                  <div className="expertise-intro" style={{ flex: "1 1 320px", minWidth: 280 }}>
                    <h2>How we take your business to the next level</h2>
                    <div>
                      <p>
                        We are a digital marketing agency with expertise, and
                        we&apos;re on a mission to help you take the next step in
                        your business.
                      </p>
                      <GooeyButton href="/services/">See all services</GooeyButton>
                    </div>
                  </div>
                </div>
              </div>

              <div className="expertise-list">
                {SERVICES.map((s) => (
                  <div key={s.title}>
                    <button
                      type="button"
                      className="expertise-row"
                      onClick={() =>
                        setOpenService(openService === s.title ? null : s.title)
                      }
                      aria-expanded={openService === s.title}
                    >
                      <span className="expertise-name">{s.title}</span>
                    </button>
                    {openService === s.title && (
                      <div className="expertise-detail">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={s.image} alt={s.title} loading="lazy" style={{ width: "100%", maxWidth: 400, borderRadius: 12, marginBottom: 16 }} />
                        <p>{s.desc}</p>
                        <div className="tags">
                          {s.tags.map((t) => (
                            <span key={t} className="tag">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIAL ---------- */}
      <section className="testimonial">
        <div className="container">
          <div className="testimonial-inner">
            <div className="testimonial-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={STONELETTERS_IMAGE} alt="Stoneletters" loading="lazy" />
            </div>
            <div>
              <p className="testimonial-quote">
                Shape created something better than I ever could have imagined
              </p>
              <div className="testimonial-author">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={HANNAH_PHOTO} alt="Hannah Wessel" loading="lazy" />
                <div>
                  <strong>Hannah Wessel</strong>
                  <span>Co-Founder, Stoneletters</span>
                </div>
              </div>
              <div style={{ marginTop: 28, display: "flex", gap: 16, flexWrap: "wrap" }}>
                <GooeyButton href="/testimonials/">View more testimonials</GooeyButton>
                <button
                  type="button"
                  className="hero-showreel-btn"
                  style={{ position: "static" }}
                  onClick={() => setTestimonialOpen(true)}
                >
                  ▶ Play video
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SHARING THE LOVE ---------- */}
      <section className="sharing">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Sharing the love
          </span>
          <h2>
            A web design agency in Manchester that cares about you and your
            brand, no matter the size or what industry your business is in.
          </h2>
          <p>
            Born in 2010, MadeByShape is an Award-Winning Web Design Agency
            based in Manchester specialising in{" "}
            <a href="/web-design/">Web Design</a>,{" "}
            <a href="/branding/">Branding</a>,{" "}
            <a href="/ecommerce/">eCommerce</a>, Digital Marketing and{" "}
            <a href="/search-engine-optimisation-manchester/">Organic SEO</a>.
          </p>
          <p>
            Our content management system of choice is{" "}
            <a href="/craft-cms/">Craft CMS</a> rather than WordPress, allowing
            you to manage your website pages, content and SEO easily. We&apos;re
            proud to be a verified Craft CMS and{" "}
            <a href="/craft-commerce/">Craft Commerce</a> professional partner.
            And we build <a href="/shopify/">Shopify</a> projects every week, a
            super intuitive eCommerce platform for clients to take their
            business to the next level.
          </p>
          <p>
            So, if you need a professional Manchester Web Design Agency to
            support you with your branding or website design,{" "}
            <a href="/contact/">get in touch</a> with us today.
          </p>
          <GooeyButton href="/contact/">Let&apos;s work together.</GooeyButton>
        </div>
      </section>

      {/* ---------- BLOG ---------- */}
      <section id="blog">
        <div className="container">
          <div className="work-head">
            <span className="section-label">
              <span className="dot" /> Blog
            </span>
            <h2 className="work-title">
              The latest from our design studio
            </h2>
          </div>
          <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
            <button type="button" className="btn btn-dark" onClick={() => scrollBlog(-1)} aria-label="Previous posts">← Prev</button>
            <button type="button" className="btn btn-dark" onClick={() => scrollBlog(1)} aria-label="Next posts">Next →</button>
          </div>
          <div
            ref={blogTrackRef}
            className="blog-grid"
            style={{ display: "flex", overflowX: "auto", gap: 24, scrollSnapType: "x mandatory", paddingBottom: 8 }}
          >
            {HOME_BLOG_POSTS.map((post) => (
              <a
                key={post.slug}
                href={`/web-design-blog/${post.slug}/`}
                className="blog-card"
                style={{ flex: "0 0 min(420px, 85vw)", scrollSnapAlign: "start" }}
              >
                <div className="blog-card-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={post.image} alt="" loading="lazy" />
                </div>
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
            <GooeyButton href="/web-design-blog/">View the blog</GooeyButton>
          </div>
        </div>
      </section>

      {/* ---------- AI SECTION ---------- */}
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

      <CtaBand />

      {/* ---------- SHOWREEL MODAL ---------- */}
      {showreelOpen && (
        <VideoModal title="Watch our Showreel" onClose={() => setShowreelOpen(false)}>
          <video src={SHOWREEL_DESKTOP} controls autoPlay playsInline />
        </VideoModal>
      )}

      {/* ---------- ANDY VIDEO MODAL ---------- */}
      {andyOpen && (
        <VideoModal title="Hear from Andy, Co-Founder of Shape" onClose={() => setAndyOpen(false)}>
          <iframe
            src="https://player.vimeo.com/video/822986690?autoplay=1&loop=1&autopause=0&mute=0&controls=1"
            style={{ width: "100%", height: "100%", border: 0 }}
            allow="autoplay; fullscreen"
            title="Hear from Andy, Co-Founder of Shape"
          />
        </VideoModal>
      )}

      {/* ---------- TESTIMONIAL VIDEO MODAL ---------- */}
      {testimonialOpen && (
        <VideoModal title="Testimonial video" onClose={() => setTestimonialOpen(false)}>
          <iframe
            src="https://player.vimeo.com/video/743096229?autoplay=1&loop=1&autopause=0&mute=0&controls=1"
            style={{ width: "100%", height: "100%", border: 0 }}
            allow="autoplay; fullscreen"
            title="Testimonial video"
          />
        </VideoModal>
      )}
    </>
  );
}
