// Round 46 (Worker A): interactive sections of the rebuilt /shopify/ page,
// from the fresh live /shopify/ HTML (saved 2026-12-08 Drive page part,
// cross-checked against the 2026-12-09 search-index crawl).
//  - Stoneletters feature block: full-width image, quote + author chip
//    overlaid top-left, full-area link + "Play video" pill opening the
//    Vimeo 743096229 modal, "View all testimonials" button.
//  - Video testimonial carousel ("Hear it from our friends"): four
//    9/16 mp4 players (VideoPlayer default mode: 2x "Toggle play/pause"
//    + 1x "Toggle sound" per card, exactly as on live), profile photo in
//    a white notch at the video's bottom-left, name/company below, quote
//    H2 below that; Previous/Next controls AFTER the cards (live order).
//  - Written testimonial carousel ("Why our clients love Shopify"):
//    quote, initial-letter avatar, name/company; controls BEFORE the
//    cards (live order).
//  - Favourite projects carousel: 7 WorkCards; "View our work" first,
//    controls AFTER the cards (live order).
"use client";

import { useEffect, useRef, useState } from "react";
import GooeyButton, { LongArrowIcon } from "../components/GooeyButton";
import WorkCard from "../components/WorkCard";
import VideoPlayer from "../components/VideoPlayer";
import VimeoModal from "../components/VimeoModal";
import {
  WORK_PROJECTS,
  ARCHIVE_PROJECTS,
  STONELETTERS_IMAGE,
  HANNAH_PHOTO,
} from "../data/site";

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";
const VIDEO_CDN = "https://servd-made-byshape.b-cdn.net/production/uploads/videos";

const VIDEO_TESTIMONIALS = [
  {
    name: "Ashley Sinclair",
    company: "MAAS Maketing",
    quote: "Shape went above and beyond to make sure we got something we were happy with",
    video: `${VIDEO_CDN}/maas-testimonial-1.mp4`,
    profile: `${CDN}/images/1695030054370.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1709030791&s=64427ae565924ee83aeaac1746fdeb38`,
    profileAlt: "1695030054370",
  },
  {
    name: "Oyinkro Kagbala",
    company: "K-OS Visuals",
    quote: "We now have a brand that truthfully represents what we do",
    video: `${VIDEO_CDN}/MadeByShape%20-%20O.mp4`,
    profile: `${CDN}/images/1708419052706.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1709561063&s=e3945396f6c19b918f17c36ae6e8a6ec`,
    profileAlt: "1708419052706",
  },
  {
    name: "Jordan Statchini",
    company: "co&co",
    quote: "I couldn't recommend MadebyShape enough",
    video: `${VIDEO_CDN}/jordan-coandco-ugc.MP4`,
    profile: `${CDN}/images/jordan.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1709561256&s=eabf6a024b49724566655ca1cc9f3360`,
    profileAlt: "Jordan",
  },
  {
    name: "Ged Tivey",
    company: "Original Rebel",
    quote: "Finally, an Agency that does exactly what they say they do",
    video: `${VIDEO_CDN}/ged-testimonial.mp4`,
    profile: `${CDN}/images/1675502707220.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706268280&s=c3fecde1d3880d018924d009cc18959f`,
    profileAlt: "1675502707220",
  },
];

const WRITTEN_TESTIMONIALS = [
  {
    quote:
      "Our website just blows our competitors out the water. It\u2019s so much easier to navigate than before and is just a cut above the rest. If I went back in time I would definitely choose Shape again, I just wouldn\u2019t bother with anyone else. The team at Shape are very friendly, very responsive and they are great value for money.",
    initial: "E",
    name: "Emily Schweitzer",
    company: "Inside Out Contracts",
  },
  {
    quote:
      "Our website smashes our competitors websites out the park. We've had lots of comments about how good it is, how easy it is to navigate through and how beautiful it is. Benefits of working with Shape are that they really engross themselves in your brand & put that across in your website.",
    initial: "S",
    name: "Suzie Steel",
    company: "The Plough",
  },
  {
    quote:
      "If I went back in time I would definitely work with Shape again. Our website would stand up as being totally unique against all our competitors. Shape are so hip & so different and their approach is so fresh. Andy really goes above and beyond with everything you ask him to do.",
    initial: "R",
    name: "Rachel Bates",
    company: "Rachel Bates",
  },
  {
    quote:
      "I don\u2019t think I understood just how good a website could be until I saw the drafts from Shape. Shape have worked with massive companies like Blackberry, but they also make time for smaller local businesses as well and I think that is really good in a company. The team is young & it\u2019s current, with unbelievable designs and they\u2019re nice guys as well.",
    initial: "N",
    name: "Nicola Wellard",
    company: "Silver Sixpence",
  },
];

const PROJECT_SLUGS = [
  "nth-degree",
  "a-game",
  "pale-fox",
  "odolls-collection",
  "idyll-home",
  "releve-clothing",
  "riley-studio",
];

function CarouselControls({
  onPrev,
  onNext,
}: {
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
      <a
        href="#"
        className="carousel-nav-btn"
        onClick={(e) => {
          e.preventDefault();
          onPrev();
        }}
        aria-label="Previous Slide"
      >
        <span className="sr-only">Previous Slide</span>
        <LongArrowIcon flip />
      </a>
      <a
        href="#"
        className="carousel-nav-btn"
        onClick={(e) => {
          e.preventDefault();
          onNext();
        }}
        aria-label="Next Slide"
      >
        <span className="sr-only">Next Slide</span>
        <LongArrowIcon />
      </a>
    </div>
  );
}

export function StonelettersBlock() {
  const [open, setOpen] = useState(false);
  return (
    <>
      {/* Round 47 (item 1d/5, fresh live /shopify/ HTML 2026-12-10):
          live's Stoneletters modal div (Vimeo 743096229, with its
          Play/Pause + Mute links) sits BEFORE the testimonial image
          block in the DOM (modal ~312151, full-area "Play video" link
          ~316246), so the AX order is iframe -> Play/Pause -> Mute ->
          Play video. The replica rendered the modal after the section,
          so its AX order was Play video first. Moved here, before the
          section — same component, only DOM order changed. */}
      <VimeoModal
        videoId="743096229"
        variant="testimonial"
        onClose={() => setOpen(false)}
        visible={open}
      />
      <section className="testimonial">
        <div className="container">
          <div style={{ position: "relative" }}>
            <div
              className="testimonial-img"
              style={{
                position: "relative",
                borderRadius: 24,
                overflow: "hidden",
                background: "var(--panel)",
              }}
            >
              {/* Round 47 (item 1d/5): live's full-area "Play video" link
                  comes BEFORE the image in the DOM (fresh live
                  /shopify/ HTML: link ~316246, image after it) — the
                  replica had the image first. Swapped: link first, then
                  the image. Paint/click order is unchanged (the link is
                  absolute with z-index 20, the image has no z-index). */}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(true);
                }}
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 20,
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "flex-start",
                  padding: 24,
                }}
              >
                <span className="sr-only">Play video</span>
                <span
                  style={{
                    flexShrink: 0,
                    width: 56,
                    height: 56,
                    borderRadius: 999,
                    background: "var(--lime)",
                    color: "#010202",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="14"
                    height="16"
                    viewBox="0 0 384 512"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M384 256L0 32v448l384-224z" />
                  </svg>
                </span>
              </a>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={STONELETTERS_IMAGE}
                alt="Stoneletters testimonial large image"
                loading="lazy"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 40,
                  left: 40,
                  zIndex: 20,
                  pointerEvents: "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  maxWidth: "min(640px, 88%)",
                }}
              >
                <svg
                  width="20"
                  height="13"
                  viewBox="0 0 17 11"
                  fill="currentColor"
                  aria-hidden="true"
                  style={{
                    color: "#010202",
                    background: "#ffffff",
                    padding: "6px 8px 0",
                    width: 34,
                    height: 22,
                    boxSizing: "content-box",
                  }}
                >
                  <path d="M0 6.646C0 3.107 2.531 1.002 4.11.032c.2-.123.416.133.262.312A8.202 8.202 0 002.92 2.777 4.023 4.023 0 110 6.647zm8.955 0c0-3.539 2.531-5.644 4.11-6.613.2-.123.416.132.263.31a8.202 8.202 0 00-1.454 2.434 4.023 4.023 0 11-2.92 3.87z" />
                </svg>
                <div
                  style={{
                    background: "#ffffff",
                    color: "#010202",
                    display: "inline-block",
                    padding: "8px 20px",
                    fontSize: "clamp(20px, 2.6vw, 36px)",
                    lineHeight: 1.1,
                    letterSpacing: "-0.02em",
                    fontWeight: 700,
                  }}
                >
                  Shape created
                  <br />
                  something better than I ever
                  <br />
                  could have imagined
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    background: "#ffffff",
                    color: "#010202",
                    borderRadius: "0 0 12px 12px",
                    padding: 16,
                    marginTop: -1,
                    pointerEvents: "none",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={HANNAH_PHOTO}
                    alt="Hannah Wessel Profile image"
                    loading="lazy"
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 8,
                      objectFit: "cover",
                    }}
                  />
                  <span
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      lineHeight: 1.25,
                    }}
                  >
                    <span style={{ fontSize: 16 }}>Hannah Wessel</span>
                    <span
                      style={{ fontWeight: 300, fontSize: 14, color: "#9ca3af" }}
                    >
                      Stoneletters
                    </span>
                  </span>
                </div>
              </div>
            </div>
            <div
              style={{
                marginTop: 28,
                display: "flex",
                gap: 16,
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              <a
                href="#"
                className="gooey-btn hide-below-lg"
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(true);
                }}
              >
                <span className="gooey-pill">Play video</span>
                <span className="gooey-chip">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 384 512"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
                  </svg>
                </span>
              </a>
              <GooeyButton href="/testimonials/">
                View all testimonials
              </GooeyButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function VideoTestimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };
  return (
    <section>
      <div className="container">
        <span className="section-label">
          <span className="dot" /> Hear it from our friends
        </span>
        <h2 className="r46-h2">What our happy clients say about us</h2>
        <div
          ref={trackRef}
          className="r46-track"
          style={{ marginTop: 32 }}
        >
          {VIDEO_TESTIMONIALS.map((t) => (
            <div key={t.name} className="r46-vt-card">
              <div className="r46-vt-media">
                <VideoPlayer src={t.video} />
                <div className="r46-vt-notch">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.profile} alt={t.profileAlt} loading="lazy" />
                </div>
              </div>
              <div className="r46-vt-author">
                <strong>{t.name}</strong>
                <span>{t.company}</span>
              </div>
              <h2 className="r46-quote">{t.quote}</h2>
            </div>
          ))}
        </div>
        {/* Round 47 (item 1c): live hides THIS pair at xl (fresh live
            /shopify/ HTML: wrapper `xl:hidden`) — the written, project
            and blog pairs stay visible. The r47-hide-xl rule (scoped
            <style> in app/shopify/page.tsx) hides this wrapper at
            >=1280px only, so the desktop AX tree carries 3 control
            pairs like live; the controls stay in the DOM and visible
            below 1280px, exactly as on live. */}
        <div style={{ marginTop: 24 }} className="r47-hide-xl">
          <CarouselControls onPrev={() => scroll(-1)} onNext={() => scroll(1)} />
        </div>
      </div>
    </section>
  );
}

export function WrittenTestimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };
  // Round 48 (FAIL 2): live's written-testimonial carousel is a Swiper
  // whose CONTAINER (.js-carousel-453935) carries a capture-phase
  // `click` listener (Swiper's preventClicks handler) + a `pointerdown`
  // listener — proven by CDP DOMDebugger.getEventListeners on the
  // rendered-live probe (fresh live /shopify/ HTML 2026-12-10,
  // ~/workspace/r48/b-build/event-listeners.json): the container is the
  // ONLY element in the carousel with any listener (wrapper, slides,
  // quote and card divs: none). That listener is what makes it the
  // generic CLICKABLE container (check 47 e257) holding all 4
  // testimonials; the replica's track had no listeners. Attach the same
  // two listeners to the track element itself — a React onClick would
  // delegate to the root and register nothing on the element. Both are
  // no-ops on a plain click (Swiper's preventClicks handler only
  // suppresses clicks that follow a drag), so clicking a testimonial
  // still advances nothing, exactly as on live. No link/heading/image
  // node is added or removed.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const noop = () => {};
    el.addEventListener("click", noop, true);
    el.addEventListener("pointerdown", noop);
    return () => {
      el.removeEventListener("click", noop, true);
      el.removeEventListener("pointerdown", noop);
    };
  }, []);
  return (
    <section>
      <div className="container">
        <span className="section-label">
          <span className="dot" /> Testimonials
        </span>
        <h2 className="r46-h2">Why our clients love Shopify</h2>
        <div style={{ marginTop: 24 }}>
          <GooeyButton href="/contact/">Let&apos;s chat</GooeyButton>
        </div>
        <div style={{ marginTop: 32 }}>
          <CarouselControls onPrev={() => scroll(-1)} onNext={() => scroll(1)} />
        </div>
        <div ref={trackRef} className="r46-track">
          {WRITTEN_TESTIMONIALS.map((t) => (
            <div key={t.name} className="r46-wt-card">
              <p>{t.quote}</p>
              <div className="r46-wt-author">
                <span className="r46-wt-initial" aria-hidden="true">
                  {t.initial}
                </span>
                <span className="r46-wt-names">
                  <strong>{t.name}</strong>
                  <span>{t.company}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };
  // Six of the seven live projects are in WORK_PROJECTS; riley-studio
  // lives in ARCHIVE_PROJECTS (site.ts lines 102-123).
  const ALL_PROJECTS = [...WORK_PROJECTS, ...ARCHIVE_PROJECTS];
  const projects = PROJECT_SLUGS.map(
    (slug) => ALL_PROJECTS.find((p) => p.slug === slug)!
  );
  return (
    <section>
      <div className="container">
        <span className="section-label">
          <span className="dot" /> Our Work
        </span>
        <h2 className="r46-h2">Our favourite Shopify Projects</h2>
        <div style={{ marginTop: 24 }}>
          <GooeyButton href="/work/">View our work</GooeyButton>
        </div>
        <div ref={trackRef} className="r46-track" style={{ marginTop: 32 }}>
          {projects.map((p) => (
            <div key={p.slug} className="r46-project-card">
              <WorkCard project={p} />
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24 }}>
          <CarouselControls onPrev={() => scroll(-1)} onNext={() => scroll(1)} />
        </div>
      </div>
    </section>
  );
}
