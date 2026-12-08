"use client";

import { useState } from "react";
import GooeyButton from "./components/GooeyButton";
import WorkCard from "./components/WorkCard";
import CtaBand from "./components/CtaBand";
import { WORK_PROJECTS, HOME_WORK_SLUGS, SERVICES, HOME_BLOG_POSTS } from "./data/site";

const SHOWREEL_DESKTOP =
  "https://servd-made-byshape.b-cdn.net/production/uploads/videos/shape-showreel-2024_looping-v3.mp4";
const SHOWREEL_MOBILE =
  "https://servd-made-byshape.b-cdn.net/production/uploads/videos/showreel-2024-portrait_cropped.mp4";

const LOGO_NAMES = [
  "Gary Neville",
  "Rise at Seven",
  "YMU",
  "Nth Degree",
  "Sketch Studios",
  "Stoneletters",
  "NHS",
  "Blackberry",
  "Sacha Lord",
  "Found",
  "Enabl",
  "Forma",
  "Mysa",
  "Area",
  "Go2",
  "Kent",
  "Time",
  "Loop Interiors",
];

const BLOG_IMAGES = [
  "/images/blog-1.jpg",
  "/images/blog-5.jpg",
  "/images/bag.jpg",
  "/images/phone.jpg",
  "/images/artboard.jpg",
  "/images/shape-cards.jpg",
];

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION)}` },
];

export default function Home() {
  const [openService, setOpenService] = useState<string | null>(null);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [andyOpen, setAndyOpen] = useState(false);

  const featured = HOME_WORK_SLUGS.map(
    (slug) => WORK_PROJECTS.find((p) => p.slug === slug)!
  );

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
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
                onClick={() => setShowreelOpen(true)}
              >
                ▶ Watch our Showreel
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
                <GooeyButton href="/meet-the-team/">Meet the team</GooeyButton>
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
          {[...LOGO_NAMES, ...LOGO_NAMES].map((name, i) => (
            <span key={i}>{name}</span>
          ))}
        </div>
      </section>

      {/* ---------- WORK ---------- */}
      <section id="work">
        <div className="container">
          <div className="work-head">
            <span className="section-label">
              <span className="dot" /> Our Work
            </span>
            <h2 className="work-title">Take a look at our projects</h2>
          </div>

          <div className="work-grid">
            <div className="work-col-left">
              <WorkCard project={featured[0]} />
              <WorkCard project={featured[1]} />
            </div>
            <div className="work-col-right">
              <WorkCard project={featured[2]} />
              <WorkCard project={featured[3]} />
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
                <div className="expertise-intro">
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
              <img src="/images/stoneletters.jpg" alt="Stoneletters" loading="lazy" />
            </div>
            <div>
              <p className="testimonial-quote">
                Shape created something better than I ever could have imagined
              </p>
              <div className="testimonial-author">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/hannah-wessel.jpg" alt="Hannah Wessel" loading="lazy" />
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
                  onClick={() => setAndyOpen(true)}
                >
                  ▶ Hear from Andy, Co-Founder of Shape
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SHARING THE LOVE ---------- */}
      <section className="sharing">
        <div className="container">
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
          <div className="blog-grid">
            {HOME_BLOG_POSTS.map((post, i) => (
              <a
                key={post.slug}
                href={`/web-design-blog/${post.slug}/`}
                className="blog-card"
              >
                <div className="blog-card-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={BLOG_IMAGES[i % BLOG_IMAGES.length]} alt="" loading="lazy" />
                </div>
                <div className="blog-card-body">
                  {post.readTime && <div className="blog-card-read">{post.readTime}</div>}
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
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
        </div>
      </section>

      <CtaBand />

      {/* ---------- SHOWREEL MODAL ---------- */}
      {showreelOpen && (
        <div className="showreel-modal" onClick={() => setShowreelOpen(false)}>
          <div className="showreel-modal-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="showreel-modal-close"
              onClick={() => setShowreelOpen(false)}
            >
              Close ✕
            </button>
            <video src={SHOWREEL_DESKTOP} controls autoPlay playsInline />
          </div>
        </div>
      )}

      {/* ---------- ANDY VIDEO MODAL ---------- */}
      {andyOpen && (
        <div className="showreel-modal" onClick={() => setAndyOpen(false)}>
          <div className="showreel-modal-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="showreel-modal-close"
              onClick={() => setAndyOpen(false)}
            >
              Close ✕
            </button>
            <iframe
              src="https://player.vimeo.com/video/822986690?autoplay=1&loop=1&autopause=0&mute=0&controls=1"
              style={{ width: "100%", height: "100%", border: 0 }}
              allow="autoplay; fullscreen"
              title="Hear from Andy, Co-Founder of Shape"
            />
          </div>
        </div>
      )}
    </>
  );
}
