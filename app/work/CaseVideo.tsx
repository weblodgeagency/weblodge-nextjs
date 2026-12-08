// Case-study video block, exactly as on the live case pages: an inline
// background Vimeo iframe (autoplay=1&background=1) plus a "Play video"
// button that opens a modal with the same video (autoplay=0, with
// Play/Pause controls on hover, like the live modal player).
"use client";

import { useEffect, useState } from "react";

export default function CaseVideo({
  vimeo,
  title,
}: {
  vimeo: string;
  title: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="hero-panel-video" style={{ marginTop: 32 }}>
        <iframe
          src={`https://player.vimeo.com/video/${vimeo}?autoplay=1&loop=1&autopause=0&mute=1&controls=0&background=1`}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
          allow="autoplay; fullscreen"
          title={`${title} video`}
        />
      </div>
      <div style={{ marginTop: 16 }}>
        <button type="button" className="btn btn-secondary" onClick={() => setOpen(true)}>
          Play video
        </button>
      </div>

      {open && (
        <div
          className="showreel-modal"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} video`}
        >
          <button
            type="button"
            className="showreel-modal-close"
            style={{ position: "fixed", top: 16, right: 16, zIndex: 1002, background: "rgba(0,0,0,0.6)", borderRadius: 999, padding: "10px 18px", cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              setOpen(false);
            }}
          >
            Close ✕
          </button>
          <div className="showreel-modal-inner" onClick={(e) => e.stopPropagation()}>
            <iframe
              src={`https://player.vimeo.com/video/${vimeo}?autoplay=0&loop=1&autopause=0&mute=1&controls=0`}
              style={{ width: "100%", height: "100%", border: 0 }}
              allow="autoplay; fullscreen"
              title={`${title} video`}
            />
          </div>
        </div>
      )}
    </>
  );
}
