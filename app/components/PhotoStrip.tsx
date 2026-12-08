// The 6-photo "scattered images" strip from the live site: six studio photos
// (Shape April 2022 HR 204/202/189/45/34/231) scattered at different sizes
// and positions across a tall section, exactly as on the live homepage,
// blog index, about, team, sectors, privacy, work-filter and case pages.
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

export default function PhotoStrip() {
  return (
    <section className="photo-strip">
      <div className="container">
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
        </div>
      </div>
    </section>
  );
}
