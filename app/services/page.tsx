import CtaBand from "../components/CtaBand";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";

export const metadata = {
  title: "Web Design, SEO & Digital Marketing Services Manchester | MadeByShape",
  description:
    "We bring our passion for good design to brave brands and deliver something you can shout about.",
};

const PILLARS = [
  {
    title: "Design",
    text: "Brand designers and web designers in-house crafting visuals to match your brand values.",
    href: "/branding/",
  },
  {
    title: "Develop",
    text: "Web development to the highest standards, and matching the latest industry requirements.",
    href: "/web-design/",
  },
  {
    title: "Support",
    text: "Lean on our in-house team to support with your design, development and seo needs.",
    href: "/search-engine-optimisation-manchester/",
  },
];

const LATEST = [
  "How To Create A Killer Web Design Brief (Free Template Included)",
  "Our Culture, Our Value & Our Studio",
  "Why our studio just outside of Manchester works for us",
  "Shape take on the Yorkshire Three Peaks Challenge for The Christie",
  "A Peek into MadeByShape's Environment",
  "Brand brief: how to write one and get great results every time (free template included)",
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Services
          </span>
          <h1>We&apos;re a digital marketing agency with expertise</h1>
          <p>
            We bring our passion for good design to brave brands and deliver
            something you can shout about.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="faq-list">
            {PILLARS.map((p) => (
              <div key={p.title} className="faq-item">
                <h3>
                  <a href={p.href}>{p.title}</a>
                </h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <a className="btn btn-primary" href="/project-planner/">
              Start a project
            </a>
          </div>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Services
          </span>
          <h2 className="section-title">What we do</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3><a href="/web-design/">Web Design</a></h3>
              <p>Deliver your business to a wider audience.</p>
            </div>
            <div className="faq-item">
              <h3><a href="/craft-cms/">Craft CMS</a></h3>
              <p>The most reliable way to build a website.</p>
            </div>
            <div className="faq-item">
              <h3><a href="/branding/">Branding</a></h3>
              <p>Creating brands you&apos;re proud of.</p>
            </div>
            <div className="faq-item">
              <h3><a href="/search-engine-optimisation-manchester/">SEO</a></h3>
              <p>Get your brand seen online.</p>
            </div>
            <div className="faq-item">
              <h3><a href="/shopify/">Shopify</a></h3>
              <p>Custom Shopify store in 4 weeks.</p>
            </div>
            <div className="faq-item">
              <h3><a href="/ecommerce/">eCommerce</a></h3>
              <p>Sell products online 24/7 through a well-designed, easy-to-use eCommerce website.</p>
            </div>
            <div className="faq-item">
              <h3><a href="/craft-commerce/">Craft Commerce</a></h3>
              <p>A fully bespoke eCommerce experience, built to scale.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> Latest from our studio
          </span>
          <h2 className="section-title">From the blog</h2>
          <div className="blog-grid">
            {LATEST.slice(0, 6).map((t) => (
              <article key={t} className="blog-card">
                <div className="blog-thumb" />
                <div className="blog-body">
                  <h3>
                    <a href="/web-design-blog/">{t}</a>
                  </h3>
                  <span className="blog-meta">Web Design Blog</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WorkTogetherMarquee />

      <CtaBand />
    </>
  );
}
