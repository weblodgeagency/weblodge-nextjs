"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Live arched photo fan (verified from the live /about/ and 404 HTML,
// ~/workspace/r14/about.html and the live 404 fetched 2026-12-09):
// three breakpoint variants (mobile / tablet / desktop), each a huge
// circle (350vw mobile, 250vw tablet/desktop, centred with a negative
// left margin) inside an overflow-hidden window (70vw / 65vw / 35vw
// tall). Each photo sits absolute top-0 left-1/2, height 50% of the
// circle, transform-origin bottom-left (i.e. the circle's centre), and
// is fanned out with the live formula
//   rotate(index * rotationMultiply - 55deg) translateX(-50%)
// with rotationMultiply 18 (mobile) / 15 (tablet) / 12 (desktop).
// The whole circle slowly rotates (GSAP on live: -360deg over
// 150s / 200s / 300s, infinite) and every repeatDelay seconds the
// first photo is re-indexed to the end so the fan stays filled at the
// top; at >=1280px the inner container also scroll-scrubs -40deg.
// The window fades in 300ms after mount (live sets active=true then).
// Photos are square, object-cover, rounded-2xl (lg:rounded-3xl).

export type ArchPhoto = { src: string; alt: string };

type Variant = {
  visibility: string;
  duration: number; // seconds per full circle rotation
  repeatDelay: number; // seconds between re-index cycles
  rotationMultiply: number;
};

const VARIANTS: Variant[] = [
  { visibility: "md:hidden", duration: 150, repeatDelay: 8, rotationMultiply: 18 },
  { visibility: "hidden md:block xl:hidden", duration: 200, repeatDelay: 9.5, rotationMultiply: 15 },
  { visibility: "hidden xl:block", duration: 300, repeatDelay: 10, rotationMultiply: 12 },
];

type Item = ArchPhoto & { idx: number };

function ArchVariant({
  photos,
  variant,
  overlay,
}: {
  photos: ArchPhoto[];
  variant: Variant;
  overlay?: ReactNode;
}) {
  const [items, setItems] = useState<Item[]>(() =>
    photos.map((p, i) => ({ ...p, idx: i }))
  );
  const [active, setActive] = useState(false);
  const innerRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Fade in 300ms after mount, like the live Alpine `active` flag.
  useEffect(() => {
    const t = setTimeout(() => setActive(true), 300);
    return () => clearTimeout(t);
  }, []);

  // Re-index cycle: move the first photo to the end with the next
  // index, so the fan keeps refilling at the top while the circle
  // rotates underneath (live: TimelineMax repeat, repeatDelay).
  useEffect(() => {
    const t = setInterval(() => {
      setItems((prev) => {
        const [first, ...rest] = prev;
        return [...rest, { ...first, idx: prev[prev.length - 1].idx + 1 }];
      });
    }, variant.repeatDelay * 1000);
    return () => clearInterval(t);
  }, [variant.repeatDelay]);

  // Scroll scrub at >=1280px: inner container rotates to -40deg as
  // the hero scrolls from "top hits viewport centre" to "bottom hits
  // viewport bottom" (live: ScrollTrigger scrub, start 'top center',
  // end 'bottom bottom').
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1280px)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const wrap = wrapRef.current;
        const inner = innerRef.current;
        if (!wrap || !inner) return;
        const r = wrap.getBoundingClientRect();
        const vh = window.innerHeight;
        const num = vh / 2 - r.top;
        const den = num + (r.bottom - vh);
        const p = den <= 0 ? 0 : Math.min(1, Math.max(0, num / den));
        inner.style.transform = `rotate(${-40 * p}deg)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className={variant.visibility}>
      <div
        ref={wrapRef}
        className={`arch-hero-wrap${overlay ? " arch-hero-wrap-overlay" : ""}`}
      >
        <div className={`arch-window${active ? " arch-active" : ""}`}>
          <div className="arch-circle" style={{ animationDuration: `${variant.duration}s` }}>
            <div ref={innerRef} className="arch-inner">
              {items.map((photo) => (
                <div
                  key={photo.src}
                  className="arch-photo"
                  data-index={photo.idx}
                  style={{
                    transform: `rotate(${
                      photo.idx * variant.rotationMultiply - 55
                    }deg) translateX(-50%)`,
                  }}
                >
                  <div className="arch-photo-square">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {overlay ? <div className="arch-overlay">{overlay}</div> : null}
      </div>
    </div>
  );
}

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
  return (
    <>
      {VARIANTS.map((v) => (
        <ArchVariant key={v.visibility} photos={photos} variant={v} overlay={overlay} />
      ))}
    </>
  );
}
