"use client";

import { useEffect, useRef, useState } from "react";
import GooeyButton from "./components/GooeyButton";
import WorkCard from "./components/WorkCard";
import PhotoStrip from "./components/PhotoStrip";
import VimeoModal from "./components/VimeoModal";
import AiSocialLinks from "./components/AiSocialLinks";
import WorkTogetherMarquee from "./components/WorkTogetherMarquee";
import { WORK_PROJECTS, HOME_WORK_SLUGS, SERVICES, HOME_BLOG_POSTS, ANDY_PHOTO, STONELETTERS_IMAGE, HANNAH_PHOTO } from "./data/site";
import { blogImageAlt, blogAvatarAlt } from "./data/blog-post-meta";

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

export default function Home() {
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [andyOpen, setAndyOpen] = useState(false);
  const [testimonialOpen, setTestimonialOpen] = useState(false);
  const blogTrackRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [heroPlaying, setHeroPlaying] = useState(true);
  const [heroMuted, setHeroMuted] = useState(true);
  // First-frame gate (round 10): the showreel's own first ~1s of frames
  // are blank beige (verified: the desktop file's t=0 frame is a plain
  // beige field; the FORMA "BRINGING IDEAS TO LIFE" shot starts at ~0.9s),
  // and the poster attribute is dropped the moment autoplay starts — so
  // the container backgroundImage alone only covers the hero until the
  // video's first frame arrives, after which the beige frames show through
  // for as long as the 24 MB file takes to buffer. The video therefore
  // stays transparent (opacity 0, poster frame showing through from the
  // container background) until its currentTime has passed the beige
  // intro, then fades in. Once set it never resets, so looping keeps the
  // video visible exactly as live (live shows the beige frames each loop).
  const [heroFrameReady, setHeroFrameReady] = useState(false);

  // Live hero video controls: the live showreel modal's round Play/Pause
  // and Mute/Unmute buttons (bottom-6, w-10 h-10, dark translucent circle,
  // sr-only "Play/Pause video" / "Mute/Unmute video"), wired to the hero
  // <video>. Both sit bottom-left so they never cover the "Hear from
  // Andy" pill at bottom-right.
  const toggleHeroPlay = () => {
    const v = heroVideoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setHeroPlaying(true);
    } else {
      v.pause();
      setHeroPlaying(false);
    }
  };
  const toggleHeroMute = () => {
    const v = heroVideoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setHeroMuted(v.muted);
  };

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
            <div
              className="hero-panel-video"
              style={{
                // First-paint frame: both showreel files have their moov
                // atom at the END of the file (desktop moov at byte
                // 23,937,320 of 24,003,795; portrait moov at 4,610,420 of
                // 4,622,276), so the browser cannot play a single frame
                // until it has fetched the file tail — on a fresh load the
                // <video> sat on its blank panel background for ~10s while
                // the poster was dropped once autoplay started. Painting
                // the poster frame as the container background puts the
                // "BRINGING IDEAS TO LIFE" frame on screen at first paint
                // no matter how long the video takes to start moving.
                backgroundImage: "url(/showreel-poster.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Live hero video markup: plain autoplay/muted/loop video
                  with two <source> children (portrait ≤1023px, desktop
                  ≥1024px), no controls — exactly as live. preload="auto"
                  (the live loading="lazy" attribute is not emittable by
                  React; preload="none" stalls autoplay and leaves the hero
                  stuck on its first frame). The poster is frame ~1s of the
                  desktop showreel itself, so the hero shows content
                  immediately while the 24 MB video buffers instead of a
                  blank beige box. The <video> starts at opacity 0 (see
                  heroFrameReady above): its own first frames are blank
                  beige, so it stays hidden behind the container's poster
                  background until playback has passed the beige intro. */}
              <video
                ref={heroVideoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/showreel-poster.jpg"
                style={{
                  opacity: heroFrameReady ? 1 : 0,
                  transition: "opacity 0.4s ease",
                }}
                onPlay={() => setHeroPlaying(true)}
                onPause={() => setHeroPlaying(false)}
                onTimeUpdate={(e) => {
                  if (!heroFrameReady && e.currentTarget.currentTime > 0.9) {
                    setHeroFrameReady(true);
                  }
                }}
              >
                <source src={SHOWREEL_MOBILE} type="video/mp4" media="(max-width: 1023px)" />
                <source src={SHOWREEL_DESKTOP} type="video/mp4" media="(min-width: 1024px)" />
              </video>
              <button
                type="button"
                className="hero-video-btn"
                style={{ left: 16 }}
                onClick={toggleHeroPlay}
                aria-label="Play/Pause video"
              >
                <span className="sr-only">Play/Pause video</span>
                {heroPlaying ? (
                  <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                    <path d="M128 32h-64a32 32 0 0 0-32 32v384a32 32 0 0 0 32 32h64a32 32 0 0 0 32-32V64a32 32 0 0 0-32-32zm192 0h-64a32 32 0 0 0-32 32v384a32 32 0 0 0 32 32h64a32 32 0 0 0 32-32V64a32 32 0 0 0-32-32z" />
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                    <path d="M384 256L0 32v448l384-224z" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                className="hero-video-btn"
                style={{ left: 68 }}
                onClick={toggleHeroMute}
                aria-label="Mute/Unmute video"
              >
                <span className="sr-only">Mute/Unmute video</span>
                {heroMuted ? (
                  <svg width="14" height="14" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true">
                    <path d="M48.4 14.8L29.4.1 0 38l19 14.7 572.5 444.5 19 14.7 29.4-37.9-19-14.7-95.1-73.8C557 351.3 576 305.9 576 256c0-62.8-30.2-118.6-76.8-153.6l-28.8 38.4c35 26.3 57.6 68.1 57.6 115.2 0 38.8-15.3 74-40.3 99.9l-38.2-29.7c18.8-17.5 30.5-42.5 30.5-70.2 0-31.4-15.1-59.3-38.4-76.8l-28.8 38.4c11.7 8.8 19.2 22.7 19.2 38.4s-7.5 29.6-19.2 38.4l5.9 7.9-66.7-51.8V32h-48l-108.8 96.7L48.4 14.8zM352 373.3L81.2 160H32v192h128l144 128h48V373.3z" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true">
                    <path d="M336 0v512L96 320H0V192h96L336 0zM448 256l96-96v192l-96-96zm64-128l32-32v320l-32-32V128z" />
                  </svg>
                )}
              </button>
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
              {/* h1 size (round 10): the live h1 scale is 40/36/48/60/72/96px
                  (text-2-5xl/sm:text-4xl/md:text-5xl/xl:text-6xl/
                  2xl:text-7xl/4xl:text-8xl in Oldschool Grotesk Bold,
                  measured from their CSS + font metrics), but the replica's
                  .hero h1 in globals.css runs one step larger at xl/2xl
                  (72px at 1440 vs live 60px), which makes the white intro
                  box ~117px too wide — its right edge lands at 637px of the
                  1312px panel while the FORMA frame's "BRINGING" starts at
                  537px, so the box covers "BRI"/"IDE". This inline clamp
                  reproduces live's scale at the widths that matter
                  (57.6px @1440, 72px @1920) and keeps the box narrow
                  enough for the full "BRINGING IDEAS TO LIFE" text to
                  clear it at every desktop width (verified in the local
                  render). The proper fix is the .hero h1 scale in
                  globals.css — see the round-10 report. */}
              <h1 style={{ fontSize: "clamp(36px, 3.9vw, 70px)" }}>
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
          <div className="work-head">
            <span className="section-label">
              <span className="dot" /> Our Work
            </span>
            <h2 className="work-title">Take a look at our projects</h2>
          </div>

          {/* Live homepage work order: Gary, Sketch, "Like what you see?"
              tile 3rd, Nth Degree, YMU — flat grid in DOM order. */}
          <div className="work-grid">
            <div className="work-grid-item work-grid-first">
              <WorkCard project={gary} />
            </div>
            <div className="work-grid-item">
              <WorkCard project={sketch} />
            </div>
            <div className="work-grid-item">
              <a href="/contact/" className="work-card like-tile">
                <div className="work-media" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 320, background: "var(--lime)", borderRadius: 24 }}>
                  <h2 style={{ fontSize: 32, textAlign: "center", padding: 32 }}>
                    Like what you see?
                    <br />
                    Contact us
                  </h2>
                </div>
              </a>
            </div>
            <div className="work-grid-item">
              <WorkCard project={nth} />
            </div>
            <div className="work-grid-item">
              <WorkCard project={ymu} videoModalId="822986690" />
            </div>
          </div>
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
                        src="https://player.vimeo.com/video/743096229?autoplay=0&loop=1&autopause=0&mute=0&controls=1"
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
                  <a key={s.title} href={s.href} className="expertise-card">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.image} alt={s.title} loading="lazy" />
                    <div className="expertise-card-body">
                      <h3>{s.title}</h3>
                      <p>{s.desc}</p>
                    </div>
                  </a>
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
            <button type="button" className="carousel-nav-btn" onClick={() => scrollBlog(-1)} aria-label="Previous Slide">
              <span className="sr-only">Previous Slide</span>
              <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                <path d="M25.4 278.6L2.7 256l22.6-22.6 144-144L192 66.7l45.2 45.3-22.6 22.6-89.4 89.4H448v64H125.3l89.4 89.4 22.5 22.6-45.2 45.3-22.6-22.6-144-144z" />
              </svg>
            </button>
            <button type="button" className="carousel-nav-btn" onClick={() => scrollBlog(1)} aria-label="Next Slide">
              <span className="sr-only">Next Slide</span>
              <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                <path d="M422.6 278.6l22.7-22.6-22.6-22.6-144-144L256 66.7 210.8 112l22.6 22.6 89.4 89.4H0v64h322.7l-89.4 89.4-22.5 22.6 45.2 45.3 22.6-22.6 144-144z" />
              </svg>
            </button>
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
                  <img className="blog-card-photo" src={post.image} alt={blogImageAlt(post.slug, post.image)} loading="eager" />
                  {post.authorImg && (
                    <span className="blog-card-avatar-notch">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="blog-card-avatar" src={post.authorImg} alt={blogAvatarAlt(post.author, post.authorImg)} loading="lazy" />
                    </span>
                  )}
                </div>
                <div className="blog-card-body">
                  {post.readTime && <div className="blog-card-read">{post.readTime}</div>}
                  {/* Live card titles are plain text inside the link, not a
                      heading — same 20px/700 styling as .blog-card h2. */}
                  <span style={{ display: "block", fontSize: 20, lineHeight: 1.25, letterSpacing: "-0.02em", fontWeight: 700, margin: "0 0 10px" }}>{post.title}</span>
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

      {/* ---------- "LET'S WORK TOGETHER" TICKER + PHOTO STRIP ---------- */}
      {/* Live homepage order: blog → ticker → photo strip → AI → footer. */}
      <WorkTogetherMarquee />

      <PhotoStrip />

      {/* ---------- AI SECTION ---------- */}
      <section className="ai-section">
        <div className="container">
          <span className="ai-eyebrow">Don&apos;t believe the hype?</span>
          <h1>See what AI has to say about us</h1>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
          {/* Live: five "MadeByShape" social links follow the four AI
              buttons (LinkedIn, X, GitHub, Instagram, Behance). */}
          <AiSocialLinks />
        </div>
      </section>


      {/* ---------- SHOWREEL MODAL ---------- */}
      {showreelOpen && (
        <VimeoModal videoId="922839949" title="Watch our Showreel" onClose={() => setShowreelOpen(false)} />
      )}

      {/* ---------- ANDY VIDEO MODAL ---------- */}
      {/* Live homepage: the "Hear from Andy" video is Vimeo 743096229.
          Always mounted (hidden until opened) so its iframe is in the
          built HTML, as on the live homepage. */}
      <VimeoModal videoId="743096229" title="Hear from Andy, Co-Founder of Shape" onClose={() => setAndyOpen(false)} visible={andyOpen} />

      {/* ---------- TESTIMONIAL VIDEO MODAL ---------- */}
      {/* Live homepage: the Stoneletters testimonial video is Vimeo
          822986690 — the second of the two 822986690 "Play video" pills
          on the page (the other is the YMU card). Always mounted. */}
      <VimeoModal videoId="822986690" title="Testimonial video" onClose={() => setTestimonialOpen(false)} visible={testimonialOpen} />
    </>
  );
}
