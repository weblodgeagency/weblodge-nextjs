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

export default function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-review-card]");
    const step = card ? card.offsetWidth + 24 : 444;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: REVIEW_NAV_CSS + REVIEW_AVATAR_CSS }} />
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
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
      <div
        ref={trackRef}
        style={{ display: "flex", overflowX: "auto", gap: 24, scrollSnapType: "x mandatory", paddingBottom: 8 }}
      >
        {reviews.map((r, i) => (
          <div key={i} data-review-card className="faq-item" style={{ flex: "0 0 min(420px, 85vw)", scrollSnapAlign: "start" }}>
            <div style={{ display: "flex", gap: 4, color: "#010202", marginBottom: 20 }}>
              {[0, 1, 2, 3, 4].map((s) => (
                <svg key={s} width={16} height={16} viewBox="0 0 576 512" fill="currentColor" aria-hidden="true">
                  <path d={REVIEW_STAR} />
                </svg>
              ))}
            </div>
            <p>&ldquo;{r.quote}&rdquo;</p>
            {/* Live: lime initial-letter avatar + name/company in plain
                divs (no heading) — see the note above. No aria-hidden:
                the letter is visible text, like on live. */}
            {r.name && (
              <div style={{ display: "flex", alignItems: "flex-end", gap: 8, marginTop: 16 }}>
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
        ))}
      </div>
    </div>
  );
}
