// "Behind the scenes" workation video on /about — exactly as the live site:
// a still image (4O2A8545.jpg) with a full-area "Play video" link that opens
// a Vimeo modal (822986690, Play/Pause + Mute inside the modal). The live
// page has NO inline iframe here — the video only plays inside the modal.
"use client";

import { useState } from "react";
import VimeoModal from "../components/VimeoModal";

const IMG =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Workation-Whalley/4O2A8545.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683035197&s=907366e875fa98e5998364e7717ae58f";

export default function WorkationVideo() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: "relative", maxWidth: 900, marginTop: 24, borderRadius: 24, overflow: "hidden" }}>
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
        aria-label="Play video"
        style={{ position: "absolute", inset: 0, zIndex: 2 }}
      >
        <span className="sr-only">Play video</span>
      </a>
      {/* Round 16: NO "Watch now" button here. The live workation
          video area has only the "Play video" link — live's single
          "Watch now" is grey heading text inside the "Our team
          workation" H2 (see app/about/page.tsx), not a button on the
          still. The centred "Watch now" button used to sit here next
          to the "Play video" link; check 15 flagged it as extra. */}
      <VimeoModal
        videoId="822986690"
        title="Our team workation"
        onClose={() => setOpen(false)}
        visible={open}
      />
    </div>
  );
}
