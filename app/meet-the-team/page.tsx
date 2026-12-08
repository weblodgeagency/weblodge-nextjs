import CtaBand from "../components/CtaBand";

export const metadata = {
  title: "Meet The Team",
  description:
    "Experts at Branding, Websites and SEO — meet the MadeByShape team in our Manchester office.",
};

// Roster as named on the MadeByShape careers page (names + roles captured
// there; the team grid itself is JS-rendered and was not capturable).
const TEAM = [
  { name: "Andy Golpys", role: "Co-Founder" },
  { name: "Jason Mayo", role: "Co-Founder" },
  { name: "Chris Golpys", role: "Accounts & Finance" },
  { name: "Jo", role: "Web Developer" },
  { name: "Nick", role: "Web Developer" },
  { name: "Joe", role: "Web Developer" },
  { name: "Tom", role: "Web Developer" },
  { name: "Mike", role: "Designer" },
  { name: "Ella", role: "Brand Designer" },
];

export default function TeamPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Meet the Team
          </span>
          <h1>Meet the team</h1>
          <p>Experts at Branding, Websites and SEO</p>
          <p>
            Our team spans Branding, Web Design, Web Development and Organic
            and Technical SEO — all from our Manchester office.
          </p>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <div className="team-grid">
            {TEAM.map((m) => (
              <div key={m.name} className="team-card">
                <div className="team-photo" />
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            Want to work with this lot?{" "}
            <a href="/careers/">View open roles</a> ·{" "}
            <a href="/culture/">Our culture</a>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
