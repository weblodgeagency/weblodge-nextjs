import type { ReactNode } from "react";

// Live STATIC arched photo fan (round 15 rebuild).
//
// Verified from the fresh live HTML (~/workspace/r15/about.html and
// 404.html, fetched 2026-12-09 ~03:45): the live site fans 9 (/about:
// HR 201, 200, 163, 198, 208, Tom on laptop, HR 101, 175, 215) / 8
// (404: HR 175, 172, 169, 162, 159, Shape 2018 LR 169, LR 100,
// shape-office) photos around a huge circle (350vw mobile / 250vw
// tablet+desktop, photos 40vw / 25vw / 20vw, window 70vw / 65vw /
// 35vw) with the Alpine formula
//   rotate(index * rotationMultiply - 55deg) translateX(-50%),
// origin bottom-left (the circle's centre), rotationMultiply 18 / 15
// / 12, and slowly rotates the whole circle (GSAP -360deg over
// 150s / 200s / 300s, infinite) while re-indexing the first photo to
// the end every 8 / 9.5 / 10s, plus a -40deg scroll scrub at >=1280px.
// At any instant only ~5 photos sit inside the window — the outer ones
// are cut off at the viewport edges — and the fan visibly scrolls with
// a blank white delay on load (the window fades in 300ms after mount).
//
// The replica renders the static fan the browser actually sees:
// exactly the 5 live photos nearest the apex (live indices 2-6 —
// /about: HR 163, HR 198, HR 208, Tom on laptop, HR 101; 404: HR 169,
// HR 162, HR 159, Shape 2018 LR 169, LR 100), centred on rotation 0
// with the live desktop 12deg step (-24 / -12 / 0 / +12 / +24), centre
// photo highest, ends lowest, ALL fully visible, eager loading, no
// rotation, no re-indexing, no scroll scrub, no fade-in, no
// triplication (a single render — the old component rendered three
// breakpoint variants of the full set). The circle is sized per
// breakpoint (150vw mobile / 160vw tablet / 180vw desktop — see
// globals.css) so the outer photos fit inside the 100vw window;
// with the live 250vw circle they would be cut off at the sides.
// Photos are square, object-cover, rounded-2xl (lg:rounded-3xl), as
// on live. The pages pass exactly these 5 photos (slice(2, 7)).

export type ArchPhoto = { src: string; alt: string };

// Live desktop rotation step (12deg), centred on the apex photo.
const ROTATIONS = [-24, -12, 0, 12, 24];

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
    <div className={`arch-hero-wrap${overlay ? " arch-hero-wrap-overlay" : ""}`}>
      <div className="arch-window">
        <div className="arch-circle">
          <div className="arch-inner">
            {photos.map((photo, i) => (
              <div
                key={photo.src}
                className="arch-photo"
                data-index={i}
                style={{
                  transform: `rotate(${
                    ROTATIONS[i] ?? (i - 2) * 12
                  }deg) translateX(-50%)`,
                }}
              >
                <div className="arch-photo-square">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="eager"
                    fetchPriority={i === 2 ? "high" : "auto"}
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
