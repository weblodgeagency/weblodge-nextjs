// Round 17 (2026-12-09, verified against the FRESH live /about/ HTML
// ~/workspace/r17/about.html): the live review controls are LINKS, not
// buttons — <a href="#"> round 40px buttons (bg-gray-100,
// xl:hover:bg-primary-600) with an sr-only "Previous Slide" / "Next
// Slide" label and a left/right arrow SVG (the same arrow paths the
// live carousel uses: left M25.4 278.6..., right M422.6 278.6...).
// The replica used <button> controls with aria-labels "Previous
// review" / "Next review" and visible Previous/Next text — check 16
// flagged the element type and the names. The behaviour is unchanged
// (step one card at a time).
"use client";

import { useRef } from "react";
import GooeyButton from "../components/GooeyButton";

type Review = { quote: string; name?: string; company?: string };

// Live review-carousel arrow paths (~/workspace/r17/about.html,
// js-carousel-prev/next-345540): left arrow and right arrow, viewBox
// 0 0 448 512.
const PREV_ARROW =
  "M25.4 278.6L2.7 256l22.6-22.6 144-144L192 66.7l45.2 45.3-22.6 22.6-89.4 89.4H448v64H125.3l89.4 89.4 22.5 22.6-45.2 45.3-22.6-22.6-144-144z";
const NEXT_ARROW =
  "M422.6 278.6l22.7-22.6-22.6-22.6-144-144L256 66.7 210.8 112l22.6 22.6 89.4 89.4H0v64h322.7l-89.4 89.4-22.5 22.6 45.2 45.3 22.6-22.6 144-144z";

// Live control look: 40px round button, bg-gray-100, lime on hover at xl.
const REVIEW_NAV_CSS =
  ".r17-review-nav{width:40px;height:40px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:#f3f4f6;color:#010202;text-decoration:none}@media(min-width:1280px){.r17-review-nav:hover{background:var(--lime)}}";

// Round 18 (2026-12-09, fresh live /about/ HTML, reviews carousel
// js-carousel-345540): a live review card ends in a lime rounded
// square holding the reviewer's INITIAL LETTER (36px, rounded-md;
// 48px, rounded-lg at lg) next to the name + company in plain divs —
// the name is NOT a heading. The replica rendered the name as an <h3>
// with no avatar; fixed here to the live structure.
// Round 19: the avatar div carried aria-hidden="true", which hides the
// letter from the accessibility tree — the browser therefore reported
// NO initial-letter avatars ("D", "G", "O", …) even though the lime
// squares rendered visibly. Live has no aria-hidden on the avatar, so
// it is removed. The live card ALSO opens with a row of five dark star
// SVGs above the quote (viewBox 0 0 576 512, path M288.1 0l86.5…), which
// the replica was missing; added here verbatim.
const REVIEW_AVATAR_CSS =
  ".r18-review-avatar{width:36px;height:36px;border-radius:8px;overflow:hidden;position:relative;background:var(--lime);display:flex;align-items:center;justify-content:center;flex-shrink:0}.r18-review-avatar>span{font-size:20px;line-height:1;margin-top:1px}@media(min-width:1024px){.r18-review-avatar{width:48px;height:48px;border-radius:12px}}";

// Live review-card star (~/workspace/r19/about.html): five of these sit
// in a flex row above the quote.
const REVIEW_STAR =
  "M288.1 0l86.5 164 182.7 31.6L428 328.5 454.4 512l-166.3-81.8L121.7 512l26.4-183.5L18.9 195.6 201.5 164 288.1 0z";

// Round 20 (2026-12-09, fresh live /about/ HTML ~/workspace/r20/
// c-about.html + live render at 1440px): the live reviews section is a
// side-by-side row — intro column (Google badge + H2 + "Read more
// Reviews" + nav arrows) lg:w-4/16 (4xl:w-3/16) next to the carousel
// lg:w-12/16 (4xl:w-13/16) — inside a LEFT-padding-only wrapper
// (pl-2 | sm:pl-6 | xl:pl-12 | 2xl:pl-20 | 3xl:pl-40 | 4xl:pl-60, no
// right padding, so the carousel bleeds to the viewport edge). The
// replica stacked everything full-width with 420px cards and a 24px
// gap. Live cards (measured 1440px): slide 454px wide, card 422px,
// bg #f5f5f5 (their gray-50), rounded-2xl (24px / lg:rounded-3xl),
// padding 24px (40px at lg), slidesPerView 1.2 / 1.4 @640 / 1.7
// @768+1024 / 2.3 @1280 / 3.2 @2100, spaceBetween 0, slidesOffsetBefore
// 30 @1024+, slide gutters px-2 | lg:px-3 | xl:px-4. The whole row
// (intro + carousel) lives here so the nav arrows share the track ref
// and sit at the bottom of the intro column, as on live.
const GOOGLE_BADGE =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Google-Review-Badge-Alt-Black.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730706291&s=ae6f561a5930b62e50456bae8387eb0b";
// Round 52 (G1): live serves a SECOND badge img next to the Alt Black one —
// the dark-theme variant "Google Review Badge Alt White" inside a
// `w-56 hidden | dark:block` wrapper (fresh live /about/ HTML 2026-12-10).
// In light mode it is display:none (0x0) and contributes nothing to the AX
// tree — but it is a real 4th Google-badge img in live's DOM (replica had 3).
const GOOGLE_BADGE_ALT_WHITE =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Google-Review-Badge-Alt-White.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730706292&s=43c12f508a6e32f13f825ad0387cdb92";
const REVIEWS_MAP_URL =
  "https://www.google.com/maps/place/MadeByShape/@53.5302612,-2.5068987,17z/data=!3m1!4b1!4m10!1m2!2m1!1sgoogle+madebyshape!3m6!1s0x487b07e652b96f39:0x5975dd3da8b8b001!8m2!3d53.530258!4d-2.50471!9m1!1b1";

const REVIEW_LAYOUT_CSS = `
.r20-reviews-wrap{padding-left:8px}
@media(min-width:640px){.r20-reviews-wrap{padding-left:24px}}
@media(min-width:1280px){.r20-reviews-wrap{padding-left:48px}}
@media(min-width:1450px){.r20-reviews-wrap{padding-left:80px}}
@media(min-width:1800px){.r20-reviews-wrap{padding-left:160px}}
@media(min-width:2100px){.r20-reviews-wrap{padding-left:240px}}
.r20-reviews-row{display:flex;flex-wrap:wrap;width:100%}
.r20-reviews-intro{padding:0 8px;width:100%;margin-bottom:40px;display:flex;flex-direction:row;justify-content:space-between;align-items:flex-end}
@media(min-width:1024px){.r20-reviews-intro{width:25%;margin-bottom:0;padding:0 12px;flex-direction:column;justify-content:space-between;align-items:flex-start}}
@media(min-width:1280px){.r20-reviews-intro{padding:0 16px}}
@media(min-width:2100px){.r20-reviews-intro{width:18.75%}}
.r20-reviews-intro-top{display:flex;flex-direction:column;align-items:flex-start;gap:12px}
@media(min-width:1024px){.r20-reviews-intro-top{gap:20px}}
/* Round 52 (G1): live renders the Google badge as light + dark variants —
   Alt Black visible in light mode, Alt White in dark mode. Same pattern as
   the CTA band (.cta-badge-dark in globals.css): the dark variant is
   display:none in light mode, so it is 0x0 with no visual impact, exactly
   as on live (where it is also excluded from the AX tree). */
.r20-reviews-badge-dark{display:none}
[data-theme="dark"] .r20-reviews-badge-light{display:none}
[data-theme="dark"] .r20-reviews-badge-dark{display:block}
.r20-reviews-intro-top h2{margin:0}
.r20-reviews-nav{display:flex;gap:8px;flex-shrink:0}
.r20-reviews-carousel{position:relative;width:100%}
@media(min-width:1024px){.r20-reviews-carousel{width:75%}}
@media(min-width:2100px){.r20-reviews-carousel{width:81.25%}}
.r20-reviews-fade{position:absolute;top:0;left:0;width:80px;height:100%;z-index:20;background:linear-gradient(to right,#fff,rgba(255,255,255,0));pointer-events:none;display:none}
@media(min-width:1024px){.r20-reviews-fade{display:block}}
.r20-reviews-track{display:flex;overflow-x:auto;scrollbar-width:none;cursor:pointer}
.r20-reviews-track::-webkit-scrollbar{display:none}
.r20-review-slide{flex:0 0 83.333%;padding:0 8px;display:flex;height:auto}
@media(min-width:640px){.r20-review-slide{flex-basis:71.429%}}
@media(min-width:768px){.r20-review-slide{flex-basis:58.824%}}
@media(min-width:1024px){.r20-review-slide{flex-basis:58.824%;padding:0 12px}.r20-review-slide:first-child{margin-left:30px}}
@media(min-width:1280px){.r20-review-slide{flex-basis:43.478%;padding:0 16px}}
@media(min-width:2100px){.r20-review-slide{flex-basis:31.25%}}
.r20-review-card{background:#f5f5f5;border-radius:16px;width:100%;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;padding:24px}
@media(min-width:1024px){.r20-review-card{border-radius:24px;padding:40px}}
.r20-review-card p{margin:0}
.r20-review-top{width:100%;margin-bottom:20px}
@media(min-width:1024px){.r20-review-top{margin-bottom:40px}}
.r20-review-stars{display:flex;gap:4px;color:#010202;margin-bottom:20px}
@media(min-width:1024px){.r20-review-stars{margin-bottom:40px}}
/* Live quote is a plain div, NOT a heading: "leading-7 text-base
   font-light" (16px, 28px line-height, weight 300) — verified in the
   fresh live /about HTML (reviews swiper, 10 quotes, 200–325 chars).
   An earlier round-20 edit wrongly set it to the section-H2 scale
   (36px), which blew the cards out to ~1064px; reverted 2026-12-09. */
.r20-review-quote{font-size:16px;line-height:28px;font-weight:300}
`;

export default function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const slide = el.querySelector<HTMLElement>("[data-review-slide]");
    const step = slide ? slide.offsetWidth : 444;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="r20-reviews-wrap">
      <style
        dangerouslySetInnerHTML={{
          __html: REVIEW_NAV_CSS + REVIEW_AVATAR_CSS + REVIEW_LAYOUT_CSS,
        }}
      />
      <div className="r20-reviews-row">
        <div className="r20-reviews-intro">
          <div className="r20-reviews-intro-top">
            <div className="r20-reviews-badge-light">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={GOOGLE_BADGE}
                alt="Google Review Badge Alt Black"
                loading="lazy"
                width={400}
                height={35}
                style={{ width: 224, maxWidth: "100%" }}
              />
            </div>
            <div className="r20-reviews-badge-dark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={GOOGLE_BADGE_ALT_WHITE}
                alt="Google Review Badge Alt White"
                loading="lazy"
                width={400}
                height={35}
                style={{ width: 224, maxWidth: "100%" }}
              />
            </div>
            <h2 className="section-title">People love us, and we love them</h2>
            {/* Live: "Read more Reviews" is a lime gooey pill with the SVG
                arrow chip — no arrow character in the link text. */}
            <GooeyButton href={REVIEWS_MAP_URL}>Read more Reviews</GooeyButton>
          </div>
          <div className="r20-reviews-nav">
            <a
              href="#"
              className="r17-review-nav"
              onClick={(e) => {
                e.preventDefault();
                scrollBy(-1);
              }}
            >
              <span className="sr-only">Previous Slide</span>
              <svg width="12" height="12" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                <path d={PREV_ARROW} />
              </svg>
            </a>
            <a
              href="#"
              className="r17-review-nav"
              onClick={(e) => {
                e.preventDefault();
                scrollBy(1);
              }}
            >
              <span className="sr-only">Next Slide</span>
              <svg width="12" height="12" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                <path d={NEXT_ARROW} />
              </svg>
            </a>
          </div>
        </div>
        <div className="r20-reviews-carousel">
          <div className="r20-reviews-fade" aria-hidden="true" />
          {/* Round 31 (item 4): tabindex="-1" forces this track into
              the AX tree as one shared generic (same mechanism as the
              stats wrapper / culture quotes track), so the R31 click
              listener (inline script at the end of app/about/page.tsx)
              can report it [clickable] like live's Swiper container.
              Round 32: that listener is now INTENTIONALLY EMPTY —
              check 31 proved live's plain click advances nothing,
              while the replica advanced one slide per click; the
              listener stays attached only to carry the flag.
              No visual change. */}
          <div ref={trackRef} className="r20-reviews-track" tabIndex={-1}>
            {reviews.map((r, i) => (
              <div key={i} data-review-slide className="r20-review-slide">
                <div data-review-card className="r20-review-card">
                  <div className="r20-review-top">
                    <div className="r20-review-stars">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <svg key={s} width={16} height={16} viewBox="0 0 576 512" fill="currentColor" aria-hidden="true">
                          <path d={REVIEW_STAR} />
                        </svg>
                      ))}
                    </div>
                    {/* Round 37 (item 7): NO quote marks — fresh live /about/
                        HTML (r37/worker-c-about.html) renders the review
                        text bare (" I’ve been working with Andy…", no
                        opening “ or closing ”); the &ldquo;/&rdquo; pair
                        here was replica-only. */}
                    <p className="r20-review-quote">{r.quote}</p>
                  </div>
                  {/* Live: lime initial-letter avatar + name/company in plain
                      divs (no heading) — see the note above. No aria-hidden:
                      the letter is visible text, like on live. */}
                  {r.name && (
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
                      <div className="r18-review-avatar">
                        <span>{r.name.charAt(0)}</span>
                      </div>
                      <div style={{ lineHeight: 1.25, letterSpacing: "-0.025em" }}>
                        <div>{r.name}</div>
                        {r.company && (
                          <div style={{ fontWeight: 300, fontSize: 12, color: "#9ca3af" }}>{r.company}</div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
