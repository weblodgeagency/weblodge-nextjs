import CtaBand from "../components/CtaBand";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";

export const metadata = {
  title: "Culture | MadeByShape",
  description:
    "A home away from home, a place where you can be who you want to be.",
};

export default function CulturePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Culture
          </span>
          <h1>A talented bunch of humans that love what we do</h1>
          <p>
            A home away from home, a place where you can be who you want to
            be.
          </p>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <p className="sharing-text">
            Staff are trusted and given freedom to be creative — a family of
            humans who are talented, trustworthy, and experienced. Honest
            advice to clients, honest internal feedback.
          </p>
          <div className="faq-list">
            <div className="faq-item">
              <h3>98% team retention</h3>
              <p>People stay at Shape.</p>
            </div>
            <div className="faq-item">
              <h3>56:44 male : female ratio</h3>
              <p>Striving for equal gender roles.</p>
            </div>
            <div className="faq-item">
              <h3>16 happy faces</h3>
              <p>A talented bunch of humans that love what they do.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Our Culture
          </span>
          <h2 className="section-title">
            We&apos;ve created an environment where everyone feels comfortable
            and open, but we can have a laugh along the way.
          </h2>
          <p className="section-sub">
            We produce good work for good people — so staff and the client
            will be happy throughout the full process.
          </p>
          <h2 className="section-title">Feel the atmosphere</h2>
          <p className="section-sub">
            We&apos;re not just the pixel pushers or tech wizards — a bunch
            of talented, creative people making great things together and
            having some fun. Office days, a mansion workation, the Yorkshire
            3 Peaks, team trips to Dublin, Barcelona and Ambleside — and
            pizza.
          </p>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> What&apos;s important to us
          </span>
          <h2 className="section-title">We&apos;re proud of the culture we&apos;ve created</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>Our Studio</h3>
              <p>Interior design that promotes creativity.</p>
            </div>
            <div className="faq-item">
              <h3>Our Ethos</h3>
              <p>Produce good work for good people.</p>
            </div>
            <div className="faq-item">
              <h3>Our Team Trips</h3>
              <p>Rewarding staff with trips away together.</p>
            </div>
            <div className="faq-item">
              <h3>Mental Health at Shape</h3>
              <p>Looking after the team, not just the work.</p>
            </div>
            <div className="faq-item">
              <h3>How we work</h3>
              <p>Clear, honest communication with clients — however they like to work.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <h2 className="section-title">Want to join these beautiful humans?</h2>
          <a className="btn btn-primary" href="/careers/">View open roles</a>
          <p style={{ marginTop: 32 }}>
            <a href="/web-design-blog/">A bit about our culture — from the blog</a>
          </p>
        </div>
      </section>

      <WorkTogetherMarquee />

      <CtaBand />
    </>
  );
}
