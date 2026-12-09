import WorkTogetherMarquee from "../components/WorkTogetherMarquee";

export const metadata = {
  title: "SEO Agency Manchester | Digital Marketing Agency | MadeByShape",
  description:
    "A team of SEO experts and over 15 years experience in search engine optimisation, MadeByShape is Manchester’s trusted SEO agency.",
};

const TAGS = ["Link Building", "Digital PR", "On-Site Content", "Blogging", "Page Performance", "+ More"];

const SERVICES = [
  { title: "Link building", text: "Increasing the number and quality of inbound links to your website to improve rankings." },
  { title: "Digital PR", text: "Networking with journalists, bloggers and influencers to earn high-quality backlinks and social mentions." },
  { title: "On-site content", text: "Relevant, targeted content written for the search terms you want to be found for." },
  { title: "Blogging", text: "Relevant on-topic and on-trend posts that keep your site fresh and target a wider set of keywords." },
  { title: "Page performance", text: "Code, image compression and server setup — the technical foundations of fast, rankable pages." },
  { title: "Meta data", text: "Titles, descriptions and keywords built from proper keyword research." },
  { title: "Keyword research", text: "Search volume and difficulty measured against what you actually offer." },
  { title: "Thought leadership", text: "Expertise that is respected, earns links and builds recognition for your brand." },
];

const FAQS = [
  { q: "What is SEO?", a: "Search Engine Optimisation is the process of improving your website so it ranks higher in Google for the searches your customers make — bringing more visitors, and more sales." },
  { q: "Why is SEO important?", a: "If your customers can’t find you on Google, they’ll find your competitors. SEO puts your business in front of people who are already looking for what you offer." },
  { q: "How much does SEO cost?", a: "We don't have set SEO prices — every campaign is different. Once we’ve reviewed your site and goals, we can give you an indication of the cost and timescale." },
  { q: "Can you help me rank high in Google?", a: "Yes — with a bespoke strategy based on research, technical SEO improvements, content and link building, delivered by our in-house SEO, development and content teams working together." },
  { q: "How long does it take to see results from SEO?", a: "Immediate changes can be made to technical SEO, but we advise a consistent SEO strategy over a long period of time. The more money you spend, the better the results will be." },
  { q: "We have a limited budget, will you still work with us?", a: "Yes, if our visions align. Tell us what your budget is and we’ll advise you on the best way to spend it." },
];

export default function SeoPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> SEO
          </span>
          <h1>SEO</h1>
          <p>
            How important is it for your business to rank in Google? And to
            get more visitors? More sales?
          </p>
          <div className="work-filters">
            {TAGS.map((t) => (
              <span key={t} className="work-filter">{t}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <h2 className="section-title">We’re the real sh*t</h2>
          <p className="sharing-text">
            A SEO agency who understand SEO from all angles. Our team of SEO
            experts cover technical SEO, link building, content creation and
            digital PR. Your SEO campaign will have a bespoke strategy based
            on research, and we can make technical SEO improvements in
            conjunction with our SEO team — a collaboration between the
            Development team, SEO, Content and the client’s goals.
          </p>
          <p className="sharing-text">
            An SEO agency you can trust. An SEO agency with results.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> What we can help you with
          </span>
          <h2 className="section-title">
            A team of SEO experts that can help you improve google rankings
          </h2>
          <div className="faq-list">
            {SERVICES.map((s) => (
              <div key={s.title} className="faq-item">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonial">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Testimonial
          </span>
          {/* Round 37 (item 7): NO quote marks — fresh live SEO-page HTML
              (r37/worker-c-search-engine-optimisation-manchester.html)
              renders "Our website just blows…" bare (the “ glyph on live
              is a decorative SVG, not text); &ldquo;/&rdquo; was replica-only. */}
          <p className="testimonial-quote">
            Our website just blows our competitors out the
            water.
          </p>
          <p className="testimonial-author">
            Lisa Cluer — Inside Out Contracts
          </p>
          <p style={{ marginTop: 24 }}>
            <strong>Hear it from our team</strong> — Meet the people who will
            be working on your project.{" "}
            <a href="/meet-the-team/">Meet the team</a>
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">Got a new website that doesn’t rank?</h2>
          <p className="section-sub">
            There are various packages we can offer to new businesses. It all
            depends on how important you think rankings are.
          </p>
          <h2 className="section-title">An existing site that you need to improve rankings?</h2>
          <p className="section-sub">
            We can give you a site and SEO Audit and advise on an SEO
            strategy.
          </p>
          <a className="btn btn-primary" href="/contact/">Get an SEO audit</a>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> FAQ
          </span>
          <h2 className="section-title">SEO questions, answered.</h2>
          <div className="faq-list">
            {FAQS.map((f) => (
              <div key={f.q} className="faq-item">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            <strong>Our Work</strong> — Our favourite SEO Projects.{" "}
            <a href="/work/">View our work</a>
          </p>
        </div>
      </section>

      <WorkTogetherMarquee />

    </>
  );
}
