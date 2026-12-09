// "Behind the scenes" workation video on /about — exactly as the live site:
// a still image (4O2A8545.jpg) with a full-area "Play video" link that opens
// a Vimeo modal (822986690, Play/Pause + Mute inside the modal). The live
// page has NO inline iframe here — the video only plays inside the modal.
"use client";

import { useState } from "react";
import VimeoModal from "../components/VimeoModal";

const IMG =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/4O2A8545.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683035197&s=907366e875fa98e5998364e7717ae58f";

// Round 17 (2026-12-09, verified against the FRESH live /about/ HTML
// ~/workspace/r17/about.html, featureQuote id 428063): the workation
// area has TWO "Play video" links, not one — (1) the full-area link
// with the sr-only "Play video" label and lime circular play button
// bottom-left, and (2) a visible lime gooey "Play video" pill in the
// white rounded-tl corner block bottom-right (next to the dark
// "Follow Andy on" pill), wrapped in `hidden | lg:inline-flex` so it
// only shows at >=1024px. Both dispatch the same modal (Vimeo
// 822986690). The replica had only link (1); this adds link (2) as a
// GooeyButton-shaped <a> (gooey-btn classes, play-triangle chip) that
// opens the same modal. It is a "Play video" pill, NOT a "Watch now"
// button — live's only "Watch now" is the grey text inside the
// "Our team workation" H2 (see app/about/page.tsx).
const PLAY_PILL_CORNER_CSS =
  ".r17-workation-pill-corner{display:none;position:absolute;bottom:0;right:0;z-index:3;background:#fff;border-top-left-radius:24px;padding:16px 0 0 16px}@media(min-width:1024px){.r17-workation-pill-corner{display:block}}";

export default function WorkationVideo() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: "relative", maxWidth: 900, marginTop: 24, borderRadius: 24, overflow: "hidden" }}>
      <style dangerouslySetInnerHTML={{ __html: PLAY_PILL_CORNER_CSS }} />
      {/* Round 18 (2026-12-09, fresh live /about/ HTML): the live
          "Behind the scenes" modal div (id 428063, Vimeo iframe) sits
          BEFORE both "Play video" links in the DOM (live: modal ~620987,
          full-area Play link ~624978, pill Play link ~632436). The
          replica had the modal after the links; moved to first child
          here, before the image and the links. */}
      <VimeoModal
        videoId="822986690"
        title="Our team workation"
        variant="workation"
        onClose={() => setOpen(false)}
        visible={open}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={IMG}
        alt="4 O2 A8545"
        loading="lazy"
        style={{ width: "100%", display: "block", borderRadius: 24 }}
      />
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
      <div className="r17-workation-pill-corner">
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
      </div>
      {/* Round 16: NO "Watch now" button here. The live workation
          video area has only the "Play video" link — live's single
          "Watch now" is grey heading text inside the "Our team
          workation" H2 (see app/about/page.tsx), not a button on the
          still. The centred "Watch now" button used to sit here next
          to the "Play video" link; check 15 flagged it as extra. */}
    </div>
  );
}
