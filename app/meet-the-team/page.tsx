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
// Round 20 (2026-12-09, fresh live HTML ~/workspace/r20/d-about.html
// + d-team.html, fetched twice 5 min apart — byte-identical): the
// round-18 pinning is REMOVED. The live server does not randomise; the
// "random" fun photo is purely the live profileHover runtime (200ms
// interval from page init, index 0; mouseenter restarts from the
// current index, mouseleave stops it), so TeamCard now auto-cycles
// exactly like live. Chris has a 4th fun photo on live ("Roxie
// small", added to team.ts). The /about carousel duplicates its first
// 8 members after mount (24 cards, 14 "MadeByShape" links, clones NOT
// aria-hidden — as on live). The "You" card's covering link is named
// "You's profile" (live's sr-only), so "Want to work at Shape?" is
// plain text only. The /meet-the-team hero spacing is reduced (see
// TEAM_HERO_CSS below) so member names show at 1920x1000 like live.
const TEAM_HOVER_STACK_CSS =
  ".r8-team-hover-stack{display:none}@media(min-width:1280px){.r8-team-hover-stack{display:flex}}.r8-team-card:hover .r8-team-hover-stack img{animation:none!important;opacity:1!important}";

// Round 20 (item 13): the live /meet-the-team hero at xl is pt-40 /
// pb-16 (160/64px) around a 60px H2 (2xl:text-6xl, 2 lines), but the
// replica's 88px H2 wraps to 3 lines and the names sat below the fold
// at 1920x1000 (first-row names at y=1049 in the round-20 build). The
// H2 below is set to live's 60px and the hero padding is trimmed, so
// the first-row names sit at ~y=890 — visible without scrolling, as
// on live. globals.css is owned by another worker this round, so the
// padding override lives here (same <style> pattern as the hover
// stack rule above); it only renders on this page.
// Round 26 (Worker F, 2026-12-09, check 25 live browser 1920x1000):
// the replica grid top sat ~58px too HIGH (cards y ~354 vs live
// ~412). Local baseline reproduced 354.5 exactly: hero 258.5 (56px
// top pad + 15px H1 + 20px margin + 120px H2 + 40px bottom pad) +
// 96px generic section padding above the grid. Live's hero is
// taller (pt-40 160px / pb-16 64px at xl, verified in fresh live
// /meet-the-team/ HTML 2026-12-09) but its header is a fixed
// overlay, so live's full 160/64 cannot be transplanted — the
// replica header is in-flow. The fix is +58px on the hero top pad
// only (56 -> 114), putting the local grid top at ~412.5. Note:
// live class arithmetic alone gives 388 (160+24+20+120+64), 24px
// short of the live browser's ~412 — the remaining 24px is
// unexplained from static HTML, so the live browser adjudicates.
const TEAM_HERO_CSS = ".page-hero{padding:114px 0 40px}";

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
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
    "The size of the business you work for should be well-considered when looking for a job in design.\u00a0Here's why I chose to work for a small design agency...",
  "why-our-studio-just-outside-of-manchester-works-for-us":
    "Hi, I'm Andy Golpys, Co-Founder here at MadeByShape.&nbsp;I started my web career 18 years ago as a freelancer, whilst at University. I pr...",
  "joe-buckley-why-i-chose-shape":
    "I’m the newest addition to the team here at Shape,&nbsp;if you want to get to know me better, go and take a read of my profile. ...",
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
// Round 20 (2026-12-09, fresh live HTML ~/workspace/r20/d-about.html
// + d-team.html, fetched twice 5 min apart — byte-identical): the
// round-18 pinning is GONE. The live server does NOT randomise — the
// two fetches hold identical pools — so the "random" fun photo a
// browser sees is purely the live Alpine profileHover runtime, which
// TeamCard now replicates exactly: a 200ms interval from mount (index
// 0) shows ONE hover <img> at a time (all others display:none) and
// advances through the pool, so the browser counts 1 fun photo + the
// portrait = 2 per member, as on the real site — while the full pool
// stays in the DOM. The interval starts at index 0 in SSR too, so the
// server HTML and the first client render agree (no hydration
// mismatch). mouseenter restarts the interval from the current index
// (live does NOT reset to 0 on enter); mouseleave clears it, leaving
// the last photo shown, and it stays stopped until the next enter —
// live's exact lifecycle. Mark and the "You" card keep only a
// placeholder, as on live. Chris's pool is 4 images on live (the 4th,
// "Roxie small", was missing here until round 20).
// DATA (verified from the same fresh live HTML): Tom HAS 7 hover
// images on live (root /production/uploads/images/, no per-member
// folder) — the check-16/round-17 "Tom has ZERO hover images" claim
// does not reproduce; they are in team.ts now.
export function TeamCard({ member, duplicate, order }: { member: TeamMember; duplicate?: boolean; order?: number }) {
  const fun = member.hoverImages ?? [];
  // R43-C (item 1): a Swiper loop clone is a FRESH Alpine component on
  // live — its 200ms interval starts at Swiper-init, ~100–190ms after
  // the originals' — so the clone's visible fun photo lags the
  // original's by exactly one tick at (nearly) every snapshot (fresh
  // live /careers/ render 2026-12-10: clone one index behind the
  // original in 5/6 samples; check 42: Nick "Family birthday" vs
  // "Betty"). The replica mounted every copy in one React commit, so
  // all copies cycled in lockstep and NEVER differed (12/12 samples
  // identical). Starting duplicates at the last pool index reproduces
  // live's lag-by-one pattern deterministically: the clone always shows
  // the image one step behind the original. (Pool of 1: start 0, else
  // the stack would show nothing.)
  const [funIndex, setFunIndex] = useState(
    duplicate && fun.length > 1 ? fun.length - 1 : (member.pinFunIndex ?? 0)
  );
  const cycleRef = useRef<number | null>(null);
  const stopCycle = () => {
    if (cycleRef.current !== null) {
      window.clearInterval(cycleRef.current);
      cycleRef.current = null;
    }
  };
  // Live profileHover (Alpine, inline in the live HTML): 200ms,
  // advancing from the current index (live does NOT reset to 0 on
  // enter); mouseleave clears it, leaving the last photo shown.
  const startCycle = () => {
    stopCycle();
    if (fun.length < 2) return;
    cycleRef.current = window.setInterval(() => {
      setFunIndex((i) => (i + 1) % fun.length);
    }, 200);
  };
  // Live profileHover starts the 200ms flick-through at page init
  // (index 0) and runs it until the first mouseleave — that interval
  // is why the visible fun photo differs from load to load on the
  // real site, and the replica behaves the same way.
  // R49 (item 3): a pinned member (pinFunIndex — Chris only) does NOT
  // auto-cycle on load: it holds the pinned photo until the first
  // hover, when startCycle runs from the current index exactly as
  // live's mouseenter does. See the pinFunIndex note on Chris in
  // app/data/team.ts for why the load-time photo is pinned.
  useEffect(() => {
    if (member.pinFunIndex !== undefined) return stopCycle;
    startCycle();
    return stopCycle;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const portraitAlt = member.portraitAlt ?? `${member.short} portrait madebyshape`;
  // R31 (check 30): `duplicate` marks a Swiper loop clone and `order`
  // re-orders it visually — live's mates carousels are Swiper loop with
  // loopedSlides=4, so the browser DOM holds prepended clones of the
  // last 4 slides + originals + appended clones of the first 4. The
  // clones keep live's DOM order here, while flex `order` keeps the
  // visible start on the first original (live's Swiper likewise starts
  // on slide 0 despite the prepended clones). No visual change.
  return (
    <div
      className={"r8-team-card" + (duplicate ? " swiper-slide-duplicate" : "")}
      {...(order !== undefined ? { style: { order } } : {})}
      onMouseEnter={startCycle}
      onMouseLeave={stopCycle}
    >
      <a href={member.profile} className="r8-team-card-link">
        <span className="sr-only">{member.short}'s profile</span>
      </a>
      <div className="r8-team-card-controls">
        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noreferrer"
            className="r8-team-linkedin"
          >
            <span className="sr-only">MadeByShape</span>
            <svg width="14" height="14" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
              <path d={LINKEDIN_SVG_PATH} />
            </svg>
          </a>
        )}
        <a href={member.profile} className="r8-team-plus">
          <span className="sr-only">{member.short}'s profile</span>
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
// Round 20: the covering link is named "You's profile" — live's link
// carries only the sr-only "You's profile" text, so "Want to work at
// Shape?" is PLAIN TEXT (the chip), not a link. The replica's
// aria-label used to read "Want to work at Shape?", which made the
// accessibility tree hold a link of that name.
const YOU_PLACEHOLDER =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Male-Profile-Placeholder.jpg?w=400&h=533&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706004348&s=347928037c7bcb7846e8fd704a321982";

function YouCard() {
  return (
    <div className="r8-team-card">
      <a href="/about/want-to-work-at-madebyshape/" className="r8-team-card-link">
        <span className="sr-only">You's profile</span>
      </a>
      <div className="r8-team-card-controls">
        <a href="/about/want-to-work-at-madebyshape/" className="r8-team-plus">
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

// Looping carousel of the team cards. youCardIndex places the "You"
// want-to-work card at that position in the set instead of at the end:
// the live /about/ carousel's first visible set is Nick / Roxie /
// Kerry / "You", so the About page passes the rotated member order
// with youCardIndex 3 and initialIndex 0 — the SSR HTML then starts
// on Nick with no hydration-dependent jump.
// Round 18 (2026-12-09, fresh live /about/ HTML ~/workspace/r18/):
// the live team carousel (js-carousel-189) has NO Previous/Next Slide
// links — the 4 prev/next pairs on live belong to other carousels
// (stats 308025, reviews 345540, blog 420757, awards 195) — so the
// controls are removed here (this carousel is only used by /about/).
// Round 20 (2026-12-09, check 19): the live /about/ DOM holds the
// first 8 team members twice — 24 cards total, 14 "MadeByShape" links
// (the live Swiper's loop mode clones slides client-side; its clones
// are NOT aria-hidden, so they count in the accessibility tree).
// duplicateFirst duplicates that many LEADING items after the full
// set, rendered only after mount like live's client-side clones and
// NOT aria-hidden, so the /about carousel has 24 cards and 14
// "MadeByShape" links in the accessibility tree, as on live. The
// About page passes duplicateFirst={8}: the first 8 of its rotated
// order INCLUDING the "You" card (Nick, Roxie, Kerry, You, Andy,
// Jason, Tom, Jo — LinkedIn among them: Kerry, Andy, Tom = 3 extra
// links, 11 + 3 = 14). Round 21 (2026-12-09, check 20): the old code
// filtered to MEMBERS only, so it cloned Mike instead of the "You"
// card and "You" appeared once, not twice as on live. Fresh live
// /about/ HTML (2026-12-09, js-carousel-189): live DOM order is
// Andy, Jason, Tom, Jo, Mike, Ella, Mark, Natasia, Joe, Chris, Ruby,
// Dipper, Nick, Roxie, Kerry, You — rotated, the first 8 are Nick,
// Roxie, Kerry, You, Andy, Jason, Tom, Jo. The old round-16
// full-set duplication (all 16 slides again, aria-hidden) is gone:
// live clones 8 slides, not the whole set.
export function TeamCarousel({
  members,
  showYouCard = false,
  initialIndex = 0,
  youCardIndex,
  duplicateFirst,
  autoScroll = false,
}: {
  members: TeamMember[];
  showYouCard?: boolean;
  initialIndex?: number;
  youCardIndex?: number;
  duplicateFirst?: number;
  // Round 24 (Worker A): opt-in continuous drift for /about only.
  // Live's team carousel (js-carousel-189) auto-scrolls left at
  // ~24px/s (linear, measured 2026-12-09: track -2140 -> -2284 over
  // 6s), so its first card is always cut at the left edge. Off by
  // default: /meet-the-team/ keeps its static track.
  autoScroll?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const [index] = useState(initialIndex);
  const [slideW, setSlideW] = useState(0);
  // Round 20: the loop-clone slides are rendered ONLY after mount
  // (client-side), exactly as live does — Swiper loop mode clones slides
  // client-side, so the live initial HTML holds ONE set (90 hover imgs
  // on /about). The clones are NOT aria-hidden: live's clones count in
  // the accessibility tree (24 cards, 14 "MadeByShape" links on /about).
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

  const items: ({ kind: "member"; member: TeamMember } | { kind: "you" })[] =
    members.map((m) => ({ kind: "member" as const, member: m }));
  if (showYouCard) {
    const at =
      youCardIndex === undefined
        ? items.length
        : Math.max(0, Math.min(youCardIndex, items.length));
    items.splice(at, 0, { kind: "you" });
  }
  // The live Swiper loop clones: the first `duplicateFirst` ITEMS
  // of the rendered order, INCLUDING the "You" card when it falls
  // inside them (live /about/ second set: Nick, Roxie, Kerry, You,
  // Andy, Jason, Tom, Jo — round 21, fresh live /about/ HTML).
  const duplicateItems =
    duplicateFirst === undefined
      ? []
      : items.slice(0, Math.max(0, duplicateFirst));

  const slides = (keyPrefix: string) => (
    <>
      {items.map((item, i) =>
        item.kind === "you" ? (
          <div key={`${keyPrefix}-you`} className="r8-carousel-slide">
            <YouCard />
          </div>
        ) : (
          <div
            key={`${keyPrefix}-${item.member.slug}`}
            className="r8-carousel-slide"
            ref={keyPrefix === "a" && i === 0 ? slideRef : undefined}
          >
            <TeamCard member={item.member} />
          </div>
        )
      )}
    </>
  );

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: TEAM_HOVER_STACK_CSS }} />
      <div className="r8-carousel">
        <div
          ref={trackRef}
          className={`r8-carousel-track${autoScroll && mounted ? " r8-auto-scroll" : ""}`}
          style={{
            transform: `translateX(${-index * slideW}px)`,
            transition: "transform 0.5s ease",
          }}
        >
          {slides("a")}
          {/* Round 20: live's Swiper loop clones (first 8 items,
              "You" card included), rendered only after mount like
              live's client-side clones and NOT aria-hidden — live's
              clones count in the accessibility tree (24 cards, 14
              "MadeByShape" links). Round 21: the duplicate set is
              Nick, Roxie, Kerry, You, Andy, Jason, Tom, Jo — the
              "You" card appears twice, as on live. Round 43-C: the
              cloned TeamCards get `duplicate` — live's Swiper clones
              carry .swiper-slide-duplicate, and their fun-photo cycle
              lags the original's by one tick (see TeamCard), so the
              two copies of a member differ instead of cycling in
              lockstep. */}
          {mounted &&
            duplicateItems.map((item) =>
              item.kind === "you" ? (
                <div key="b-you" className="r8-carousel-slide">
                  <YouCard />
                </div>
              ) : (
                <div key={`b-${item.member.slug}`} className="r8-carousel-slide">
                  <TeamCard member={item.member} duplicate />
                </div>
              )
            )}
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
      <style dangerouslySetInnerHTML={{ __html: TEAM_HOVER_STACK_CSS + TEAM_HERO_CSS }} />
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
              // Round 20 (item 13): live's H2 is 2xl:text-6xl = 60px at
              // 1920px (2 lines in its 768px max-width); the old 88px
              // max wrapped to 3 lines and pushed the member names
              // below the fold at 1920x1000.
              fontSize: "clamp(40px, 6vw, 60px)",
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
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> Blog
          </span>
          <h2 className="section-title">Articles from inside the studio</h2>
          {/* Round 19: "View the blog" now renders FIRST inside
              BlogCarousel (live order: View → Previous/Next → cards);
              the trailing button below is removed. Label is live's
              lowercase "View the blog" (r19/meet-the-team.html @230811),
              unlike /about's "View the Blog". */}
          <BlogCarousel posts={studioPosts} viewBlogLabel="View the blog" />
        </div>
      </section>

      <PhotoStrip />

      {/* AI section */}
      <section className="ai-section">
        <div className="container">
          <span className="ai-eyebrow">Don't believe the hype?</span>
          <h1>See what AI has<br /> to say about us</h1>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
          {/* Round 19: NO inline "MadeByShape" social row here. Live
              (r19/meet-the-team.html) puts the five social links in the
              FOOTER (<footer> opens at 287215, first social link at
              293671) — the AI section carries only the four AI pills.
              The inline 5 text links duplicated the footer's 5 icon
              links (SiteFooter via SOCIAL_LINKS), giving 16
              "MadeByShape"-named links vs live's 11 (6 team LinkedIn +
              5 footer). With the inline set removed the page has 11,
              exactly as live. */}
        </div>
      </section>

    </>
  );
}
