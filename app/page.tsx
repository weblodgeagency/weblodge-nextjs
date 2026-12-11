"use client";

import { useEffect, useRef, useState } from "react";
import GooeyButton, { ArrowIcon } from "./components/GooeyButton";
import WorkCard from "./components/WorkCard";
import PhotoStrip from "./components/PhotoStrip";
import WorkTogetherMarquee from "./components/WorkTogetherMarquee";
import VimeoModal from "./components/VimeoModal";
import { WORK_PROJECTS, HOME_WORK_SLUGS, SERVICES, HOME_BLOG_POSTS, ANDY_PHOTO, STONELETTERS_IMAGE, HANNAH_PHOTO } from "./data/site";
import { blogImageAlt, blogAvatarAlt } from "./data/blog-post-meta";

// Round 22 (Worker E — hero cycling): the showreel files are SELF-HOSTED
// faststart copies of live's exact files (same bytes of picture/sound,
// stream-copied with `ffmpeg -c copy -movflags +faststart`, so every frame
// is identical). Live serves them from BunnyCDN with the moov atom at the
// END of the file (desktop moov at byte 23,937,320 of 24,003,795), so a
// browser cannot play a single frame until it has fetched the file tail —
// on a slow/flaky session the hero never starts and sits on the static
// beige poster forever (check 21: "stayed on the beige showreel frame in
// every capture and never advanced", while live's cached/warm video
// cycled). The faststart copies put moov first, so playback starts as
// soon as the first bytes arrive, from the same origin as the page.
const SHOWREEL_DESKTOP = "/showreel-2024-looping.mp4";
const SHOWREEL_MOBILE = "/showreel-2024-portrait.mp4";

const CLIENT_LOGOS = Array.from({ length: 15 }, (_, i) => `/logos/client-${i}.svg`);

// Live "Like what you see?" tile (work grid, 3rd column, hidden below lg):
// "Contact us" GooeyButton + Google reviews badge linking to the live
// Google Maps place page. The badge is google-reviews-badge.png
// (400x108) — NOT the white footer badge (GOOGLE_BADGE_WHITE in data).
const GOOGLE_REVIEWS_BADGE =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/google-reviews-badge.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1702301485&s=a559fc5608bf902cd329da89be5a9b01";
const GOOGLE_MAPS_PLACE =
  "https://www.google.com/maps/place/MadeByShape/@53.5302612,-2.5068987,17z/data=!3m1!4b1!4m10!1m2!2m1!1sgoogle+madebyshape!3m6!1s0x487b07e652b96f39:0x5975dd3da8b8b001!8m2!3d53.530258!4d-2.50471!9m1!1b1";

// Live alt text for the five expertise service thumbnails (SERVICES in
// data/site.ts carries no alt field and is not editable from this file).
const SERVICE_ALTS: Record<string, string> = {
  "Brand Identity": "Bag",
  Websites: "1",
  SEO: "5",
  "Craft CMS": "Phone copy",
  Shopify: "Artboard 1 copy 11 2 2x",
};

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
];

export default function Home() {
  const [andyOpen, setAndyOpen] = useState(false);
  const [expertiseAndyOpen, setExpertiseAndyOpen] = useState(false);
  const [testimonialOpen, setTestimonialOpen] = useState(false);
  const blogTrackRef = useRef<HTMLDivElement>(null);
  // R54 F1c: live's Prev is disabled (opacity 0.3) at rest and enabled
  // after Next. Tracked from the track's own scroll position.
  const [blogAtStart, setBlogAtStart] = useState(true);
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

  // Round 22 (Worker E — hero cycling): programmatic playback kick. The
  // <video> has muted+autoplay attributes and React does set the muted
  // property (verified in the render: muted=true, defaultMuted=true), so
  // autoplay itself is allowed — but the browser's own autoplay attempt
  // happens at parse time, before hydration, and if that attempt raced
  // the slow moov-at-end fetch it could be left paused at t=0 with
  // nothing retrying it. Belt and braces: force muted on the element and
  // call play() on mount, again when the video can play, and once more
  // after 2s if it is still paused. All attempts are no-ops once the
  // video is playing; a rejected promise is swallowed. The hero has no
  // pause control, so nothing here can fight the user. The 0.9s fade-in
  // gate above is unchanged — the video still stays transparent until
  // currentTime passes the beige intro.
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = heroVideoRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    const kick = () => {
      if (v.paused) {
        const p = v.play();
        if (p) p.catch(() => {});
      }
    };
    kick();
    v.addEventListener("canplay", kick);
    const t = setTimeout(kick, 2000);
    return () => {
      v.removeEventListener("canplay", kick);
      clearTimeout(t);
    };
  }, []);

  // (The #showreel hash + "Watch our Showreel" open behaviour lives in
  // SiteNav, which owns the single always-mounted showreel modal.)

  const featured = HOME_WORK_SLUGS.map(
    (slug) => WORK_PROJECTS.find((p) => p.slug === slug)!
  );
  const [gary, sketch, nth, ymu] = featured;

  // R54 F1c: live's Next moves exactly ONE slide (528px at 1920), not
  // 0.8x viewport (~2.5 cards). Step = the first card's rendered width
  // (track gap is 0, so pitch == card width).
  const scrollBlog = (dir: number) => {
    const el = blogTrackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".blog-card");
    const step = card ? card.getBoundingClientRect().width : 528;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <>
      {/* Round 21 (item 13 changed the header to a FIXED overlay, so
          round 20's +19px patch no longer applies): the live hero
          wrapper is `pt-20 | lg:pt-32 | xl:pt-40` (80/128/160px) with
          `pb-10 | lg:pb-16` (40/64px) below the video, and with the
          header out of flow the replica hero needs the same padding —
          80px base, 128px at >=1024px, 160px at >=1280px — so the hero
          video sits at y=160 at 1440x900 as on live (live-measured
          2026-12-09, 1920x1000: video y=160, h=882, bottom=1042;
          hero pb=64px, section bottom=1106). The "Hear from Andy"
          pill is NOT fixed by the padding alone: live's pill is a
          `sticky bottom-6 self-end` item in an absolute h-full
          container beside the video, so at scroll 0 it sticks 24px
          above the viewport bottom (live y=908 at 1920x1000) while
          the replica's absolute pill sat at y=950 — 42px lower.
          The .hero-pill-wrap rules below reproduce live's mechanism
          (see the hero markup). One trap: globals.css sets
          `html, body { overflow-x: hidden }`, and `overflow-x:hidden`
          on BODY traps `position:sticky` in Chrome — the pill stayed
          at its natural y=950 instead of sticking to y=908 (verified
          live in the local render: toggling either html or body to
          overflow-x:visible moves the pill to y=908). So this page
          also overrides `body{overflow-x:visible}`; `html` keeps
          overflow-x:hidden, so the viewport still clips horizontal
          overflow exactly as before (no horizontal scrollbar).
          The live testimonial image is 60vh tall (540px at a 900px
          viewport; 40vh at md), not 16:9. */}
      {/* Round 25 (Worker B — hero H1 first-ink x, check 24 item 3):
          live's hero card sits 16px LEFT of the replica's at every
          desktop width, and its eyebrow dot sits 24px RIGHT of the
          replica's — so a pixel scan of the hero read the replica's
          first ink at x=336 (the eyebrow dot, at the card edge) vs
          live's x=357 (the H1 "A", live's dot being at 360). Root cause
          (fresh live home.html, 2026-12-09): live's hero-copy is
          `absolute ... px-2 | lg:px-3 | xl:px-4 ... | lg:left-20 |
          xl:left-40` inside the OUTER container (px-2 | sm:px-6 |
          xl:px-12 | 2xl:px-20 | 3xl:px-40 | 4xl:px-60 — 160px at
          1920px), so live's card x = 160+160 = 320 and its content
          edge = 320+16 = 336, while the replica's .container already
          folds the inner 16px into its own padding (176px at 1920px)
          AND keeps the full left:160px — card x = 176+160 = 336,
          content edge 336 with no left padding. The H1 ink already
          matched (356 both, local Range measurement) because the two
          16px errors cancelled for the H1 — but the eyebrow dot and
          the card edge did not. Fix (page <style> overrides, same
          pattern as the section padding above): hero-copy left is
          live's left MINUS the inner padding the replica's .container
          already carries (68px at lg, 144px at xl+), and hero-copy
          gains live's own left padding (12px lg, 16px xl+), so card
          x = 320, content edge = 336 and H1 ink stays 356 at 1920px
          (208/224/244 at 1280px, 104/116/136 at 1024px — live's
          verbatim values at every desktop breakpoint). The eyebrow
          gains live's inner px-6 (24px at lg+, the `px-3 | lg:px-6`
          on live's eyebrow wrapper), so the dot lands at 360 and
          "Hiya" at 374, as on live. Eyebrow top padding 4px -> 0
          (bottom 4px -> 8px, block height unchanged so the H1 does
          not move): live's eyebrow has no top padding (only mt-px),
          and the replica's 4px put its first-ink y at 170 vs live's
          165. Below lg the layout is the replica's in-flow mobile
          hero, untouched. */}
      <style
        dangerouslySetInnerHTML={{
          __html:
            "section.hero#showreel{padding-top:80px;padding-bottom:40px}@media (min-width:1024px){section.hero#showreel{padding-top:128px;padding-bottom:64px}}@media (min-width:1280px){section.hero#showreel{padding-top:160px}}body{overflow-x:visible}.hero-pill-wrap{position:absolute;top:0;right:0;height:100%;display:flex;z-index:20;padding:16px 24px;pointer-events:none}@media (min-width:1024px){.hero-pill-wrap{padding:24px}}.testimonial-img{height:60vh}@media (min-width:768px) and (max-width:1023px){.testimonial-img{height:40vh}}@media (min-width:1024px){.hero-copy{left:68px;padding:0 12px 0 12px}.hero-eyebrow{padding:0 24px}}@media (min-width:1280px){.hero-copy{left:160px;padding:0;background:transparent;border-radius:0}.hero h1{padding-top:53px;padding-bottom:1px}.hero-actions{margin-bottom:-12px}}",
        }}
      />
      {/* ---------- HERO "HEAR FROM ANDY" MODAL ---------- */}
      {/* Live homepage modal 430895 (dispatched by the hero "Hear from
          Andy" pill): Vimeo 822986690. Vimeo titles that video "MadeByShape
          Airbnb Workation" — it opens on the aerial shot of the Whalley
          Airbnb house, which is what the live pill opens (round 13:
          verified against fresh live HTML + Vimeo oEmbed titles +
          thumbnails). The Stoneletters testimonial video is 743096229 and
          opens from the testimonial feature block below — NOT from this
          pill. Always mounted (hidden until opened) so its iframe is in
          the built HTML, as on the live homepage. Round 17: the modal
          sat right after its trigger section — on live all four
          homepage modals come before the AI section (home.html modal
          430895 ~line 895, AI section ~line 3379); rendering the three
          page modals after the AI section put their iframes in the AI
          section's region. Round 47 (item 5, fresh live home.html
          2026-12-10): live's modal iframe (90901) sits BEFORE its
          trigger pill ("Hear from Andy" 96647) and before the H1
          (99362), so the modal moved to before the hero section —
          iframe + controls before the trigger in the AX order, as on
          live. Same component, only DOM order changed. */}
      <VimeoModal videoId="822986690" variant="andy" onClose={() => setAndyOpen(false)} visible={andyOpen} />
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
                  ≥1024px), no controls — exactly as live. The live hero
                  <video> has NO Play/Pause or Mute buttons (round 13:
                  the replica's inline hero buttons were removed — the
                  live homepage's 4 Play/Pause + 4 Mute sets all live
                  inside its four Vimeo modals). preload="auto"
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
                onTimeUpdate={(e) => {
                  if (!heroFrameReady && e.currentTarget.currentTime > 0.9) {
                    setHeroFrameReady(true);
                  }
                }}
              >
                <source src={SHOWREEL_MOBILE} type="video/mp4" media="(max-width: 1023px)" />
                <source src={SHOWREEL_DESKTOP} type="video/mp4" media="(min-width: 1024px)" />
              </video>
            </div>
            {/* Live hero pill (round 21, live-measured 2026-12-09,
                1920x1000): the pill is NOT inside the video panel on
                live — it is a `sticky bottom-6 self-end` item in an
                absolute h-full container beside the video, so at
                scroll 0 it sticks 24px above the viewport bottom
                (live pill y=908, bottom=976) and settles 24px above
                the video bottom once scrolled (y=950, bottom=1018).
                The replica's old absolute pill inside the panel sat
                at y=950 at scroll 0 — 42px lower than live. This
                wrapper (.hero-pill-wrap, see the page <style>) is
                the same mechanism: absolute, h-full of the panel
                wrap, pill sticky bottom:24px, self-end. Visuals
                unchanged: 256x68, two lines — "Hear from Andy" /
                "Co-Founder of Shape" (16px, second line font-light
                grey) — white rounded-full pill, 56px photo circle
                with the white play triangle overlaid, padding
                6px 32px 6px 6px. On live it dispatches modal 430895
                (Vimeo 822986690, "MadeByShape Airbnb Workation");
                an <a href="#"> LINK (r16/home.html), not a button. */}
            <div className="hero-pill-wrap">
              <a
                href="#"
                className="hero-showreel-btn"
                onClick={(e) => {
                  e.preventDefault();
                  setAndyOpen(true);
                }}
                style={{
                  position: "sticky",
                  bottom: 24,
                  alignSelf: "flex-end",
                  pointerEvents: "auto",
                  display: "inline-flex",
                  alignItems: "center",
                  borderRadius: 999,
                  padding: "6px 25.6px 6px 6px",
                  background: "#ffffff",
                  fontSize: 16,
                  fontWeight: 400,
                  lineHeight: 1.25,
                  letterSpacing: "-0.025em",
                  boxShadow: "none",
                  textDecoration: "none",
                }}
              >
                <span
                  style={{
                    position: "relative",
                    width: 56,
                    height: 56,
                    marginRight: 12,
                    borderRadius: "50%",
                    overflow: "hidden",
                    flexShrink: 0,
                    background: "#4b5563",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="12" height="16" viewBox="0 0 384 512" fill="#ffffff" aria-hidden="true" style={{ position: "relative", zIndex: 1 }}>
                    <path d="M384 256L0 32v448l384-224z" />
                  </svg>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ANDY_PHOTO} alt="Shape April 2022 HR 186" width={56} height={56} style={{ position: "absolute", inset: 0, zIndex: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                </span>
                <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
                  <span>Hear from Andy</span>
                  <span style={{ fontWeight: 300, color: "#9ca3af" }}>Co-Founder of Shape</span>
                </span>
              </a>
            </div>

            {/* R55 Worker D (hero card rebuild): live's hero card is NOT
                one white block — it is three white pieces (eyebrow row,
                H1 with per-line white fragments, actions row) plus the
                white side block over the video's top-left corner and the
                concave scoop SVGs at the piece corners. The old single
                .hero-copy white block + its replica-only notch-br tab are
                gone (live's HTML contains zero `notch` strings). The H1
                keeps its exact text position (x336 y197); its white now
                paints per line via display:inline +
                box-decoration-break:clone + the #goo filter below (live's
                own mechanism, fresh live home.html 2026-12-11). The
                pieces only apply at >=1280px (globals.css); below that
                the card keeps its previous stacked-block shape. */}
            <div className="hero-copy">
              <div className="hero-side-block" aria-hidden="true" />
              <svg className="hero-side-scoop hero-side-scoop-l" viewBox="0 0 100 100" aria-hidden="true">
                <path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" />
              </svg>
              <svg className="hero-side-scoop hero-side-scoop-r" viewBox="0 0 100 100" aria-hidden="true">
                <path d="M98.1 0h1.9v51.9h-1.9c0-27.6-22.4-50-50-50V0h50z" />
              </svg>
              {/* R54 F1b: relative + z-index so the eyebrow stays visible
                  over the H1's white pt-16 area below (the H1 box now
                  starts at y133, overlapping the eyebrow). */}
              <div className="hero-eyebrow" style={{ position: "relative", zIndex: 2 }}>
                <span className="dot" />
                Hiya, we’re Shape <span className="wave">👋</span>
              </div>
              {/* R55 Worker D: the H1 wrapper carries live's top-right
                  scoop (the white crescent at the H1 box's top-right
                  corner) and the #goo filter defs. The H1 itself is
                  display:inline with box-decoration-break:clone (see
                  globals.css): each line fragment paints its own white
                  box, so the card's right edge steps in per line exactly
                  as on live (1004.8 / 980 / 883 at 1920). No trailing
                  &nbsp; after the lines (live has &nbsp;&nbsp;, but the
                  replica's wider Space Grotesk lines land within ~1px
                  of live's fragment edges without them). */}
              <div className="hero-h1-wrap">
                <svg className="hero-h1-scoop" viewBox="0 0 100 100" aria-hidden="true">
                  <path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" />
                </svg>
                <h1>
                  {/* R55 Worker D: live's H1 line spans carry
                      position:relative with DESCENDING z-indexes
                      (2 / 1 / 0) — without them, each line's white
                      fragment background paints over the PREVIOUS
                      line's text where the fragments overlap
                      (box-decoration-break:clone clones the pt/pb to
                      every fragment), and the goo filter then erases
                      the covered text: lines 1–2 came out nearly
                      blank. The z-indexes lift every line's text
                      above all three fragment backgrounds, exactly
                      as on live. */}
                  <span className="h1-line" style={{ position: "relative", zIndex: 2 }}>A web design and</span>
                  <br />
                  <span className="h1-line" style={{ position: "relative", zIndex: 1 }}>branding agency</span>
                  <br />
                  <span className="h1-line" style={{ position: "relative", zIndex: 0 }}>in Manchester</span>
                </h1>
                <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
                  <defs>
                    <filter id="goo" colorInterpolationFilters="sRGB">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
                      <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />
                      <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                    </filter>
                  </defs>
                </svg>
              </div>
              <div className="hero-actions">
                <GooeyButton href="/work/" dark>
                  View our work
                </GooeyButton>
                {/* R55 Worker D: live's "Meet the team" is a text-only
                    link (110.2px) with the arrow as a separate element
                    after it — the replica's old link carried the arrow
                    inside, 129.9px wide. The group below reproduces
                    live's structure (link + arrow, no gap). */}
                <span className="hero-meet-group">
                  <a href="/meet-the-team/" className="text-link">
                    Meet the team
                  </a>
                  <ArrowIcon style={{ marginTop: 2 }} />
                </span>
                <svg className="hero-actions-scoop" viewBox="0 0 100 100" aria-hidden="true">
                  <path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" />
                </svg>
              </div>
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
            {/* Live "Who are we?" heading (round 15/20): an h2 whose copy
                carries inline links — "web design" (/web-design/) and
                "branding agency" (/branding/), both target=_blank with
                rel="noreferrer noopener" as live — followed by the
                "About Shape" lime pill AND the "Meet the Team" text link
                (live: /meet-the-team/, link style with arrow). Round 20:
                the spaces around the links are plain JSX text (no
                {" "} fragments) so the emitted HTML carries them as
                part of the text nodes — exactly as live's
                "<p>An independent <a>web design</a> and <a>branding
                agency</a> in Manchester ..." — instead of isolated
                space nodes bracketed by <!-- --> comments. */}
            <div>
              <h2 className="statement-text">
                An independent <a href="https://madebyshape.co.uk/web-design/" target="_blank" rel="noreferrer noopener" style={{ textDecoration: "underline" }}>web design</a> and <a href="https://madebyshape.co.uk/branding/" target="_blank" rel="noreferrer noopener" style={{ textDecoration: "underline" }}>branding agency</a> in Manchester set up in 2010 who care, build relationships, have industry experience, and win awards.
              </h2>
              <div className="statement-actions">
                <GooeyButton href="/about/">About Shape</GooeyButton>
                <a href="/meet-the-team/" className="text-link">
                  Meet the Team <ArrowIcon style={{ verticalAlign: "-1px", marginLeft: 2 }} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CLIENT LOGO MARQUEE ---------- */}
      {/* Round 20: plain <div>, not a <section aria-label="Our clients">
          — a labelled <section> is an implicit region landmark, and the
          live site wraps its logo marquee in no region at all (plain
          div, no aria-label). */}
      <div className="logo-marquee">
        <div className="logo-marquee-track">
          {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={src} alt="" loading="lazy" style={{ height: 56, width: "auto" }} />
          ))}
        </div>
      </div>

      {/* ---------- WORK ---------- */}
      <section id="work">
        <div className="container">
          {/* R54 G1: live's work section is NOT a carousel — it is a
              flex-wrap pair of columns (fresh live probe 2026-12-10,
              1920): LEFT column (x160 w800, md:mt-20) holds Gary, Sketch,
              then the desktop "Like what you see?" tile; RIGHT column
              (x960 w800) holds the "Take a look at our projects" heading
              (1136,1728.4) 448x144, 2 lines at 72px, then Nth, YMU, then
              the mobile tile twin. The replica therefore uses the same
              two-column stacks inside .work-grid, so the tile sits in the
              left column's flow instead of forcing a 3rd grid row.
              Size/weight (72px/400) come from F2's #work .work-title rule
              in globals.css. The "carousel" reading in the old comment
              below was wrong: live has no work Swiper (only the logo
              marquee and the blog are Swipers). The heading is kept as
              ONE instance (live duplicates it: a hidden lg:hidden twin
              for mobile); the Like tile is kept as TWO instances exactly
              as live (desktop after Sketch, mobile after YMU). */}
          <style>{`
            .like-tile-wrap { display: none; }
            @media (min-width: 1024px) {
              .like-tile-wrap { display: block; }
              .like-tile-wrap-mobile { display: none; }
              /* Heading inside the right column, as on live: live's label
                 (24px) + space-y-5 (20px) puts its H2 44px below the column
                 top, and its head wrapper carries mb-20 (80px) before Nth.
                 The replica label is 38px tall (14px top padding + 24px
                 line), so gap 6px lands the H2 at +44 and mb 80px lands
                 Nth at +268 — live's offsets exactly. */
              .work-col-right .work-head { grid-template-columns: 1fr; gap: 6px; margin-bottom: 80px; }
            }
            @media (min-width: 1800px) and (max-width: 2099px) {
              /* Live's size is a fixed 72px (72px at 1860/1900/1920);
                 the globals clamp(36px, 3.75vw, 72px) gives 69.75/71.25
                 below 1920, so the H2 renders 139.5/142.5 tall instead of
                 144. Pin it here, in this band only. */
              #work .work-title { font-size: 72px; }
              /* Live's H2 x follows 0.75W - 304 (1136 @1920, 1121 @1900,
                 1091 @1860); the replica's right-column content edge is
                 W - 176, so margin-right 0.25W - 320 centres the 448px
                 block exactly as live at every width in this band. */
              .work-head-top { width: 448px; margin-left: auto; margin-right: calc(25vw - 320px); grid-template-columns: 1fr; }
            }
          `}</style>
          <div className="work-grid">
            {/* LEFT column — live's md:w-8/16 md:mt-20 column: Gary,
                Sketch, then the desktop "Like what you see?" tile. The
                work-grid-first margin-top:80px (globals) is live's
                md:mt-20 on this column, not on the Gary card. */}
            <div className="work-grid-item work-grid-first work-col-left">
              <WorkCard project={gary} />
              <WorkCard project={sketch} />
              {/* Live "Like what you see?" tile, desktop instance
                  (fresh live home HTML 2026-12-10: "Like what <br/> you
                  see?" in a `w-full hidden | lg:flex` div after Sketch
                  — F3's "not found" was the <br/> splitting the string,
                  so a contiguous search missed it; the tile DOES exist
                  on live, 48/400 H2 at (463.1,3362.8) 193.8x96 with the
                  Google badge at (463.1,3526.8) 193.8x51.8). Centred
                  column — heading, "Contact us" lime pill, Google
                  reviews badge linking to the live Google Maps place
                  page. NOT a lime box and NOT a single link wrapping
                  the whole tile. Padding 0 + margin-bottom 40 match
                  live's tile footprint (content + mb-10); the old 40px
                  padding + 80px card margin made it 673px tall. */}
              <div className="like-tile-wrap">
                <div
                  className="work-card like-tile"
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 0, marginBottom: 40, width: "100%" }}
                >
                  <h2
                    style={{ fontSize: "clamp(24px, 2.5vw, 48px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1, margin: "0 0 20px" }}
                  >
                    Like what <br /> you see?
                  </h2>
                  <GooeyButton href="/contact/">Contact us</GooeyButton>
                  <a
                    href={GOOGLE_MAPS_PLACE}
                    target="_blank"
                    rel="noreferrer noopener"
                    style={{ display: "block", marginTop: 12 }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={GOOGLE_REVIEWS_BADGE}
                      alt="Google reviews badge"
                      width={400}
                      height={108}
                      loading="lazy"
                      style={{ width: 193.8, height: "auto", display: "block" }}
                    />
                  </a>
                </div>
              </div>
            </div>
            {/* RIGHT column — live's md:w-8/16 column: the work heading,
                Nth, YMU, then the mobile "Like what you see?" tile
                (live's `w-full | lg:hidden` twin after YMU). */}
            <div className="work-grid-item work-col-right">
              <div className="work-head work-head-top">
                <span className="section-label">
                  <span className="dot" /> Our Work
                </span>
                <h2 className="work-title">Take a look at our projects</h2>
              </div>
              <WorkCard project={nth} />
              <WorkCard project={ymu} />
              <div className="like-tile-wrap-mobile">
                <div
                  className="work-card like-tile"
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 0, marginBottom: 40, width: "100%" }}
                >
                  <h2
                    style={{ fontSize: "clamp(24px, 2.5vw, 48px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1, margin: "0 0 20px" }}
                  >
                    Like what <br /> you see?
                  </h2>
                  <GooeyButton href="/contact/">Contact us</GooeyButton>
                  <a
                    href={GOOGLE_MAPS_PLACE}
                    target="_blank"
                    rel="noreferrer noopener"
                    style={{ display: "block", marginTop: 12 }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={GOOGLE_REVIEWS_BADGE}
                      alt="Google reviews badge"
                      width={400}
                      height={108}
                      loading="lazy"
                      style={{ width: 193.8, height: "auto", display: "block" }}
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- EXPERTISE "HEAR FROM ANDY" MODAL ---------- */}
      {/* Live homepage modal 430950 (dispatched by the sticky "Hear from
          Andy" pill beside the expertise list): Vimeo 822986690, the
          second instance of that video on the live homepage. Always
          mounted, like the other modals — so the built homepage carries
          four modal iframes (showreel, hero, expertise, testimonial) and
          4× "Play/Pause video" + 4× "Mute/Unmute video", all inside
          modals, exactly as on live. Round 17: the modal sat right after
          its trigger section, before the AI section (see the hero modal
          note above). Round 47 (item 5, fresh live home.html
          2026-12-10): live's modal iframe (240125) sits BEFORE its
          trigger pill ("Hear from Andy" 249250), so the modal moved to
          before the expertise section — iframe + controls before the
          trigger in the AX order, as on live. */}
      <VimeoModal videoId="822986690" variant="andy" onClose={() => setExpertiseAndyOpen(false)} visible={expertiseAndyOpen} />
      {/* ---------- BLACK EXPERTISE / SERVICES ---------- */}
      <section id="services" className="expertise">
        <div className="container">
          <div className="expertise-inner">
            <div className="container">
              <div className="expertise-head">
                <div className="expertise-label">
                  <span className="dot" /> Our Expertise
                </div>
                {/* Live expertise head: heading + intro + "See all services"
                    only — no video. The replica's inline Vimeo iframe here
                    (743096229, the Stoneletters testimonial, with native
                    controls) is removed in round 13: on live that video
                    opens from the testimonial feature block below (full-area
                    link, modal 426302), and the expertise section's own
                    video trigger is the sticky "Hear from Andy" pill beside
                    the service list (modal 430950 → 822986690). */}
                <div className="expertise-intro">
                  <h2>How we take your business to the next level</h2>
                  <div>
                    <p>
                      We are a digital marketing agency with expertise, and
                      we’re on a mission to help you take the next step in
                      your business.
                    </p>
                    <GooeyButton href="/services/">See all services</GooeyButton>
                  </div>
                </div>
              </div>

              <div className="svc-flex" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start" }}>
                {/* Live: sticky "Hear from Andy / Co-founder of Shape" pill
                    in the left column beside the service list — a white pill
                    with Andy's photo, opening modal 430950 (Vimeo
                    822986690, the second instance of that video on the live
                    homepage). Sticky to the viewport bottom while the list
                    scrolls, exactly as live. */}
                <div className="svc-left-col" style={{ alignSelf: "stretch", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                  {/* Live: sticky "Hear from Andy" pill is an <a href="#"
                      LINK (r16/home.html, modal 430950), not a button. */}
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setExpertiseAndyOpen(true);
                    }}
                    style={{
                      position: "sticky",
                      bottom: 24,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      background: "#ffffff",
                      color: "#010202",
                      border: 0,
                      borderRadius: 999,
                      padding: "6px 32px 6px 6px",
                      cursor: "pointer",
                      textAlign: "left",
                      textDecoration: "none",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
                      alignSelf: "flex-start",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={ANDY_PHOTO} alt="Andy" width={56} height={56} style={{ borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
                    <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
                      <span style={{ fontWeight: 600, fontSize: 15 }}>Hear from Andy</span>
                      <span style={{ fontWeight: 300, fontSize: 14, color: "#666666" }}>Co-founder of Shape</span>
                    </span>
                  </a>
                </div>
                <div className="svc-right-col" style={{ flex: "1 1 480px", minWidth: 0 }}>
                  {/* Live service rows (round 15): each service is a full-
                      width image LINK — a hover-expanding thumbnail (80px
                      on mobile, 144px at md, hidden until hover at lg)
                      beside a huge title (8vw / 7vw lg / 6vw 4xl), rows
                      separated by a bottom border, NO description text.
                      The old text-headed card grid (.expertise-list) is
                      gone. Thumbnail behaviour lives in the <style> below
                      because globals.css is not editable from this file. */}
                  <style>{`
                    .svc-thumb { width: 80px; height: 64px; flex-shrink: 0; border-radius: 12px; overflow: hidden; position: relative; }
                    .svc-thumb img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
                    @media (min-width: 768px) { .svc-thumb { width: 144px; height: 112px; } }
                    @media (min-width: 1024px) {
                      .svc-thumb { width: 0; border-radius: 16px; transition: width 0.7s ease; }
                      .svc-thumb img { opacity: 0; transition: opacity 0.3s ease; }
                      .svc-row:hover .svc-thumb, .svc-row:focus-visible .svc-thumb { width: 144px; }
                      .svc-row:hover .svc-thumb img, .svc-row:focus-visible .svc-thumb img { opacity: 1; }
                    }
                    @media (min-width: 1920px) { .svc-thumb { height: 160px; } }
                    .svc-name { display: block; font-size: 8vw; line-height: 1.05; letter-spacing: -0.025em; font-weight: 400; color: #ffffff; transform: translateX(24px); transition: transform 0.2s ease; }
                    @media (min-width: 1024px) {
                      .svc-name { font-size: 7vw; transform: none; }
                      .svc-row:hover .svc-name { transform: translateX(24px); }
                    }
                    @media (min-width: 1920px) { .svc-name { font-size: 7vw; } }
                    /* R54 F1b: live's service list spans the full outer
                       container (rows x676 w1068 at 1920), not the nested
                       .container inset (rows x664 w904) — at 1800-2099px
                       the flex row breaks out of the nested 176px padding
                       and the pill column widens to 484px, landing the
                       rows exactly on live's x676/w1068. Below 1800px the
                       old 280px column + 32px gap are untouched. */
                    .svc-flex { gap: 32px; }
                    .svc-left-col { flex: 0 0 280px; }
                    @media (min-width: 1800px) and (max-width: 2099px) {
                      .svc-flex { margin-left: -176px; margin-right: -176px; gap: 0; }
                      .svc-left-col { flex-basis: 484px; }
                      .svc-right-col { padding-left: 16px; }
                    }
                  `}</style>
                  {SERVICES.map((s) => (
                    <a
                      key={s.title}
                      href={s.href}
                      className="expertise-row svc-row"
                      style={{ display: "flex", alignItems: "center", gap: 24, textDecoration: "none" }}
                    >
                      <span className="svc-thumb">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={s.image} alt={SERVICE_ALTS[s.title] ?? s.title} loading="lazy" />
                      </span>
                      <span className="svc-name">{s.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* ---------- TESTIMONIAL VIDEO MODAL ---------- */}
      {/* Live homepage modal 426302 (dispatched by the testimonial feature
          block's full-area link and its "Play video" pill): Vimeo
          743096229, the Stoneletters testimonial video (Vimeo title
          "Stoneletters Testimonial.mp4", dark-blue STONELETTERS title
          card). Always mounted. The YMU card has NO pill and NO modal on
          live — it is a plain inline video (see WorkCard). Round 17:
          the modal sat right after its trigger section, before the AI
          section (see the hero modal note above). Round 47 (item 5,
          fresh live home.html 2026-12-10): live's modal iframe (262344)
          sits BEFORE the testimonial block's "Play video" links (266439,
          276400), so the modal moved to before the testimonial section
          — iframe + controls before the "Play video" links in the AX
          order, as on live. The full-area link inside the block was
          also moved before the image (live: link 266439, image 269492).
          Same components, only DOM order changed. */}
      <VimeoModal videoId="743096229" variant="testimonial" onClose={() => setTestimonialOpen(false)} visible={testimonialOpen} />
      {/* ---------- TESTIMONIAL FEATURE BLOCK ---------- */}
      {/* Live homepage: the Stoneletters testimonial is a full-width
          feature block, NOT a side-by-side card. A full-area link covers
          the whole image and opens modal 426302 (Vimeo 743096229 — Vimeo
          title "Stoneletters Testimonial.mp4", the dark-blue STONELETTERS
          title card), with a lime play circle bottom-left, the quote
          overlaid top-left on white, and Hannah's author chip top-left
          under the quote (round 20: live geometry — the chip is NOT
          bottom-right). A lime "Play video" pill in a white tab at the
          image's bottom-right opens the same modal (hidden below lg on
          live, where the full-area link is the affordance; R54 F1b moved
          it inside the image to match live). Round 13 replaces the old side-by-side layout +
          "▶ Play video" button, which wrongly opened 822986690 (the
          workation video). */}
      <section className="testimonial">
        <div className="container">
          <div style={{ position: "relative" }}>
            <div aria-hidden="true" style={{ position: "absolute", top: -48, left: 0, width: "100%", height: 320, background: "#010202", borderRadius: "24px 24px 0 0" }} />
            <div className="testimonial-img" style={{ position: "relative", borderRadius: 24, overflow: "hidden", background: "var(--panel)" }}>
              {/* Full-area link opening modal 426302 (Vimeo 743096229).
                  Live (r16/home.html): a bare <a href="#"> with a sr-only
                  "Play video" div inside — no aria-label. */}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setTestimonialOpen(true);
                }}
                style={{ position: "absolute", inset: 0, zIndex: 20, display: "flex", alignItems: "flex-end", justifyContent: "flex-start", padding: 40 }}
              >
                <span className="sr-only">Play video</span>
                {/* R55 worker E (item 9): live's play circle is 64×64 at
                    +40/+40 from the image corner (was 56px at +24/+24);
                    the link's padding sets it relative to the image. */}
                <span style={{ flexShrink: 0, width: 64, height: 64, borderRadius: 999, background: "var(--lime)", color: "#010202", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="14" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                    <path d="M384 256L0 32v448l384-224z" />
                  </svg>
                </span>
              </a>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={STONELETTERS_IMAGE} alt="Stoneletters testimonial large image" loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />

              {/* Quote + author chip, top-left column on white (round 20,
                  live geometry 2026-12-09, 1440x900: the column sits
                  24px down / 40px in from the image's top-left corner
                  (R54 F1b: live quote y-offset from image top is +52, so
                  top is 24px, not 40px); the author
                  chip hangs directly under the quote, and "Hannah
                  Wessel" is VISIBLE TEXT above "Co-Founder,
                  Stoneletters" — exactly where live shows it. Live chip:
                  48px rounded photo, 16px name, 14px font-light grey
                  role, 16px padding, 12px gap. The old bottom-right
                  chip (56px circle photo, 15px name) did not match
                  live, where the name sits top-left under the quote. */}
              {/* R55 worker E (items 7, 10, 11): live geometry — the column
                  sits 40px down / 40px in from the image's top-left
                  corner (was top 24); the quote icon is 32×32, absolutely
                  positioned +24/+24 inside the column (was 50×28
                  straddling the column's top-left corner); the quote box
                  is 12px vertical padding only (was 8px 20px), with each
                  line carrying its own left padding exactly like live's
                  line spans (L1 96px so the text starts clear of the
                  icon, L2/L3 20px) — box height 168, width ~631 vs
                  live's 628 (residual is Space Grotesk metrics on L2);
                  the chip overlaps the quote by 13px (was 1px) so the
                  photo sits at +223 from the image top, as live. */}
              <div style={{ position: "absolute", top: 40, left: 40, zIndex: 20, pointerEvents: "none", display: "flex", flexDirection: "column", alignItems: "flex-start", maxWidth: "min(700px, 88%)" }}>
                <svg width="32" height="32" viewBox="0 0 17 11" fill="currentColor" aria-hidden="true" style={{ position: "absolute", top: 24, left: 24, color: "#010202", background: "#ffffff", width: 32, height: 32 }}>
                  <path d="M0 6.646C0 3.107 2.531 1.002 4.11.032c.2-.123.416.133.262.312A8.202 8.202 0 002.92 2.777 4.023 4.023 0 110 6.647zm8.955 0c0-3.539 2.531-5.644 4.11-6.613.2-.123.416.132.263.31a8.202 8.202 0 00-1.454 2.434 4.023 4.023 0 11-2.92 3.87z" />
                </svg>
                <div style={{ background: "#ffffff", color: "#010202", display: "inline-block", padding: "12px 0", marginTop: 12, fontSize: "clamp(20px, 2.5vw, 48px)", lineHeight: 1, letterSpacing: "-0.02em", fontWeight: 400 }}>
                  <span style={{ paddingLeft: 96 }}>Shape created</span>
                  <br />
                  <span style={{ paddingLeft: 20 }}>something better than I ever</span>
                  <br />
                  <span style={{ paddingLeft: 20 }}>could have imagined</span>
                </div>
                {/* Author chip, attached under the quote. */}
                <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#ffffff", color: "#010202", borderRadius: "0 0 12px 12px", padding: 16, marginTop: -13, pointerEvents: "none" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={HANNAH_PHOTO} alt="Hannah Wessel Profile image" loading="lazy" style={{ width: 48, height: 48, borderRadius: 8, objectFit: "cover" }} />
                  <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
                    <span style={{ fontSize: 16 }}>Hannah Wessel</span>
                    <span style={{ fontWeight: 300, fontSize: 14, color: "#9ca3af" }}>Co-Founder, Stoneletters</span>
                  </span>
                </div>
              </div>
              {/* R54 F1b: live's bottom-right white tab (absolute bottom-0
                  right-0, pl-4 pt-4, rounded-tl) holding the "Play video"
                  pill + "View more testimonials" side by side — live's
                  pill sits at (1344.1,5756.1). The old below-image row is
                  gone; the tab sits inside the image, above the full-area
                  link (z-30 vs the link's z-20), and keeps both links. */}
              <div style={{ position: "absolute", bottom: 0, right: 0, zIndex: 30, display: "flex", gap: 24, alignItems: "center", background: "#ffffff", padding: "16px 0 0 16px", borderTopLeftRadius: 24 }}>
                {/* Live "Play video" pill (GooeyButton style, lime pill +
                    arrow chip) opening modal 426302 — hidden below lg on
                    live. Live it is an <a href=""> LINK (r16/home.html),
                    not a button — the testimonial carries two "Play video"
                    links (this pill + the full-area link above). */}
                <a
                  href="#"
                  className="gooey-btn hide-below-lg testi-pill"
                  onClick={(e) => {
                    e.preventDefault();
                    setTestimonialOpen(true);
                  }}
                >
                  <span className="gooey-pill">Play video</span>
                  <span className="gooey-chip">
                    <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                      <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
                    </svg>
                  </span>
                </a>
                {/* R55 worker E (item 8): wrapper scopes the black-pill
                    override (globals.css) to this instance only — the
                    hero "View our work" GooeyButton is untouched. */}
                <span className="testi-view-more">
                  <GooeyButton href="/testimonials/">View more testimonials</GooeyButton>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* ---------- SHARING THE LOVE ---------- */}
      {/* R54 F1c: live is two columns — H2 left (x176–980, w804),
          paragraphs right (x1076 w628). At 1800–2099px the flex row is
          804 + 96 gap + 628 = 1528 inside the 1568 container, landing
          both columns on live's x (scoped like F1b's services breakout:
          the 176px container padding only holds in that range). Below
          1800px it stacks as before. H2 48px/400 and paragraphs 18px/300
          lh 28 come from F2's home-scoped globals override
          (.testimonial + .sharing h2/p) — not duplicated here. */}
      <section className="sharing">
        {/* R54 fix-first (coordinator): this <style> block MUST live inside
            the sharing section — placed between the sections it broke F2's
            .testimonial + .sharing adjacency selectors, so the H2/paragraph
            overrides never matched and sharing rendered 56px/700. */}
        <style>{`
          @media (min-width: 1800px) and (max-width: 2099px) {
            .sharing-cols { display: flex; gap: 96px; align-items: flex-start; }
            .sharing-head-col { flex: 0 0 804px; min-width: 0; }
            .sharing-body-col { flex: 0 0 628px; min-width: 0; }
          }
        `}</style>
        <div className="container">
          <div className="sharing-cols">
            <div className="sharing-head-col">
              <span className="section-label">
                <span className="dot" /> Sharing the love
              </span>
              <h2>
                A web design agency in Manchester that cares about you and your
                brand, no matter the size or what industry your business is in.
              </h2>
            </div>
            <div className="sharing-body-col">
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
                you to manage your website pages, content and SEO easily. We're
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
              {/* Live (r19/home.html): a second "About Shape" gooey pill
                  follows the "Sharing the love" paragraphs ("...with us today."
                  → "About Shape", href https://madebyshape.co.uk/about/) —
                  the replica had only the statement section's pill. */}
              <div style={{ marginTop: 32 }}>
                <GooeyButton href="/about/">About Shape</GooeyButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- "LET'S WORK TOGETHER" TICKER ---------- */}
      {/* R43: live homepage order is ticker → blog → photo strip → AI
          → footer (fresh live home HTML 2026-12-10: ticker links
          @287122, Blog H2 @289300; settled render at 1920x1000:
          ticker y=6452, first blog card y=7022). The ticker sits
          BEFORE the Blog heading in live's DOM and renders above
          the blog cards. R54 F1c: the homepage now uses the shared
          WorkTogetherMarquee — F3 rewrote it in round 54 to plain
          <div>s (no <section>, no aria-label, exactly like live) with
          live's two drag rows, so the old "do not reintroduce the
          component here" note (it rendered a labelled <section>) is
          stale. Live: two rows x 3 items, 192px/400 lh 220.8, band
          569.6, static at rest, drag-carousel. */}
      <WorkTogetherMarquee />


      {/* ---------- BLOG ---------- */}
      {/* R54 F1c: live is side-by-side — heading column left (x176 w384:
          H2 + "View the blog" + controls), carousel right, first card
          x600 (384 + 40 gap). Scoped to 1800–2099px like the services
          breakout (the 176px container padding only holds there); below
          that the old stacked layout is untouched. The .work-head 1fr
          override is needed because globals makes it 4fr/11fr at
          >=1024px, which would squeeze the H2 into ~100px inside the
          384px column. H2 48px/400 comes from F2's #blog .work-title
          globals override. */}
      <style>{`
        @media (min-width: 1800px) and (max-width: 2099px) {
          .blog-cols { display: flex; gap: 40px; align-items: flex-start; }
          .blog-head-col { flex: 0 0 384px; min-width: 0; }
          .blog-head-col .work-head { grid-template-columns: 1fr; }
          .blog-cols .blog-grid { flex: 1 1 auto; min-width: 0; }
        }
      `}</style>
      <section id="blog">
        <div className="container">
          <div className="blog-cols">
            <div className="blog-head-col">
          <div className="work-head">
            <span className="section-label">
              <span className="dot" /> Blog
            </span>
            <h2 className="work-title">
              The latest from our design studio
            </h2>
          </div>
          {/* Live blog order (r18/home.html): heading → "View the blog"
              → Previous/Next controls → cards. "View the blog" sits
              BEFORE the controls on live (offset 290522, before Previous
              292045 / Next 292670), not after the cards. */}
          <div style={{ marginBottom: 24 }}>
            <GooeyButton href="/web-design-blog/">View the blog</GooeyButton>
          </div>
          <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
            <a href="#" className="carousel-nav-btn" onClick={(e) => { e.preventDefault(); scrollBlog(-1); }} aria-label="Previous Slide" aria-disabled={blogAtStart} style={{ opacity: blogAtStart ? 0.3 : 1 }}>
              <span className="sr-only">Previous Slide</span>
              <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                <path d="M25.4 278.6L2.7 256l22.6-22.6 144-144L192 66.7l45.2 45.3-22.6 22.6-89.4 89.4H448v64H125.3l89.4 89.4 22.5 22.6-45.2 45.3-22.6-22.6-144-144z" />
              </svg>
            </a>
            <a href="#" className="carousel-nav-btn" onClick={(e) => { e.preventDefault(); scrollBlog(1); }} aria-label="Next Slide">
              <span className="sr-only">Next Slide</span>
              <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                <path d="M422.6 278.6l22.7-22.6-22.6-22.6-144-144L256 66.7 210.8 112l22.6 22.6 89.4 89.4H0v64h322.7l-89.4 89.4-22.5 22.6 45.2 45.3 22.6-22.6 144-144z" />
              </svg>
            </a>
          </div>
          </div>
          <div
            ref={blogTrackRef}
            className="blog-grid"
            onScroll={(e) => setBlogAtStart(e.currentTarget.scrollLeft <= 0)}
            style={{ display: "flex", overflowX: "auto", gap: 0, scrollSnapType: "x mandatory", paddingBottom: 8 }}
          >
            {HOME_BLOG_POSTS.map((post, i) => (
              <a
                key={post.slug}
                href={`/web-design-blog/${post.slug}/`}
                className="blog-card"
                style={{ flex: "0 0 min(528px, 85vw)", scrollSnapAlign: "start" }}
              >
                <div className="blog-card-media">
                  {/* Live card order (home.html): the AUTHOR image comes
                      BEFORE the article image in DOM order (author notch
                      first, article photo second). The notch is absolutely
                      positioned, so the swap changes no visuals. */}
                  {post.authorImg && (
                    <span className="blog-card-avatar-notch">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {/* Live alt for the 6th card's author avatar
                          (why-i-chose-to-work-for-a-small-design-agency,
                          Ella-MadeByShape.jpg) is "Ellaprofikle" —
                          verified in ~/workspace/r18/live-home.html.
                          blogAvatarAlt() returns "Ella Made By Shape"
                          for this card, which is the replica's old (wrong)
                          value; the override swaps the two live alts into
                          their correct places (see the article img below). */}
                      <img className="blog-card-avatar" src={post.authorImg} alt={i === 5 ? "Ellaprofikle" : blogAvatarAlt(post.author, post.authorImg)} loading="lazy" />
                    </span>
                  )}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {/* Live alt for the 6th card's article image
                      (why-i-chose-to-work-for-a-small-design-agency,
                      Shape-Cards-011.jpg) is "Mike and Tom share a joke
                      during a game of cards" — verified in
                      ~/workspace/r18/live-home.html. The alt map returns
                      "Ellaprofikle" for this slug, which is the AUTHOR
                      avatar's live alt (see above) — the two live alts
                      were swapped in the replica; the i === 5 overrides
                      put each back where live has it. (i === 2: "The team
                      go through some new website witreframes" — WITH
                      live's "witreframes" typo; i === 3: "3d printer S on
                      a desk beside some plants" — both verified against
                      live HTML in rounds 15/17. The alt map in
                      data/blog-post-meta.ts is not edited here; the
                      overrides live on the card itself.) */}
                  <img className="blog-card-photo" src={post.image} alt={i === 5 ? "Mike and Tom share a joke during a game of cards" : i === 2 ? "The team go through some new website witreframes" : i === 3 ? "3d printer S on a desk beside some plants" : blogImageAlt(post.slug, post.image)} loading="eager" />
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
          </div>
        </div>
      </section>

      {/* ---------- PHOTO STRIP + AI (ONE BAND) ---------- */}
      {/* R54 F1c: live folds the AI content INTO the 728px strip band
          (6 HR images absolute + AI eyebrow/H1/pills centred over them)
          — the replica stacked a separate 493.2px .ai-section below the
          strip. PhotoStrip already takes an overlay (round 53, /about/
          pattern): the AI block renders as the last child of
          .photo-strip-inner, centred over the photos, so DOM/AX order is
          photos → eyebrow → H1 → links, as on live. The overlay keeps
          the .ai-section class so the H1 keeps its passing 96px/400
          centred globals styling; only the band-positioning rules below
          are new (mirroring /about/'s .photo-strip-ai container rules —
          NOT its 16px eyebrow / lime pill styles, which are /about/-only;
          home's eyebrow and bordered pills already PASS). The strip's
          own 48px/80px section padding stays: inner 600 + 128 = 728,
          live's band height. */}
      <style>{`
        .photo-strip-ai { position: relative; z-index: 1; width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; }
        .photo-strip-ai.ai-section { padding: 0; }
        /* R54 fix-first (coordinator): same page-level overrides /about/
           already carries (page.tsx:766-767) — live's HR-204 sits at
           left -40px (globals says -10px) and HR-189 at left 33.3333%
           (globals says 33%, -6.4px). This <style> renders only on the
           home page, so other pages' strips are untouched. */
        .photo-strip-img-0 { top: 66.6667%; left: -40px; }
        .photo-strip-img-2 { left: 33.3333%; }
      `}</style>
      {/* R54 G3: live's strip band is full-bleed (1920 wide) — the
          replica's images sat inside the 1568 container. /about/ already
          passes fullBleed and matches live's strip x exactly; home does
          the same now. fullBleed drops only the .container wrapper:
          band height stays 728 and the AI overlay stays centred. */}
      <PhotoStrip
        fullBleed
        overlay={
          <div className="photo-strip-ai ai-section">
            <span className="ai-eyebrow">Don't believe the hype?</span>
            <h1>See what AI has<br /> to say about us</h1>
            <div className="ai-buttons">
              {AI_LINKS.map((l) => (
                <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.name}
                </a>
              ))}
            </div>
            {/* Live (r18/home.html): the AI section carries ONLY the four AI
                pills (OpenAI, Claude, Google, Grok) — there is NO social
                row here. The homepage's only five "MadeByShape" social
                links are the footer panel's left-edge column (SiteFooter).
                The <AiSocialLinks /> copy that used to render here doubled
                the page total to 10; it is removed in round 18. */}
          </div>
        }
      />


    </>
  );
}
