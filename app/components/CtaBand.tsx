// "Do you like what you see?" pre-footer CTA band, exactly as on the live
// site: heading + "Start a project" button + the Google Maps link wrapping
// the Google Review badge (light and dark picture variants, as on the live
// pages — both variants use the White badge, like the live site).
import GooeyButton from "./GooeyButton";

const MAPS_URL =
  "https://www.google.com/maps/place/MadeByShape/@53.5302612,-2.5068987,17z/data=!3m1!4b1!4m10!1m2!2m1!1sgoogle+madebyshape!3m6!1s0x487b07e652b96f39:0x5975dd3da8b8b001!8m2!3d53.530258!4d-2.50471!9m1!1b1";
const BADGE =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Google-Review-Badge-White.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730706461&s=e43683f309f37723bac836d7b338a1e3";

export default function CtaBand() {
  return (
    <section className="like">
      <div className="like-col">
        <h2>
          Do you like
          <br />
          what you see?
        </h2>
        <div className="like-actions">
        {/* Round 56 (footer fix): the .gooey-btn-group wrapper mirrors
            live's parent `div.relative.group` — on live the arrow zone is
            covered by an overlay so the anchor itself is NOT :hover there,
            yet the parent group stays hovered and keeps the chip moved.
            The group-hover rule (globals.css, footer-scoped) drives the
            chip from this wrapper, so the liquid effect is active across
            the whole button, pill and arrow alike. */}
        <div className="gooey-btn-group">
          <GooeyButton href="/project-planner/">Start a project</GooeyButton>
        </div>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-badge-link"
        >
          <span className="cta-badge-light">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BADGE}
              alt="Google Review Badge White"
              loading="lazy"
              width={400}
              height={137}
            />
          </span>
          <span className="cta-badge-dark">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BADGE}
              alt="Google Review Badge White"
              loading="lazy"
              width={400}
              height={137}
            />
          </span>
        </a>
        </div>
      </div>
    </section>
  );
}
