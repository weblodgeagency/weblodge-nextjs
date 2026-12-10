// "Behind the scenes" workation section on /about — exactly as the live site:
// a still image (4O2A8545.jpg) with a full-area "Play video" link that opens
// a Vimeo modal (822986690, Play/Pause + Mute inside the modal). The live
// page has NO inline iframe here — the video only plays inside the modal.
"use client";

import { useState } from "react";
import VimeoModal from "../components/VimeoModal";
import GooeyButton from "../components/GooeyButton";

const IMG =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/4O2A8545.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683035197&s=907366e875fa98e5998364e7717ae58f";

// Round 17 (2026-12-09, verified against the FRESH live /about/ HTML
// ~/workspace/r17/about.html, featureQuote id 428063): the workation
// area has TWO "Play video" links, not one — (1) the full-area link
// with the sr-only "Play video" label and lime circular play button
// bottom-left, and (2) a visible lime gooey "Play video" pill in the
// white rounded-tl corner block bottom-right (next to the dark
// "Follow Andy on" pill). Both dispatch the same modal (Vimeo
// 822986690). It is a "Play video" pill, NOT a "Watch now"
// button — live's only "Watch now" is the grey text inside the
// "Our team workation" H2 below.
// Round 36 (2026-12-09, fresh live /about/ HTML
// ~/workspace/r35/live-html/about.html, offset ~630500): the corner
// block holds BOTH pills — its inner div is "inline-flex flex-col
// items-start | lg:flex-row lg:space-x-6", so below lg the pills
// stack, at lg they sit side by side with a 24px gap, "Play video"
// first and "Follow Andy on" at the RIGHT end. Live's
// target="1" (Craft quirk) is NOT copied — the replica keeps target="_blank".
// Round 36 coordinator fold fix: the media itself was maxWidth 900,
// so the corner block (absolute bottom-0 right-0) sat at x~865 while
// live's "Follow Andy on" sits at x~1530. Live's media is full-width
// of the container and h-screen-fix-60 (60vh, lg:min-h-120 = 480px),
// with the still filling it (w-full h-full, overflow-hidden). The
// wrapper is now .r36-workation-media (width 100%, height 60vh,
// min-height 480px at lg+) and the img is 100% x 100% object-cover,
// so the corner block lands at the same right edge as live.
const PLAY_PILL_CORNER_CSS =
  ".r17-workation-pill-corner{display:block;position:absolute;bottom:0;right:0;z-index:3;background:#fff;border-top-left-radius:24px;padding:16px 0 0 16px}.r36-workation-pill-row{display:inline-flex;flex-direction:column;align-items:flex-start}@media(min-width:1024px){.r36-workation-pill-row{flex-direction:row}.r36-workation-pill-row>*+*{margin-left:24px}}.r36-workation-media{position:relative;width:100%;height:60vh;margin-top:24px;border-radius:24px;overflow:hidden}@media(min-width:1024px){.r36-workation-media{min-height:480px}}";

// Round 52 (Worker B, item W): the label + H2 are OVERLAID on the photo,
// exactly as on live — the DOM order stays media → label → H2 (round 51),
// but the wrapper is no longer a flex column with `order`: the label and
// H2 are position:absolute over the media, which is now the ONLY in-flow
// child, so the wrapper's height IS the media's height and the corner pill
// block (absolute bottom:0 right:0 of the wrapper) still lands on the
// media's bottom edge. Live geometry (fresh live /about/, 2026-12-10,
// check 51 baseline probe): media x176 y5218 w1568 h600; label text
// x246 y5266 w127.3 h24 (media +70/+48); H2 x216 y5292 w557.6 h144
// (media +40/+74). Live's overlay is a div with m-10 (40px) at lg
// holding a WHITE label chip (bg-white, rounded-xl, px-4, pt-2) and a
// WHITE H2 (bg-white, py-3, 60px/leading-none, weight 400) — the white
// backgrounds are what make dark text readable on the photo, so both
// are reproduced here. The label text is live's Oldschool Grotesk
// 16px/300, line-height 24px, letter-spacing -0.4px (fresh live
// computed styles, 2026-12-10); the replica has no Oldschool Grotesk,
// so the label uses its Inter body font (the narrower loaded grotesk)
// with live's genuine -0.4px tracking and 24px line-height — measured
// 132.8px wide vs live's 127.3px, the residual is the font difference,
// not a fudged value. Offsets mirror live's margin steps: 12px base,
// 24px at md (768px), 40px at lg (1024px). H2 font sizes mirror live's
// text-2xl / lg:text-4xl / 2xl:text-5xl / 4xl:text-6xl steps
// (24/36/48/60px, 60px at 1800px — live reads 60px at 1880 and 1920).
// The label text lives in its own inner span so a probe measuring the
// "Behind the scenes" text node reads the TEXT rect (x246), not the
// chip. pointer-events:none on both, as on live (its overlay div is
// pointer-events-none, so clicks on the overlay reach the full-area
// "Play video" link beneath). The media's old 24px top margin was the
// stacked-layout H2→media gap; live's media has margin-top 0, so it is
// zeroed here — the media now sits 96px below the section top (the
// section's own padding), and the whole block is ~192px shorter, which
// shifts everything below it up by the same amount (correct: live's
// media is at y5218; the residual absolute offset is the known
// /about/ page-height gap ABOVE this section, not this file's scope).
// The wrapper's old 3px margin-top (inline-strut compensation for the
// stacked label) is gone with the stack.
const WORKATION_WRAP_CSS =
  ".r51-workation-wrap{display:block;position:relative}.r51-workation-wrap>.r36-workation-media{margin-top:0}.r51-workation-wrap>.section-label{position:absolute;top:12px;left:12px;z-index:3;pointer-events:none;background:#fff;padding:4px 16px 0;border-radius:12px 12px 0 0;margin-bottom:0;font-family:var(--font-sans);font-size:16px;font-weight:400;line-height:24px;letter-spacing:-0.4px}.r51-workation-wrap>h2.section-title{position:absolute;top:42px;left:12px;z-index:3;pointer-events:none;margin:0;background:#fff;padding:8px 0;font-size:24px;line-height:1;font-weight:400;border-radius:0 16px 16px 16px}.r51-workation-wrap>h2.section-title .r52-h2-line1{display:block;padding-left:12px}.r51-workation-wrap>h2.section-title .r52-h2-line2{display:block;padding:0 12px;color:#d1d5db}@media(min-width:768px){.r51-workation-wrap>.section-label{top:24px;left:24px;padding-top:8px}.r51-workation-wrap>h2.section-title{top:58px;left:24px}}@media(min-width:1024px){.r51-workation-wrap>.section-label{top:40px;left:40px}.r51-workation-wrap>h2.section-title{top:74px;left:40px;font-size:36px;padding:12px 0}.r51-workation-wrap>h2.section-title .r52-h2-line1{padding-left:20px}.r51-workation-wrap>h2.section-title .r52-h2-line2{padding:0 20px}}@media(min-width:1536px){.r51-workation-wrap>h2.section-title{font-size:48px}}@media(min-width:1800px){.r51-workation-wrap>h2.section-title{font-size:60px}}";

export default function WorkationSection() {
  const [open, setOpen] = useState(false);
  return (
    <div className="r51-workation-wrap">
      <style dangerouslySetInnerHTML={{ __html: PLAY_PILL_CORNER_CSS + WORKATION_WRAP_CSS }} />
      {/* Round 51 (Worker B, item 4): DOM order is modal → thumbnail
          link → img → label → H2 → corner pills, exactly as on live
          (fresh live /about/ HTML 2026-12-10: iframe ~620980,
          "Play video" link ~624971, img srcset ~625708, label
          ~628941, H2 ~629915, pill ~632429, "Follow Andy on"
          ~634526). Round 52 changed only the VISUAL placement: the
          wrapper is no longer a flex column with `order` (label →
          H2 → media → pills); the label and H2 are now absolutely
          positioned OVER the media, as on live — the DOM/AX order
          is untouched. The r50 fix is untouched: the modal
          stays the first child (iframe → Play/Pause → Mute → label
          → H2). The corner pill block is position:absolute bottom:0
          right:0 of this relative wrapper, whose bottom/right edges
          are the media's (the media is now the only in-flow child),
          so it lands exactly where it did. */}
      {/* Round 50 (check 49 item 6 carried note): the workation modal
          (Vimeo iframe 822986690 + Play/Pause + Mute links) is the FIRST
          child of this section's content, BEFORE the "Behind the scenes"
          label and the H2 — exactly as on live, where the modal div
          (id 428063, fresh live /about/ HTML 2026-12-10, offset
          ~619804) sits before the label (~628941) and the H2
          (~629915). The replica used to render the modal inside the
          media div, after the H2, so the AX/DOM order read
          label → H2 → iframe → Play → Mute. The modal is
          position:fixed with z-index 103 (globals.css .showreel-modal),
          so moving it earlier in the DOM changes nothing visually:
          the label, H2 and still keep their exact order and geometry.
          The controls' own order is unchanged: iframe → Play/Pause →
          Mute, as on live. */}
      <VimeoModal
        videoId="822986690"
        title="Our team workation"
        variant="workation"
        onClose={() => setOpen(false)}
        visible={open}
      />
      <div className="r36-workation-media">
        {/* Round 51: the full-area "Play video" link comes BEFORE the
            img in DOM order, as on live (fresh live /about/ HTML
            2026-12-10: link ~624971, img srcset ~625708) — the link
            is position:absolute inset-0 z-2, so the paint order is
            unchanged. */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setOpen(true);
          }}
          style={{ position: "absolute", inset: 0, zIndex: 2 }}
        >
          <span className="sr-only">Play video</span>
        </a>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={IMG}
          alt="4 O2 A8545"
          loading="lazy"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", borderRadius: 24 }}
        />
        {/* Round 16: NO "Watch now" button here. The live workation
            video area has only the "Play video" link — live's single
            "Watch now" is grey heading text inside the "Our team
            workation" H2 above, not a button on the still. The centred
            "Watch now" button used to sit here next to the "Play video"
            link; check 15 flagged it as extra. */}
      </div>
      {/* Round 52: label + H2 sit AFTER the media in DOM order (as on
          live) and are OVERLAID on the photo via absolute positioning
          (see WORKATION_WRAP_CSS) — the round-51 DOM/AX order is
          unchanged, only the visual placement changed from stacked
          above the media to overlaid on it. The label text is in its
          own inner span so its measured rect is the text (x246 on
          live), not the white chip. */}
      <span className="section-label">
        <span className="dot" /> <span>Behind the scenes</span>
      </span>
      {/* Live /about: the workation H2 carries a second, grey "Watch
          now" line ("Our team workation<br>Watch now", the "Watch
          now" in text-gray-300 inside the H2 — it is heading
          text, NOT a button). The replica used to render "Watch
          now" as a centred button on the video still, next to the
          "Play video" link; the live video area has only the
          "Play video" link, so the button is removed (see below)
          and "Watch now" lives in the H2 here, exactly as on live
          (one "Watch now" on the page). Verified from
          ~/workspace/r16/about.html, 2026-12-09. */}
      <h2 className="section-title">
        <span className="r52-h2-line1">Our team workation</span>
        <span className="r52-h2-line2">Watch now</span>
      </h2>
      <div className="r17-workation-pill-corner">
        <div className="r36-workation-pill-row">
          <a
            href="#"
            className="gooey-btn"
            onClick={(e) => {
              e.preventDefault();
              setOpen(true);
            }}
          >
            <span className="gooey-pill">Play video</span>
            <span className="gooey-chip">
              <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                <path d="M384 256L0 32v448l384-224z" />
              </svg>
            </span>
          </a>
          {/* Round 36: the dark "Follow Andy on" LinkedIn pill lives
              in this corner block, AFTER the lime "Play video" pill
              (right end of the row) — exactly as on live. Text, href
              and the inline LinkedIn icon are unchanged; live's
              target="1" is not copied (kept target="_blank"). The
              LinkedIn path below is live's own. */}
          <GooeyButton dark href="https://www.linkedin.com/in/andygolpys/" target="_blank" rel="noopener noreferrer">
            Follow Andy on
            <svg width="16" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true" style={{ marginLeft: 8, verticalAlign: "-2px" }}>
              <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
            </svg>
          </GooeyButton>
        </div>
      </div>
    </div>
  );
}
