// The 6-photo "scattered images" strip from the live site: six studio photos
// (Shape April 2022 HR 204/202/189/45/34/231) scattered at different sizes
// and positions across a tall section, exactly as on the live homepage,
// blog index, about, team, sectors, privacy, work-filter and case pages.
import { PHOTO_STRIP_6 } from "../data/team";

export default function PhotoStrip() {
  return (
    <section className="photo-strip" aria-hidden="true">
      <div className="container">
        <div className="photo-strip-inner">
          {PHOTO_STRIP_6.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={src}
              alt=""
              loading="lazy"
              className={`photo-strip-img photo-strip-img-${i}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
