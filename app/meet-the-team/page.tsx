"use client";

import { useEffect, useRef, useState } from "react";
import CtaBand from "../components/CtaBand";
import GooeyButton from "../components/GooeyButton";
import BlogCarousel from "../components/BlogCarousel";
import PhotoStrip from "../components/PhotoStrip";
import VideoPlayer from "../components/VideoPlayer";
import { BLOG_PAGE_POSTS } from "../data/blog-pages";
import { TEAM_MEMBERS, TEAM_QA_VIDEOS, type TeamMember } from "../data/team";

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

const LINKEDIN_SVG_PATH =
  "M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z";

const PLUS_SVG_PATH =
  "M240 64V48h-32v192H16v32h192v192h32V272h192v-32H240V64z";

// Corner-notch SVG from the live card chip (quarter-circle, 100x100).
const NOTCH_SVG_PATH = "M98.1 0h1.9v51.9h-1.9c0-27.6-22.4-50-50-50V0h50z";

function TeamChip({ short, role }: { short: string; role: string }) {
  return (
    <div className="r8-team-chip">
      <svg className="r8-team-chip-notch r8-team-chip-notch-tl" viewBox="0 0 100 100" aria-hidden="true">
        <path d={NOTCH_SVG_PATH} />
      </svg>
      <svg className="r8-team-chip-notch r8-team-chip-notch-br" viewBox="0 0 100 100" aria-hidden="true">
        <path d={NOTCH_SVG_PATH} />
      </svg>
      <div>
        <div className="r8-team-chip-name">{short}</div>
        <div className="r8-team-chip-role">{role}</div>
      </div>
    </div>
  );
}

// Live team member card, as on madebyshape.co.uk /about and /meet-the-team:
// fun hover photos stacked UNDER the portrait (the portrait fades out on
// hover, revealing them cycling), a white chip bottom-left overlapping the
// portrait holding the FIRST name + role with corner notches, and "+" and
// LinkedIn controls top-right.
export function TeamCard({ member }: { member: TeamMember }) {
  const fun = member.hoverImages ?? [];
  const portraitAlt = member.portraitAlt ?? `${member.short} portrait madebyshape`;
  return (
    <div className="r8-team-card">
      <a href={member.profile} className="r8-team-card-link" aria-label={`${member.short}'s profile`}>
        <span className="sr-only">{member.short}&apos;s profile</span>
      </a>
      <div className="r8-team-card-controls">
        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noreferrer"
            className="r8-team-linkedin"
            aria-label={`${member.name} on LinkedIn`}
          >
            <span className="sr-only">MadeByShape</span>
            <svg width="14" height="14" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
              <path d={LINKEDIN_SVG_PATH} />
            </svg>
          </a>
        )}
        <a href={member.profile} className="r8-team-plus" aria-label={`${member.short}'s profile`}>
          <span className="sr-only">{member.short}&apos;s profile</span>
          <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
            <path d={PLUS_SVG_PATH} />
          </svg>
        </a>
      </div>
      <div className="r8-team-media">
        {fun.length > 0 && (
          <div className="r8-team-hover-stack" aria-hidden="true">
            {fun.map((f, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={f.src}
                src={f.src}
                alt={f.alt}
                loading="lazy"
                style={{ animationDuration: `${fun.length}s`, animationDelay: `${i}s` }}
              />
            ))}
          </div>
        )}
        <div className="r8-team-portrait-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={member.portrait} alt={portraitAlt} loading="lazy" />
        </div>
      </div>
      <TeamChip short={member.short} role={member.role} />
    </div>
  );
}

// "You" card that ends the live /about team carousel (want-to-work card).
function YouCard() {
  return (
    <div className="r8-team-card">
      <a href="/careers/" className="r8-team-card-link" aria-label="Want to work at Shape?">
        <span className="sr-only">Want to work at Shape?</span>
      </a>
      <div className="r8-team-media r8-team-you">
        <span className="r8-team-you-plus" aria-hidden="true">+</span>
      </div>
      <TeamChip short="You" role="Want to work at Shape?" />
    </div>
  );
}

// Real looping carousel: "Previous Slide" / "Next Slide" buttons step one
// card at a time; the set is rendered twice so it cycles seamlessly.
export function TeamCarousel({
  members,
  showYouCard = false,
}: {
  members: TeamMember[];
  showYouCard?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [slideW, setSlideW] = useState(0);

  const total = members.length + (showYouCard ? 1 : 0);

  useEffect(() => {
    const measure = () => {
      if (slideRef.current) setSlideW(slideRef.current.offsetWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Seamless wrap: once the duplicated set has scrolled past, jump back
  // to the start without animation (same slide, so the jump is invisible).
  useEffect(() => {
    if (index >= total) {
      const t = setTimeout(() => {
        setAnimate(false);
        setIndex(index - total);
      }, 550);
      return () => clearTimeout(t);
    }
  }, [index, total]);

  const goNext = () => {
    setAnimate(true);
    setIndex((i) => i + 1);
  };

  const goPrev = () => {
    if (index === 0) {
      // Jump (no animation) to the duplicate set's start, then step back.
      setAnimate(false);
      setIndex(total);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setAnimate(true);
          setIndex(total - 1);
        })
      );
    } else {
      setAnimate(true);
      setIndex((i) => i - 1);
    }
  };

  const slides = (keyPrefix: string) => (
    <>
      {members.map((m, i) => (
        <div
          key={`${keyPrefix}-${m.slug}`}
          className="r8-carousel-slide"
          ref={keyPrefix === "a" && i === 0 ? slideRef : undefined}
        >
          <TeamCard member={m} />
        </div>
      ))}
      {showYouCard && (
        <div key={`${keyPrefix}-you`} className="r8-carousel-slide">
          <YouCard />
        </div>
      )}
    </>
  );

  return (
    <div>
      <div className="r8-carousel">
        <div
          ref={trackRef}
          className="r8-carousel-track"
          style={{
            transform: `translateX(${-index * slideW}px)`,
            transition: animate ? "transform 0.5s ease" : "none",
          }}
        >
          {slides("a")}
          {slides("b")}
        </div>
      </div>
      <div className="r8-carousel-controls">
        <button type="button" className="r8-carousel-btn" onClick={goPrev} aria-label="Previous Slide">
          <span className="sr-only">Previous Slide</span>
          <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
            <path d="M25.4 278.6L2.7 256l22.6-22.6 144-144L192 66.7l45.2 45.3-22.6 22.6-89.4 89.4H448v64H125.3l89.4 89.4 22.5 22.6-45.2 45.3-22.6-22.6-144-144z" />
          </svg>
        </button>
        <button type="button" className="r8-carousel-btn" onClick={goNext} aria-label="Next Slide">
          <span className="sr-only">Next Slide</span>
          <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
            <path d="M422.6 278.6l22.7-22.6-22.6-22.6-144-144L256 66.7 210.8 112l22.6 22.6 89.4 89.4H0v64h322.7l-89.4 89.4-22.5 22.6 45.2 45.3 22.6-22.6 144-144z" />
          </svg>
        </button>
      </div>
    </div>
  );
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
          {/* Live /meet-the-team is a 4-column portrait grid of the same
              cards as /about (2 cols mobile, 3 cols tablet, 4 cols xl). */}
          <div className="team-grid">
            {TEAM_MEMBERS.map((m) => (
              <TeamCard key={m.slug} member={m} />
            ))}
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
              <div key={v.q}>
                <h3 style={{ fontSize: 18, marginBottom: 12 }}>{v.q}</h3>
                <VideoPlayer src={v.src} autoPlay={false} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog carousel */}
      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Blog
          </span>
          <h2 className="section-title">Articles from inside the studio</h2>
          <BlogCarousel posts={studioPosts} />
          <div style={{ marginTop: 40, paddingBottom: 96 }}>
            <GooeyButton href="/web-design-blog/">View the Blog</GooeyButton>
          </div>
        </div>
      </section>

      <PhotoStrip />

      {/* AI section */}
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

      <CtaBand />
    </>
  );
}
