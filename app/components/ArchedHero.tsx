"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

// Live arched photo fan (round 16 rebuild).
//
// Verified from the fresh live HTML (~/workspace/r16/about.html and
// 404.html, fetched 2026-12-09): the live site fans ALL 9 (/about) / 8
// (404) photos around a huge circle — window h-70vw / h-65vw / h-35vw,
// circle w-350vw (mobile) / w-250vw (tablet + desktop), photos w-40vw /
// w-25vw / w-20vw — with the Alpine formula
//   rotate(index * rotationMultiply - 55deg) translateX(-50%),
// origin bottom-left (the circle's centre), and three configs:
//   mobile  (<768px):   duration 150s, repeatDelay 8s,   multiply 18
//   tablet  (768-1279): duration 200s, repeatDelay 9.5s, multiply 15
//   desktop (>=1280):   duration 300s, repeatDelay 10s,  multiply 12
// duration = the full -360deg spin of the whole circle (GSAP, linear,
// infinite) — the slow pan: 1.2deg/s at desktop, so the photos visibly
// drift over time. repeatDelay = the re-index step: every N seconds the
// first photo moves to the end of the container with data-index =
// last + 1, so it wraps from the far left (out of view) to the far
// right edge and the fan pans through the whole set forever.
// rotationMultiply = the angle between adjacent photos; rotationOffset
// 55 centres the fan on the apex (desktop indices 4-5 straddle 0deg).
//
// With the live 250vw circle at desktop, adjacent photo centres sit
// 12deg apart on a ~115vw radius — ~24vw of arc for a 20vw photo —
// so there is a real WHITE GAP between neighbouring photos, and only
// the ~5-6 photos nearest the apex sit inside the 35vw window; the
// outer ones are clipped at the viewport edges. (Round 15 shrank the
// circle to 180vw and rendered only 5 photos, which made the arc
// between centres ~19vw — less than the 20vw photo width — so the
// photos overlapped into a single continuous band with no gaps and no
// visible tilt, and nothing moved.)
//
// The replica follows the live mechanism: a CSS animation spins the
// circle -360deg over the live duration, and an interval re-indexes
// the first photo to the end every repeatDelay seconds. The per-
// breakpoint multiply/duration live in globals.css as --arch-multiply
// / --arch-duration media-query vars, so the server render matches
// the client first paint at every breakpoint (no hydration mismatch).
// Photos are eager (the live <img>s carry no loading="lazy") and
// there is no fade-in delay: live fades the window in 300ms after
// mount, which read as blank white space on load — the replica shows
// the photos immediately. The -40deg scroll scrub at >=1280px is not
// replicated (check 15 never asked for it; the pan is the
// requirement).

export type ArchPhoto = { src: string; alt: string };

// Live repeatDelay per breakpoint (seconds between re-index steps).
const REPEAT_DELAYS = [
  { min: 1280, delay: 10 },
  { min: 768, delay: 9.5 },
  { min: 0, delay: 8 },
] as const;

function repeatDelayForWidth(width: number): number {
  return REPEAT_DELAYS.find((c) => width >= c.min)?.delay ?? 8;
}

type FanPhoto = { photo: ArchPhoto; index: number };

export default function ArchedHero({
  photos,
  overlay,
}: {
  photos: ArchPhoto[];
  // Optional content overlaid at the bottom of the arch (live 404:
  // the "Hmm, it looks like you're lost." text + team button).
  // Omit for /about/, where the button sits below the arch in flow.
  overlay?: ReactNode;
}) {
  const [items, setItems] = useState<FanPhoto[]>(() =>
    photos.map((photo, index) => ({ photo, index }))
  );

  // Live re-index cycle: every repeatDelay seconds, move the first
  // photo to the end with index = last index + 1. Its rotation jumps
  // from the far left (out of view) to the far right edge — the wrap-
  // around is invisible because both spots sit outside the window.
  useEffect(() => {
    if (typeof window === "undefined") return;
    let timer: number | undefined;
    const arm = () => {
      window.clearInterval(timer);
      timer = window.setInterval(
        () => {
          setItems((prev) => {
            if (prev.length < 2) return prev;
            const [first, ...rest] = prev;
            const last = prev[prev.length - 1];
            return [...rest, { photo: first.photo, index: last.index + 1 }];
          });
        },
        repeatDelayForWidth(window.innerWidth) * 1000
      );
    };
    arm();
    const onResize = () => arm();
    window.addEventListener("resize", onResize);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className={`arch-hero-wrap${overlay ? " arch-hero-wrap-overlay" : ""}`}>
      <div className="arch-window">
        <div className="arch-circle">
          <div className="arch-inner">
            {items.map(({ photo, index }) => (
              <div
                key={photo.src}
                className="arch-photo"
                data-index={index}
                style={{ "--arch-index": index } as CSSProperties}
              >
                <div className="arch-photo-square">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="eager"
                    fetchPriority={index === 4 ? "high" : "auto"}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {overlay ? <div className="arch-overlay">{overlay}</div> : null}
    </div>
  );
}
