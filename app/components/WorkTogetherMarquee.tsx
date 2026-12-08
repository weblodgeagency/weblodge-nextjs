// The giant "Let's work together." ticker from the live site: a repeating
// draggable carousel of the giant text link with a lime arrow circle. On the
// live site it sits mid-page (before the photo strip / sneak strip), not in
// the footer, and links to /contact/ (homepage) or /project-planner/ (work
// filter pages). It is a text link, not a "MadeByShape" logo marquee.
export default function WorkTogetherMarquee({ href = "/contact/" }: { href?: string }) {
  // Live homepage ticker: 6 repeats of the giant "Let's work together."
  // text link (the live carousel duplicates 2 static items; the visible
  // count on the homepage is 6).
  const items = [0, 1, 2];
  return (
    <section className="work-together" aria-label="Let's work together">
      <div className="work-together-track">
        {[...items, ...items].map((n, i) => (
          <a key={i} href={href} className="work-together-item">
            <span className="work-together-text">Let&apos;s work together.</span>
            <span className="work-together-arrow" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
              </svg>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
