import CtaBand from "../components/CtaBand";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";

export const metadata = {
  title: "Web Design Agency Jobs | Careers | MadeByShape",
  description:
    "Life at Shape — a home away from home, a place where you can be who you want to be.",
};

const PERKS = [
  "28 days holiday + bank holidays",
  "Christmas closure on top",
  "Free iPhone after 12 months (personal use)",
  "Laptop, subscriptions, desk and chair provided",
  "Free Spotify subscription",
  "Flexible hours / work from home",
];

const TEAM = [
  { name: "Jo", role: "Web Developer" },
  { name: "Nick", role: "Web Developer" },
  { name: "Joe", role: "Web developer" },
  { name: "Chris", role: "Accounts & Finance" },
  { name: "Andy", role: "Co-Founder" },
  { name: "Jason", role: "Co-Founder" },
  { name: "Tom", role: "Web Developer" },
  { name: "Mike", role: "Designer" },
  { name: "Ella", role: "Brand Designer" },
];

export default function CareersPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Careers
          </span>
          <h1>Life at Shape</h1>
          <p>
            A home away from home, a place where you can be who you want to
            be.
          </p>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Our Team
          </span>
          <h2 className="section-title">Don&apos;t take our word for it, hear it from them</h2>
          <div className="team-grid">
            {TEAM.map((m) => (
              <div key={m.name} className="team-card">
                <div className="team-photo" />
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Open Positions
          </span>
          <h2 className="section-title">Find your next job</h2>
          <p className="section-sub">
            Nothing open for you right now? Stay on the Boss&apos; radar —
            send us your CV and a note about what you do best, and we&apos;ll
            keep you in mind.{" "}
            <a href="mailto:hello@madebyshape.co.uk">
              hello@madebyshape.co.uk
            </a>
          </p>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Perks
          </span>
          <h2 className="section-title">A snippet of our perks</h2>
          <div className="faq-list">
            {PERKS.map((p) => (
              <div key={p} className="faq-item">
                <p>{p}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            <a href="/culture/">A bit about our culture</a>
          </p>
        </div>
      </section>

      <WorkTogetherMarquee />

      <CtaBand />
    </>
  );
}
