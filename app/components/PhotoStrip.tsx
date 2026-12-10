// The 6-photo "scattered images" strip from the live site: six studio photos
// (Shape April 2022 HR 204/202/189/45/34/231) scattered at different sizes
// and positions across a tall section, exactly as on the live homepage,
// blog index, about, team, sectors, privacy, work-filter and case pages.
import type { ReactNode } from "react";
import { PHOTO_STRIP_6 } from "../data/team";

// Alt text exactly as on the live site: the image filename without the
// extension ("Shape April 2022 HR 204", etc.), in the same order as
// PHOTO_STRIP_6.
const PHOTO_STRIP_ALTS = [
  "Shape April 2022 HR 204",
  "Shape April 2022 HR 202",
  "Shape April 2022 HR 189",
  "Shape April 2022 HR 45",
  "Shape April 2022 HR 34",
  "Shape April 2022 HR 231",
];

export default function PhotoStrip({
  fullBleed = false,
  overlay,
}: {
  // Round 53 (/about/ only): live's strip band is NOT inside a container
  // — it spans the full viewport, with the photos positioned against the
  // 1920px edge. fullBleed drops the .container wrapper so the band
  // (and the photos) sit exactly where live puts them. Other pages
  // keep the default container behaviour.
  fullBleed?: boolean;
  // Round 53 (/about/ only): content overlaid inside the band, rendered
  // as the LAST child of .photo-strip-inner (after the 6 photos) — live
  // folds the AI eyebrow/H1/links into the band exactly this way, so
  // DOM/AX order is photos → overlay content, as on live.
  overlay?: ReactNode;
}) {
  const inner = (
    <div className="photo-strip-inner">
      {PHOTO_STRIP_6.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={i}
          src={src}
          alt={PHOTO_STRIP_ALTS[i] ?? ""}
          loading="eager"
          className={`photo-strip-img photo-strip-img-${i}`}
        />
      ))}
      {overlay ?? null}
    </div>
  );
  return (
    <section className="photo-strip">
      {fullBleed ? inner : <div className="container">{inner}</div>}
    </section>
  );
}
