"use client";

import { useEffect, useRef, useState } from "react";
import GooeyButton from "../components/GooeyButton";
import BlogCarousel, { type BlogCarouselPost } from "../components/BlogCarousel";
import PhotoStrip from "../components/PhotoStrip";
import VideoPlayer from "../components/VideoPlayer";
import WorkCard from "../components/WorkCard";
import { BLOG_PAGE_POSTS } from "../data/blog-pages";
import { ARCHIVE_PROJECTS, WORK_PROJECTS, type WorkProject } from "../data/site";
import { TEAM_QA_VIDEOS } from "../data/team";
import { PROFILE_BLOG_PAGE1, type RichSeg, type TeamProfile } from "../data/team-profiles";

// Round 29 (Worker A, 2026-12-09): team profile pages, built from the
// FRESH live madebyshape.co.uk /about/<slug>/ HTML (fetched 2026-12-09,
// saved under ~/workspace/r29/live-html-profiles/). Live page structure:
//   - full-bleed hero banner photo (h-screen-fix) with the name/role H2
//     overlaid at the bottom (name white, role grey)
//   - intro: left column H3 + "Get to know <First>" button (#profile-text),
//     right column the intro paragraphs
//   - facts strip (mobile, lg:hidden) — one fact pill + a refresh button
//     that steps BACKWARDS through the list (live Alpine `facts` data is
//     just `{ active: 0 }` — NO auto-cycle; the button does
//     `active = active === 0 ? n-1 : active - 1`)
//   - Q&A (#profile-text): left column H3 questions + paragraphs, right
//     sticky column (lg only) with the portrait card (same profileHover
//     200ms fun-photo cycle as the team cards) + the facts strip again
//   - "Latest work from <First>" carousel (eyebrow "Related Work") +
//     "Get in touch today" button to /contact/
//   - "Articles from <First>" blog carousel (eyebrow "Blog", H2
//     "Articles<br>from <First>")
//   - video Q&A "Meet the people who will be working on your project"
//     (the same 4 TEAM_QA_VIDEOS as /meet-the-team/)
//   - "Who next?" card linking to the next member (live's own mapping,
//     in the data file) with that member's photo
//   - 6-photo strip + the "See what AI has to say about us" section
//     (the "Do you like what you see?" CTA band is global, in SiteFooter)
// The "You" card links to /about/want-to-work-at-madebyshape/, and Jason's
// copy links to /about/sully/ (Jason's dog, who has a live profile page),
// so both are built with the same template. Mark Hayes has NO fun photos
// and a placeholder portrait on live — the replica's team.ts still holds
// 6 stale hover images for him, so portrait/hover come from the fresh
// live extraction in team-profiles.ts, NOT from team.ts.

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape’s website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION)}` },
];

const LINKEDIN_SVG_PATH =
  "M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z";

const REFRESH_SVG_PATH =
  "M142.9 142.9c-17.5 17.5-30.1 38-37.8 59.8l-60.3-21.3c10.8-30.7 28.4-59.4 52.8-83.8 87.5-87.5 229.3-87.5 316.8 0L472 40l24 24v160H336l-24-24 57.1-57.1c-62.5-62.5-163.8-62.5-226.3 0zm0 226.3c62.5 62.5 163.8 62.5 226.3 0 17.5-17.5 30.1-38 37.8-59.8l60.4 21.3c-10.8 30.6-28.4 59.3-52.9 83.7-87.5 87.5-229.3 87.5-316.7 0L40 472l-24-24V288h160l24 24-57.1 57.1z";

const QUOTE_SVG_PATH =
  "M0 6.646C0 3.107 2.531 1.002 4.11.032c.2-.123.416.133.262.312A8.202 8.202 0 002.92 2.777 4.023 4.023 0 110 6.647zm8.955 0c0-3.539 2.531-5.644 4.11-6.613.2-.123.416.132.263.31a8.202 8.202 0 00-1.454 2.434 4.023 4.023 0 11-2.92 3.87z";

function internalHref(href: string): string {
  // Live copy links to madebyshape.co.uk pages; the replica serves the
  // same paths itself, so rewrite them to relative links.
  if (href.startsWith("https://madebyshape.co.uk/")) {
    return href.slice("https://madebyshape.co.uk".length);
  }
  return href;
}

function RichPara({ segs }: { segs: RichSeg[] }) {
  return (
    <>
      {segs.map((s, i) =>
        s.href ? (
          <a key={i} href={internalHref(s.href)} className="profile-inline-link">
            {s.t}
          </a>
        ) : (
          <span key={i}>{s.t}</span>
        ),
      )}
    </>
  );
}

// Live facts strip: one pill + a round refresh button that steps backwards
// (active === 0 ? last : active - 1). No auto-cycle on live.
function FactsStrip({ facts }: { facts: string[] }) {
  const [active, setActive] = useState(0);
  if (facts.length === 0) return null;
  return (
    <div className="profile-facts">
      <a
        href="#"
        className="profile-facts-btn"
        onClick={(e) => {
          e.preventDefault();
          setActive((a) => (a === 0 ? facts.length - 1 : a - 1));
        }}
        aria-label="Show random fact"
      >
        <span className="sr-only">Show random fact</span>
        <svg width="16" height="16" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
          <path d={REFRESH_SVG_PATH} />
        </svg>
      </a>
      <div className="profile-facts-pill">{facts[active]}</div>
    </div>
  );
}

// Portrait card for the sticky Q&A sidebar: same structure and 200ms
// fun-photo cycle as the team cards (see meet-the-team TeamCard).
function ProfileCard({ profile }: { profile: TeamProfile }) {
  const fun = profile.hover;
  const [funIndex, setFunIndex] = useState(0);
  const cycleRef = useRef<number | null>(null);
  const stopCycle = () => {
    if (cycleRef.current !== null) {
      window.clearInterval(cycleRef.current);
      cycleRef.current = null;
    }
  };
  const startCycle = () => {
    stopCycle();
    if (fun.length < 2) return;
    cycleRef.current = window.setInterval(() => {
      setFunIndex((i) => (i + 1) % fun.length);
    }, 200);
  };
  useEffect(() => {
    startCycle();
    return stopCycle;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const portrait = profile.portrait;
  if (!portrait) return null;
  return (
    <div className="r8-team-card" onMouseEnter={startCycle} onMouseLeave={stopCycle}>
      <a href={`/about/${profile.slug}/`} className="r8-team-card-link">
        <span className="sr-only">{profile.short}&apos;s profile</span>
      </a>
      <div className="r8-team-card-controls">
        {profile.linkedin && (
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="r8-team-linkedin">
            <span className="sr-only">MadeByShape</span>
            <svg width="14" height="14" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
              <path d={LINKEDIN_SVG_PATH} />
            </svg>
          </a>
        )}
      </div>
      <div className="r8-team-media">
        {fun.length > 0 && (
          <div className="r8-team-hover-stack">
            {fun.map((f, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={f.src}
                src={f.src}
                alt={f.alt}
                loading="lazy"
                style={{ display: i === funIndex ? undefined : "none" }}
              />
            ))}
          </div>
        )}
        <div className="r8-team-portrait-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={portrait.src} alt={portrait.alt} loading="lazy" />
        </div>
      </div>
    </div>
  );
}

function findWorkProject(slug: string): WorkProject | undefined {
  return (
    WORK_PROJECTS.find((p) => p.slug === slug) ?? ARCHIVE_PROJECTS.find((p) => p.slug === slug)
  );
}

function findBlogPost(slug: string) {
  for (const page of Object.values(BLOG_PAGE_POSTS)) {
    const p = page.find((x) => x.slug === slug);
    if (p) return p;
  }
  return null;
}

function WorkCarousel({ slugs }: { slugs: string[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const projects = slugs
    .map((s) => findWorkProject(s))
    .filter((p): p is WorkProject => Boolean(p));
  if (projects.length === 0) return null;
  const scroll = (dir: number) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };
  return (
    <>
      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        <a
          href="#"
          className="carousel-nav-btn"
          onClick={(e) => {
            e.preventDefault();
            scroll(-1);
          }}
          aria-label="Previous Slide"
        >
          <span className="sr-only">Previous Slide</span>
          <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
            <path d="M25.4 278.6L2.7 256l22.6-22.6 144-144L192 66.7l45.2 45.3-22.6 22.6-89.4 89.4H448v64H125.3l89.4 89.4 22.5 22.6-45.2 45.3-22.6-22.6-144-144z" />
          </svg>
        </a>
        <a
          href="#"
          className="carousel-nav-btn"
          onClick={(e) => {
            e.preventDefault();
            scroll(1);
          }}
          aria-label="Next Slide"
        >
          <span className="sr-only">Next Slide</span>
          <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
            <path d="M422.6 278.6l22.7-22.6-22.6-22.6-144-144L256 66.7 210.8 112l22.6 22.6 89.4 89.4H0v64h322.7l-89.4 89.4-22.5 22.6 45.2 45.3 22.6-22.6 144-144z" />
          </svg>
        </a>
      </div>
      <div
        ref={trackRef}
        className="profile-work-track"
        style={{ display: "flex", gap: 24, overflowX: "auto", scrollSnapType: "x mandatory" }}
      >
        {projects.map((p) => (
          <div
            key={p.slug}
            style={{ flex: "0 0 min(420px, 85vw)", scrollSnapAlign: "start" }}
          >
            <WorkCard project={p} />
          </div>
        ))}
      </div>
    </>
  );
}

export default function ProfilePage({ profile }: { profile: TeamProfile }) {
  const blogPosts: BlogCarouselPost[] = profile.blog
    .map((b) => {
      const p = findBlogPost(b.slug);
      if (p) {
        return {
          slug: b.slug,
          title: p.title,
          excerpt: b.excerpt,
          author: p.author,
          authorImg: p.authorImg,
          readTime: p.readTime,
          image: p.image,
        };
      }
      const p1 = PROFILE_BLOG_PAGE1[b.slug];
      if (!p1) return null;
      return {
        slug: b.slug,
        title: p1.title,
        excerpt: b.excerpt,
        author: p1.author,
        authorImg: p1.authorImg,
        readTime: p1.readTime,
        image: p1.image,
      };
    })
    .filter((p): p is BlogCarouselPost => Boolean(p));

  return (
    <>
      <style>{`
        .profile-hero{position:relative;overflow:hidden;display:flex;align-items:flex-end;background:#f5f5f5;height:100vh;min-height:560px}
        .profile-hero-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center}
        .profile-hero-shade{position:absolute;top:0;left:0;width:100%;height:240px;opacity:.8;background:linear-gradient(to bottom,#010202,transparent);z-index:2}
        .profile-hero-inner{position:relative;z-index:3;width:100%;padding-bottom:64px}
        .profile-hero h2{font-size:clamp(36px,4.5vw,64px);line-height:1;letter-spacing:-.025em;font-weight:700;margin:0;color:#fff}
        .profile-hero h2 .profile-hero-role{display:block;color:#d4d4d4;margin-top:8px}
        .profile-intro-h3{font-size:clamp(24px,2.5vw,40px);line-height:1;letter-spacing:-.025em;font-weight:600;margin:0 0 40px}
        .profile-body-p{font-size:16px;line-height:1.75;font-weight:300;margin:0 0 24px}
        @media(min-width:1280px){.profile-body-p{font-size:18px}}
        .profile-inline-link{text-decoration:underline;text-underline-offset:2px}
        .profile-qa-h3{font-size:20px;line-height:1.3;font-weight:600;margin:0 0 12px}
        @media(min-width:1024px){.profile-qa-h3{font-size:24px}}
        .profile-facts{display:flex;gap:8px;align-items:stretch}
        .profile-facts-btn{width:48px;height:48px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;background:#f5f5f5;color:#010202;transition:transform .4s}
        .profile-facts-btn:hover{transform:rotate(180deg)}
        .profile-facts-pill{height:48px;border-radius:999px;flex:1;display:flex;align-items:center;justify-content:center;background:#f5f5f5;padding:0 16px;line-height:1;text-align:center;font-size:15px}
        .profile-work-track{scrollbar-width:none}
        .profile-work-track::-webkit-scrollbar{display:none}
        .profile-next-img{width:100%;height:60vh;min-height:420px;object-fit:cover;object-position:center;border-radius:24px;display:block}
        @media(min-width:1024px){.profile-next-img{border-radius:32px}}
        .profile-next-chip{position:absolute;top:24px;left:24px;z-index:2;display:inline-flex;align-items:center;gap:8px;background:#fff;border-radius:12px 12px 12px 0;padding:8px 16px;font-size:15px;font-weight:300}
        @media(min-width:1024px){.profile-next-chip{top:40px;left:40px}}
        .profile-next-chip .dot{width:6px;height:6px;border-radius:999px;background:#010202}
        .profile-next-name{display:inline-block;background:#fff;border-radius:0 24px 24px 0;padding:8px 20px 8px 12px;margin:-18px 0 0 0;font-size:clamp(24px,3vw,48px);line-height:1;letter-spacing:-.025em;font-weight:700;position:relative;z-index:2}
        .profile-next-name .profile-next-role{display:block;color:#d4d4d4;margin-top:4px}
      `}</style>

      {/* Hero banner */}
      <div className="profile-hero">
        {profile.heroImg && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={profile.heroImg.src} alt={profile.heroImg.alt} className="profile-hero-img" />
        )}
        <div className="profile-hero-shade" />
        <div className="profile-hero-inner">
          <div className="container">
            <h2>
              {profile.name}
              {profile.role && <span className="profile-hero-role">{profile.role}</span>}
            </h2>
          </div>
        </div>
      </div>

      {/* Intro */}
      <section>
        <div className="container" style={{ paddingTop: 40, paddingBottom: 40 }}>
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            <div style={{ width: "100%" }} className="profile-intro-left">
              {profile.introHeading && (
                <h3 className="profile-intro-h3">{profile.introHeading}</h3>
              )}
              {profile.buttonLabel && (
                <div style={{ marginBottom: 20 }}>
                  <GooeyButton href="#profile-text">{profile.buttonLabel}</GooeyButton>
                </div>
              )}
            </div>
            <div style={{ width: "100%" }}>
              {profile.intro.map((para, i) => (
                <p key={i} className="profile-body-p">
                  <RichPara segs={para} />
                </p>
              ))}
            </div>
          </div>
          {/* Mobile facts strip (live: lg:hidden) */}
          <div className="profile-facts-mobile" style={{ marginTop: 8 }}>
            <FactsStrip facts={profile.favourites} />
          </div>
        </div>
      </section>
      <style>{`
        @media(min-width:1024px){
          .profile-intro-left{width:56.25%!important;padding-right:64px}
          .profile-intro-left + div{width:43.75%!important}
          .profile-facts-mobile{display:none}
        }
      `}</style>

      {/* Q&A */}
      <section>
        <div className="container" style={{ paddingBottom: 80 }}>
          <div id="profile-text" />
          <div style={{ borderTop: "1px solid #f5f5f5", paddingTop: 64 }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between" }}>
              <div style={{ width: "100%" }} className="profile-qa-left">
                {profile.qa.map((item, i) => (
                  <div key={i} style={{ marginBottom: 40 }}>
                    <h3 className="profile-qa-h3">{item.q}</h3>
                    {item.paras.map((para, j) => (
                      <p key={j} className="profile-body-p">
                        <RichPara segs={para} />
                      </p>
                    ))}
                  </div>
                ))}
              </div>
              <div className="profile-qa-side">
                <div style={{ position: "sticky", top: 40, display: "flex", flexDirection: "column", gap: 24 }}>
                  <ProfileCard profile={profile} />
                  <FactsStrip facts={profile.favourites} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <style>{`
        .profile-qa-side{display:none}
        @media(min-width:1024px){
          .profile-qa-left{width:56.25%!important}
          .profile-qa-side{display:block;width:31.25%!important}
        }
        @media(min-width:1280px){.profile-qa-side{width:25%!important}}
      `}</style>

      {/* Latest work */}
      {profile.work.length > 0 && (
        <section>
          <div className="container" style={{ paddingBottom: 80 }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "flex-end",
                marginBottom: 40,
              }}
            >
              <div>
                <span className="section-label">
                  <span className="dot" /> Related Work
                </span>
                <h2 className="section-title">Latest work from {profile.short}</h2>
              </div>
              <div style={{ marginTop: 12 }}>
                <GooeyButton href="/contact/">Get in touch today</GooeyButton>
              </div>
            </div>
            <WorkCarousel slugs={profile.work} />
          </div>
        </section>
      )}

      {/* Articles */}
      {blogPosts.length > 0 && (
        <section>
          <div className="container" style={{ paddingBottom: 80 }}>
            <div style={{ display: "flex", flexWrap: "wrap" }}>
              <div style={{ width: "100%", marginBottom: 40 }} className="profile-blog-head">
                <span className="section-label">
                  <span className="dot" /> Blog
                </span>
                <h2 className="section-title">
                  Articles
                  <br />
                  from {profile.short}
                </h2>
              </div>
              <div style={{ width: "100%" }} className="profile-blog-body">
                <BlogCarousel posts={blogPosts} viewBlogLabel="View the Blog" />
              </div>
            </div>
          </div>
        </section>
      )}
      <style>{`
        @media(min-width:1024px){
          .profile-blog-head{width:25%!important;margin-bottom:0!important}
          .profile-blog-body{width:75%!important}
        }
      `}</style>

      {/* Video Q&A */}
      <section>
        <div className="container" style={{ paddingBottom: 80 }}>
          <span className="section-label">
            <span className="dot" /> Hear it from our team
          </span>
          <h2 className="section-title">Meet the people who will be working on your project</h2>
          <div className="team-grid" style={{ marginTop: 32 }}>
            {TEAM_QA_VIDEOS.map((v) => (
              <div key={v.q}>
                <VideoPlayer src={v.src} poster={v.thumb} portrait autoPlay={false} qaPlayer />
                <div style={{ position: "relative", marginTop: 32 }}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 17 11"
                    fill="currentColor"
                    aria-hidden="true"
                    style={{ position: "absolute", top: 0, left: 0 }}
                  >
                    <path d={QUOTE_SVG_PATH} />
                  </svg>
                  <h2 style={{ fontSize: 20, lineHeight: 1.3, fontWeight: 600, paddingLeft: 40, margin: 0 }}>
                    {v.q}
                  </h2>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who next? */}
      {profile.nextImg && (
        <section>
          <div className="container" style={{ paddingBottom: 80 }}>
            <a href={`/about/${profile.next}/`} style={{ display: "block", position: "relative" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.nextImg.src} alt={profile.nextImg.alt} className="profile-next-img" />
              <span className="profile-next-chip">
                <span className="dot" /> Who next?
              </span>
              <span className="profile-next-name">
                {profile.nextName}
                {profile.nextRole && <span className="profile-next-role">{profile.nextRole}</span>}
              </span>
            </a>
          </div>
        </section>
      )}

      <PhotoStrip />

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
        </div>
      </section>
    </>
  );
}
