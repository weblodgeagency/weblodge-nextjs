import CtaBand from "../components/CtaBand";

export const metadata = {
  title: "Web Design Agency",
  description:
    "We offer honest advice, industry experience, and a great portfolio of work. UI/UX, wireframes, research and development — we understand all areas of web design.",
};

const CAPABILITIES = [
  { title: "Web Design", text: "Bespoke web design perfect for your brand and target audience." },
  { title: "eCommerce", text: "Sell products online 24/7 through a well-designed, easy-to-use eCommerce website." },
  { title: "UX Design", text: "Provide meaningful and relevant experiences to users through user experience (UX) design." },
  { title: "Responsive Design", text: "Designed for all the latest devices, including iPhone and iPad." },
  { title: "Wireframes", text: "A visualization tool for presenting a website's proposed structure, functions, and content." },
  { title: "Strategy", text: "Not only looking at the now, but also to the future to see potential growth." },
];

const TESTIMONIALS = [
  { quote: "Shape created something better than I ever could have imagined", name: "Hannah Wessel", role: "Co-Founder, Stoneletters" },
  { quote: "Our website just blows our competitors out the water.", name: "Lisa Cluer", role: "Inside Out Contracts" },
  { quote: "Our website smashes our competitors websites out the park. We've had lots of comments about how good it is, how easy it is to navigate through and how beautiful it is.", name: "Suzie Steel", role: "Operations Manager, The Plough" },
];

const FAQS = [
  { q: "How long does it take to build a website?", a: "It depends on the spec, but as a guide: Shopify projects take around 4 weeks, Craft CMS projects take a minimum of 5 weeks, and Craft Commerce projects take a minimum of 8 weeks." },
  { q: "What size companies do you produce web designs for?", a: "We work with a range of clients, from start-up brands through to large global organisations such as Blackberry, the NHS and L'Occitane." },
  { q: "Do you redesign existing websites?", a: "Yes. We review your current site and either redesign it or start from scratch — whichever gives you the better result." },
  { q: "Do you work internationally?", a: "Yes — we work with clients all over the world, communicating via Slack, Zoom and Skype." },
  { q: "Do you offer ongoing help once launched?", a: "Yes. We offer Shape Support as an optional ongoing service, and all our sites are built on Craft CMS so you can edit them yourself." },
  { q: "Will my website work on smartphones and tablets?", a: "Yes — every website we build is fully responsive and designed for all the latest devices." },
  { q: "How much does a website cost?", a: "Unfortunately, we don't have set project prices. Every brief we work on has different requirements which alters the spec of the job. Once we've received the brief, we can give you an indication of the cost and timescale." },
  { q: "We have a limited budget, will you still work with us?", a: "Yes, if our visions align. Tell us what your budget is and we'll advise you on the best way to spend it." },
];

export default function WebDesignPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Web Design
          </span>
          <h1>A Web Design Studio in Manchester.</h1>
          <p>
            We offer honest advice, industry experience, and a great portfolio
            of work. UI/UX, wireframes, research and development — we
            understand all areas of web design. We can take a start-up business
            with nothing to a fully functioning brand online and offline,
            revamp an existing website or take a successful brand to the next
            level.
          </p>
          <a className="btn btn-primary" href="/contact/">Tell me more</a>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <p className="sharing-text">
            Are you a startup brand, well established company, in the UK or
            worldwide? It doesn&apos;t matter. We work with a range of
            clients.
          </p>
          <p>
            <strong>Here since 2010</strong> · <strong>Craft CMS Verified Partner</strong> ·{" "}
            <a href="/contact/">Schedule a call with our team</a>
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="section-label"><span className="dot" /> The real sh*t</span>
          <h2 className="section-title">We&apos;re the real sh*t</h2>
          <p className="section-sub">
            We know it&apos;s hard for brands to setup an online experience,
            and budgets can be tight. We like to help new brands grow and work
            in a long-term relationship — with experience designing, building,
            testing, and launching websites for large global organisations. We
            can be an extension of your in-house marketing team.
          </p>
          <h2 className="section-title">We approach every project with a clear vision.</h2>
          <p className="section-sub">
            We like to remove the &apos;waffle&apos; and design beautiful,
            easy to use websites that are functional. We don&apos;t{" "}
            <em>just</em> build pretty websites — from design through web
            development and testing, to SEO and Hosting.
          </p>
          <a className="btn btn-dark" href="/project-planner/">Start a project today</a>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <h2 className="section-title">We handle every project in-house, we don&apos;t outsource.</h2>
          <p className="sharing-text">
            We&apos;re a strong team of 16. Every website project we take on
            is produced in-house, with no outsourcing involved. If we&apos;re
            not the right fit for your project, we will recommend a suitable
            agency.
          </p>
          <p className="sharing-text">
            We use the latest technologies available to create timeless designs.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="section-label"><span className="dot" /> What we can help you with</span>
          <h2 className="section-title">
            A team of web design experts that can help you design and build a
            website you&apos;re proud of
          </h2>
          <div className="faq-list">
            {CAPABILITIES.map((c) => (
              <div key={c.title} className="faq-item">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
          <a className="btn btn-primary" href="/contact/" style={{ marginTop: 24 }}>
            Get in touch today
          </a>
        </div>
      </section>

      <section className="testimonial">
        <div className="container">
          <span className="section-label"><span className="dot" /> Testimonials</span>
          <h2 className="section-title">Why our clients love Craft CMS</h2>
          <div className="faq-list">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="faq-item">
                <p>&ldquo;{t.quote}&rdquo;</p>
                <p>
                  <strong>{t.name}</strong> — {t.role}
                </p>
              </div>
            ))}
          </div>
          <a className="btn btn-dark" href="/contact/" style={{ marginTop: 24 }}>
            Let&apos;s chat
          </a>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">Shameful Plug</h2>
          <p className="section-sub">
            We work with start-up businesses through to global organisations.
          </p>
          <a className="btn btn-primary" href="/work/">Join them</a>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label"><span className="dot" /> FAQ</span>
          <h2 className="section-title">The answers to your questions.</h2>
          <div className="faq-list">
            {FAQS.map((f) => (
              <div key={f.q} className="faq-item">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            <strong>Still here?</strong> Some bonus content —{" "}
            <a href="/web-design-blog/">View the blog</a>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
