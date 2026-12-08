import CtaBand from "../components/CtaBand";

export const metadata = {
  title: "About Digital Agency Manchester",
  description:
    "Expert web designers and web developers trained in the digital industry who offer a bespoke, professional and trustworthy service.",
};

const REVIEWS = [
  { quote: "Shape created something better than I ever could have imagined", name: "Hannah Wessel", role: "Co-Founder, Stoneletters" },
  { quote: "MadeByShape was amazing to work with. They did the branding for my new athleisure shop in Toronto, Canada… they completely nailed it.", name: "Gillian Medina", role: "Releve Clothing" },
  { quote: "The quality of work has been brilliant and communication has always been smooth. I honestly can't fault them!", name: "Fiona King", role: "Three Little Words" },
  { quote: "Our website smashes our competitors websites out the park. We've had lots of comments about how good it is, how easy it is to navigate through and how beautiful it is.", name: "Suzie Steel", role: "Operations Manager, The Plough" },
  { quote: "Andy and his team are exceptional… I have worked with them for over four years on numerous projects, and the standard of work is outstanding.", name: "Trevor Dias", role: "TIME" },
  { quote: "It's really easy to communicate with Andy and his team… I believe MadeByShape are the best web design agency in Manchester.", name: "Arnold Ziza", role: "Godmade Clo" },
  { quote: "We were looking to revamp our website and tidy up our overall branding, MadeByShape have delivered exactly what we wanted and more!", name: "Aaron Greaves", role: "Millennium Care" },
  { quote: "To say we're happy with what MadeByShape has created is an understatement, they really really hit the mark.", name: "Demie Loizou", role: "This Is Digital" },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> About us
          </span>
          <h1>Good design makes life better.</h1>
          <p>
            Expert web designers and web developers trained in the digital
            industry who offer a bespoke, professional and trustworthy service.
          </p>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <p className="sharing-text">
            An award-winning branding &amp; web design agency in Manchester,
            specialising in Web Design, Web Development, eCommerce and Organic
            SEO. 10+ years&apos; experience, working with clients from
            ambitious start-ups to global organisations such as Blackberry,
            the NHS and L&apos;Occitane. Our preferred CMS is Craft CMS.
          </p>
          <p className="sharing-text">
            An independent web design and branding agency in Manchester set up
            in 2010 who care, build relationships, have industry experience,
            and win awards.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Our Team
          </span>
          <h2 className="section-title">Multiple personalities, No egos.</h2>
          <a className="btn btn-dark" href="/meet-the-team/">Meet the team</a>
          <div style={{ marginTop: 48 }}>
            <div className="faq-list">
              <div className="faq-item">
                <h3>Referrals</h3>
                <p>Over 55% of our projects are referrals.</p>
              </div>
              <div className="faq-item">
                <h3>Male : Female ratio</h3>
                <p>Striving for equal gender roles.</p>
              </div>
              <div className="faq-item">
                <h3>Burritos consumed</h3>
                <p>Our favourite spot is Panchos.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <h2 className="section-title">Shameful Plug</h2>
          <p className="sharing-text">
            We work with start-up businesses through to global organisations.
          </p>
          <a className="btn btn-primary" href="/contact/">Get in touch today</a>
        </div>
      </section>

      <section className="testimonial">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Reviews
          </span>
          <h2 className="section-title">People love us, and we love them</h2>
          <div className="faq-list">
            {REVIEWS.map((r) => (
              <div key={r.name} className="faq-item">
                <p>&ldquo;{r.quote}&rdquo;</p>
                <p>
                  <strong>{r.name}</strong> — {r.role}
                </p>
              </div>
            ))}
          </div>
          <a className="btn btn-dark" href="/testimonials/" style={{ marginTop: 24 }}>
            View more testimonials
          </a>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> Our Culture
          </span>
          <h2 className="section-title">
            We&apos;ve created an environment where everyone feels comfortable
            and open, but we can have a laugh along the way.
          </h2>
          <p className="section-sub">
            &ldquo;My vision has always been to look after the clients we
            work with, but to also look after the staff just as
            much.&rdquo; — Andy Golpys, Co-Founder
          </p>
          <h2 className="section-title">Awards</h2>
          <p className="section-sub">
            We don&apos;t pay for awards — We win awards and get recognised
            for our work.
          </p>
          <p>
            <a href="/culture/">More about our culture</a> ·{" "}
            <a href="/web-design-blog/">Latest from our studio</a>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
