import CtaBand from "../components/CtaBand";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";

export const metadata = {
  title: "Our Processes | MadeByShape",
  description:
    "How we work as an agency — a process that shouldn't be stressful and complicated.",
};

export default function ProcessesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Processes
          </span>
          <h1>How we work as an agency</h1>
          <p>
            You want to find the right digital partner to take you to the
            next level.
          </p>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <p className="sharing-text">
            Our process shouldn&apos;t be stressful and complicated. We guide
            you from Zoom calls to emails, using project management tools like
            monday.com — so you always know where your project stands.
          </p>
          <p className="sharing-text">
            An independent web design and branding agency in Manchester set up
            in 2010 who care, build relationships, have industry experience,
            and win awards.
          </p>
          <a className="btn btn-primary" href="/project-planner/">
            Start your project
          </a>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">Shameful Plug</h2>
          <p className="section-sub">
            We work with start-up businesses through to global organisations.
          </p>
          <a className="btn btn-dark" href="/work/">Join them</a>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <h2 className="section-title">Meet Andy Golpys, Co-Founder</h2>
          <p className="sharing-text">
            &ldquo;My vision has always been to look after the clients we
            work with, but to also look after the staff just as
            much.&rdquo;
          </p>
          <a className="btn btn-dark" href="/meet-the-team/">Meet the team</a>
        </div>
      </section>

      <section className="testimonial">
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> Our Reviews
          </span>
          <p className="testimonial-quote">
            &ldquo;Shape created something better than I ever could have
            imagined&rdquo;
          </p>
          <p className="testimonial-author">
            Hannah Wessel — Co-Founder, Stoneletters
          </p>
          <a className="btn btn-dark" href="/testimonials/" style={{ marginTop: 24 }}>
            View more testimonials
          </a>
        </div>
      </section>

      <WorkTogetherMarquee />

      <CtaBand />
    </>
  );
}
