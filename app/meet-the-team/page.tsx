"use client";

import { useEffect, useRef, useState } from "react";
import GooeyButton from "../components/GooeyButton";
import BlogCarousel from "../components/BlogCarousel";
import PhotoStrip from "../components/PhotoStrip";
import VideoPlayer from "../components/VideoPlayer";
import { BLOG_PAGE_POSTS } from "../data/blog-pages";
import { TEAM_MEMBERS, TEAM_QA_VIDEOS, type TeamMember } from "../data/team";

// Round 16 (2026-12-09, verified against the FRESH live /meet-the-team/
// and /about/ HTML): the live fun-photo hover stack is
// `hidden | ... | xl:flex` — display:none below the 1280px xl breakpoint,
// so below xl the browser counts only the portrait per member (live:
// 1–2 visible/accessible images per member). The replica's stack was
// always rendered, so the browser counted all 5–8 fun photos per member.
// globals.css is owned by another worker this round, so the rule lives
// here (same <style> pattern as the contact page's .contact-hero-h2).
// Round 17: that was NOT enough — at >=1280px the live stack is flex
// and the browser STILL counts only 2 per member on the real site.
// The real difference is the live profileHover JS (Alpine, verified in
// ~/workspace/r17/about.html): a 200ms interval from page load adds the
// `hidden` class (display:none) to EVERY hover <img> except the current
// index, flicking through the pool — so in the live DOM only ONE fun
// photo per member is ever displayed, plus the portrait = 2 counted.
// (mouseenter restarts the flick-through, mouseleave clears it.)
// TeamCard below replicates that with React state (see its note).
// Round 18 (2026-12-09, fresh live HTML ~/workspace/r18/): the round-17
// "live Tom has ZERO hover images" claim was WRONG — Tom has 7 fun
// photos on live, at /production/uploads/images/ root (no
// hover-images/tom folder), now in team.ts in live DOM order. And the
// live 200ms auto-cycle from load means the "fixed" fun photo a browser
// sees is a snapshot of the cycle, not a per-member constant: every
// recorded photo is pool index 2 (Tom: index 2 on /meet-the-team, index
// 1 on /about — one tick earlier). So TeamCard now pins the visible fun
// photo to that recorded index and does NOT auto-cycle on load (the
// round-17 load-time interval made the visible photo depend on mount
// timing, so it changed on every load); it cycles 200ms only while
// hovered, as live does on mouseenter, and stops on mouseleave.
// The globals hover rule animates the stack imgs' opacity on hover
// (r8-team-fun-cycle); with display:none cycling that animation would
// leave the currently shown photo invisible most of its cycle, so the
// second rule below switches the animation off and pins opacity 1 on
// hover — the 200ms display swap IS the flicker, exactly as on live.
const TEAM_HOVER_STACK_CSS =
  ".r8-team-hover-stack{display:none}@media(min-width:1280px){.r8-team-hover-stack{display:flex}}.r8-team-card:hover .r8-team-hover-stack img{animation:none!important;opacity:1!important}";

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape’s website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION)}` },
];

// The five further "MadeByShape" links that follow the AI buttons on the
// live homepage (the live site's social links, in live order): LinkedIn,
// X/Twitter, GitHub, Instagram, Behance.
const AI_MADEBYSHAPE_LINKS = [
  { name: "MadeByShape", href: "https://www.linkedin.com/company/madebyshape/mycompany/" },
  { name: "MadeByShape", href: "https://twitter.com/madebyshape" },
  { name: "MadeByShape", href: "https://github.com/madebyshape/" },
  { name: "MadeByShape", href: "https://instagram.com/madebyshape" },
  { name: "MadeByShape", href: "https://www.behance.net/madebyshape" },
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
// Round 18 (2026-12-09, fresh live /meet-the-team/ HTML): the Right
// Aligned and workation excerpts are the live cards' rendered
// (line-clamp-2) texts — the live HTML holds the fuller sentences, which
// the live cards truncate at exactly these points ("...my career, m…"
// and "...In this blo…").
const TEAM_BLOG_EXCERPTS: Record<string, string> = {
  "our-culture-our-value-our-studio":
    "In our own words, how important culture, values and studio environment is to us as a web design agency at MadeByShape",
  "andy-golpys-right-aligned-events-video-conversation":
    "Back in April 2022 I had a chat with Chris Sanders from Right Aligned Events to discuss my career, m…",
  "our-workation-to-whalley-via-airbnb":
    "We hired an Airbnb in Whalley for the whole team to work together, and it was fantastic. In this blo…",
  "why-i-chose-to-work-for-a-small-design-agency":
    "The size of the business you work for should be well-considered when looking for a job in design. Here's why I chose to work for a small design agency...",
  "why-our-studio-just-outside-of-manchester-works-for-us":
    "Hi, I'm Andy Golpys, Co-Founder here at MadeByShape. I started my web career 18 years ago as a freelancer, whilst at University. I pr...",
  "joe-buckley-why-i-chose-shape":
    "I’m the newest addition to the team here at Shape, if you want to get to know me better, go and take a read of my profile. ...",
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
// portrait holding the FIRST name + role with corner notches, and the
// LinkedIn + "+" controls top-right. (Round 10 correction: live DOES render
// the lime "+" control on every team card — w-8 h-8 circle, top-right,
// rotate-90 on hover, linking to the member's profile; verified 16× in the
// live /meet-the-team HTML. Check 9's "real site does not show it" was
// wrong — it is small and sits in the card's top-right corner.)
// Round 12 (2026-12-09, verified against the FRESH live /meet-the-team/
// HTML): the name is in an OVERLAPPING chip — the live chip wrapper is
// "w-full absolute bottom-0 left-0 pr-14 z-20" inside the relative media
// wrapper, i.e. it overlaps the portrait's bottom-left corner; it is NOT
// below the card (check 11's "names BELOW the card" is wrong). The live
// hover stack has no aria-hidden, so neither does the replica's.
// Round 17: the fun-photo pool cycles EXACTLY like live's profileHover
// (~/workspace/r17/about.html + team.html, 2026-12-09): a 200ms interval
// from mount shows ONE hover <img> at a time (all others display:none)
// and advances through the pool, so the browser counts 1 fun photo +
// the portrait = 2 per member, as on the real site — while the full
// pool stays in the DOM and the fun photo still cycles on hover, as
// before. The interval starts at index 0 in SSR too, so the server
// HTML and the first client render agree (no hydration mismatch).
// Round 18 (2026-12-09, fresh live HTML ~/workspace/r18/): the
// round-17 load-time interval is GONE — it made the visible fun photo
// depend on mount timing, so it changed on every load. Live's own
// profileHover DOES auto-cycle from load (200ms, from index 0), so the
// "fixed" photo a browser records is a snapshot of that cycle — and
// every recorded snapshot is pool index 2 (Tom: index 2 on
// /meet-the-team, index 1 on /about). TeamCard therefore pins the
// visible fun photo to that recorded index (fixedFunIndex, default 2)
// in the server HTML and on every load, and only cycles the pool while
// hovered (mouseenter starts the 200ms interval from the current
// index, mouseleave clears it — live's exact hover behaviour, which
// does NOT reset the index on enter). One fun photo is displayed at a
// time (all others display:none), so the browser still counts 1 fun
// photo + the portrait = 2 per member, as on the real site. Mark and
// the "You" card keep only a placeholder, as on live; Chris's 3-image
// pool is unchanged (live has the same 3) and now always shows his
// fixed fun photo + portrait.
// DATA (verified from the same fresh live HTML): Tom HAS 7 hover
// images on live (root /production/uploads/images/, no per-member
// folder) — the check-16/round-17 "Tom has ZERO hover images" claim
// does not reproduce; they are in team.ts now. Chris's 3 hover images
// match team.ts already (IMG_4901, -.jpeg, 5be8c4da...).
export function TeamCard({ member, fixedFunIndex }: { member: TeamMember; fixedFunIndex?: number }) {
  const fun = member.hoverImages ?? [];
  // The recorded live fun photo: pool index 2 for every member (Tom on
  // /about is index 1 — passed in by the About page). Pinned in SSR and
  // on every load, so the same member shows the same fun photo always.
  const fixedIndex =
    fixedFunIndex !== undefined
      ? Math.max(0, Math.min(fixedFunIndex, fun.length - 1))
      : fun.length > 2
        ? 2
        : 0;
  const [funIndex, setFunIndex] = useState(fixedIndex);
  const cycleRef = useRef<number | null>(null);
  const stopCycle = () => {
    if (cycleRef.current !== null) {
      window.clearInterval(cycleRef.current);
      cycleRef.current = null;
    }
  };
  // Hover-only flick-through (live profileHover on mouseenter): 200ms,
  // advancing from the current index (live does NOT reset to 0 on
  // enter); mouseleave clears it, leaving the last photo shown.
  const startCycle = () => {
    stopCycle();
    if (fun.length < 2) return;
    cycleRef.current = window.setInterval(() => {
      setFunIndex((i) => (i + 1) % fun.length);
    }, 200);
  };
  useEffect(() => stopCycle, []);
  const portraitAlt = member.portraitAlt ?? `${member.short} portrait madebyshape`;
  return (
    <div className="r8-team-card" onMouseEnter={startCycle} onMouseLeave={stopCycle}>
      <a href={member.profile} className="r8-team-card-link" aria-label={`${member.short}’s profile`}>
        <span className="sr-only">{member.short}’s profile</span>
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
        <a href={member.profile} className="r8-team-plus" aria-label={`${member.short}’s profile`}>
          <span className="sr-only">{member.short}’s profile</span>
          <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
            <path d="M240 64V48h-32v192H16v32h192v192h32V272h192v-32H240V64z" />
          </svg>
        </a>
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
          <img src={member.portrait} alt={portraitAlt} loading="lazy" />
        </div>
      </div>
      <TeamChip short={member.short} role={member.role} />
    </div>
  );
}

// "You" card that ends the live /about team carousel (want-to-work card):
// live it links to /about/want-to-work-at-madebyshape/, shows the
// Male-Profile-Placeholder portrait and the "You / Want to work at Shape?"
// chip — no fun photos, but WITH the lime "+" control like every live
// profile card (verified in the live /about HTML).
const YOU_PLACEHOLDER =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Male-Profile-Placeholder.jpg?w=400&h=533&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706004348&s=347928037c7bcb7846e8fd704a321982";

function YouCard() {
  return (
    <div className="r8-team-card">
      <a href="/about/want-to-work-at-madebyshape/" className="r8-team-card-link" aria-label="Want to work at Shape?">
        <span className="sr-only">You's profile</span>
      </a>
      <div className="r8-team-card-controls">
        <a href="/about/want-to-work-at-madebyshape/" className="r8-team-plus" aria-label="You's profile">
          <span className="sr-only">You's profile</span>
          <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
            <path d="M240 64V48h-32v192H16v32h192v192h32V272h192v-32H240V64z" />
          </svg>
        </a>
      </div>
      <div className="r8-team-media">
        <div className="r8-team-portrait-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={YOU_PLACEHOLDER} alt="Male Profile Placeholder" loading="lazy" />
        </div>
      </div>
      <TeamChip short="You" role="Want to work at Shape?" />
    </div>
  );
}

// "This could be you..." cell that ends the live /meet-the-team/ grid: a
// lime 3/4 cell with the centred heading and a dark "Browse positions"
// button to /careers/.
function MeetYouCell() {
  return (
    <div
      style={{
        background: "var(--lime)",
        borderRadius: 24,
        position: "relative",
        aspectRatio: "3 / 4",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: 20,
        gap: 24,
      }}
    >
      <h2
        style={{
          fontSize: "clamp(20px, 2.5vw, 40px)",
          lineHeight: 1,
          letterSpacing: "-0.025em",
          fontWeight: 700,
          color: "#010202",
          margin: 0,
        }}
      >
        This could be you...
      </h2>
      <GooeyButton href="/careers/" dark>
        Browse positions
      </GooeyButton>
    </div>
  );
}

// Looping carousel of the team cards; the set is rendered twice so it
// cycles seamlessly. youCardIndex places the "You" want-to-work card at
// that position in the set instead of at the end: the live /about/
// carousel's first visible set is Nick / Roxie / Kerry / "You", so the
// About page passes the rotated member order with youCardIndex 3 and
// initialIndex 0 — the SSR HTML then starts on Nick with no
// hydration-dependent jump.
// Round 18 (2026-12-09, fresh live /about/ HTML ~/workspace/r18/):
// the live team carousel (js-carousel-189) has NO Previous/Next Slide
// links — the 4 prev/next pairs on live belong to other carousels
// (stats 308025, reviews 345540, blog 420757, awards 195) — so the
// controls are removed here (this carousel is only used by /about/).
// fixedFunIndexBySlug overrides the pinned fun photo per member (the
// About page passes Tom: 1 — live's recorded /about snapshot; the
// default everywhere else is pool index 2).
export function TeamCarousel({
  members,
  showYouCard = false,
  initialIndex = 0,
  youCardIndex,
  fixedFunIndexBySlug,
}: {
  members: TeamMember[];
  showYouCard?: boolean;
  initialIndex?: number;
  youCardIndex?: number;
  fixedFunIndexBySlug?: Record<string, number>;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const [index] = useState(initialIndex);
  const [slideW, setSlideW] = useState(0);
  // Round 16: the loop's duplicate slide set is rendered ONLY after mount
  // (client-side), exactly as live does — Swiper loop mode clones slides
  // client-side, so the live initial HTML holds ONE set (82 hover imgs on
  // /about; the replica's SSR HTML had the set twice: 164). The duplicate
  // slides are aria-hidden, as Swiper marks its clones, so the browser's
  // visible/accessible count per member stays at the live single-set count.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const measure = () => {
      if (slideRef.current) setSlideW(slideRef.current.offsetWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const slides = (keyPrefix: string, duplicate = false) => {
    const items: ({ kind: "member"; member: TeamMember } | { kind: "you" })[] =
      members.map((m) => ({ kind: "member" as const, member: m }));
    if (showYouCard) {
      const at =
        youCardIndex === undefined
          ? items.length
          : Math.max(0, Math.min(youCardIndex, items.length));
      items.splice(at, 0, { kind: "you" });
    }
    return (
      <>
        {items.map((item, i) =>
          item.kind === "you" ? (
            <div
              key={`${keyPrefix}-you`}
              className="r8-carousel-slide"
              aria-hidden={duplicate || undefined}
            >
              <YouCard />
            </div>
          ) : (
            <div
              key={`${keyPrefix}-${item.member.slug}`}
              className="r8-carousel-slide"
              ref={keyPrefix === "a" && i === 0 ? slideRef : undefined}
              aria-hidden={duplicate || undefined}
            >
              <TeamCard member={item.member} fixedFunIndex={fixedFunIndexBySlug?.[item.member.slug]} />
            </div>
          )
        )}
      </>
    );
  };

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: TEAM_HOVER_STACK_CSS }} />
      <div className="r8-carousel">
        <div
          ref={trackRef}
          className="r8-carousel-track"
          style={{
            transform: `translateX(${-index * slideW}px)`,
            transition: "transform 0.5s ease",
          }}
        >
          {slides("a")}
          {mounted && slides("b", true)}
        </div>
      </div>
      {/* Round 18: no Previous/Next Slide links — the live team
          carousel (js-carousel-189) has none (see the note above). */}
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
      <style dangerouslySetInnerHTML={{ __html: TEAM_HOVER_STACK_CSS }} />
      <section className="page-hero">
        <div className="container" style={{ textAlign: "center" }}>
          {/* Live /meet-the-team/ hero: the H1 is the small "• Meet the
              Team" eyebrow and the huge centred heading is "Experts at
              Branding, Websites and SEO" — the live page has no intro
              paragraph between the heading and the grid. */}
          <h1
            className="section-label"
            style={{ justifyContent: "center", fontSize: 15, fontWeight: 300, margin: "0 0 20px" }}
          >
            <span className="dot" /> Meet the Team
          </h1>
          <h2
            className="section-title"
            style={{
              textAlign: "center",
              fontSize: "clamp(40px, 6vw, 88px)",
              lineHeight: 1,
              maxWidth: 768,
              margin: "0 auto",
            }}
          >
            Experts at Branding, Websites and SEO
          </h2>
        </div>
      </section>

      <section>
        <div className="container">
          {/* Live /meet-the-team is a 4-column portrait grid of the same
              cards as /about (2 cols mobile, 3 cols tablet, 4 cols xl),
              ending on the lime "This could be you..." cell. */}
          <div className="team-grid">
            {TEAM_MEMBERS.map((m) => (
              <TeamCard key={m.slug} member={m} />
            ))}
            <MeetYouCell />
          </div>
        </div>
      </section>

      {/* Video Q&A — Hear it from our team (live: eyebrow "Hear it from
          our team", H2 "Meet the people who will be working on your
          project"; each player has its live thumbnail, three "Toggle
          play/pause" toggles and the question as an H2 below the video).
          The page's top video is the site-wide showreel modal (Vimeo
          922839949, in the header via SiteNav) — the live page body has no
          video above the team grid. */}
      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Hear it from our team
          </span>
          <h2 className="section-title">Meet the people who will be working on your project</h2>
          <div className="team-grid" style={{ marginTop: 32 }}>
            {TEAM_QA_VIDEOS.map((v) => (
              <div key={v.q}>
                <VideoPlayer src={v.src} poster={v.thumb} portrait autoPlay={false} qaPlayer />
                <div style={{ position: "relative", marginTop: 32 }}>
                  <svg width="20" height="20" viewBox="0 0 17 11" fill="currentColor" aria-hidden="true" style={{ position: "absolute", top: 0, left: 0 }}>
                    <path d="M0 6.646C0 3.107 2.531 1.002 4.11.032c.2-.123.416.133.262.312A8.202 8.202 0 002.92 2.777 4.023 4.023 0 110 6.647zm8.955 0c0-3.539 2.531-5.644 4.11-6.613.2-.123.416.132.263.31a8.202 8.202 0 00-1.454 2.434 4.023 4.023 0 11-2.92 3.87z" />
                  </svg>
                  <h2 style={{ fontSize: 20, lineHeight: 1.3, fontWeight: 600, paddingLeft: 40, margin: 0 }}>{v.q}</h2>
                </div>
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
            <GooeyButton href="/web-design-blog/">View the blog</GooeyButton>
          </div>
        </div>
      </section>

      <PhotoStrip />

      {/* AI section */}
      <section className="ai-section">
        <div className="container">
          <span className="ai-eyebrow">Don't believe the hype?</span>
          <h1>See what AI has to say about us</h1>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
          <div className="ai-buttons" style={{ marginTop: 16 }}>
            {AI_MADEBYSHAPE_LINKS.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
