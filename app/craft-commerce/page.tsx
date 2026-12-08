import CtaBand from "../components/CtaBand";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";

export const metadata = {
  title: "Craft Commerce Agency | Craft Commerce Developer | MadeByShape",
  description:
    "MadeByShape are an official Craft Commerce partner creating beautifully bespoke eCommerce experiences. Based in Manchester, but we work with global clients.",
};

const USPS = [
  "User-friendly interface.",
  "Completely customisable backend.",
  "Uses Twig for easy template creation and clean code.",
  "Build what you need instead of reworking something you don't.",
  "User-friendly dashboard and order management.",
  "Live preview your product listings before you publish.",
  "Faster site load speeds due to lightweight code.",
  "Increased security",
];

const FAQS = [
  {
    q: "What is Craft Commerce?",
    a: "Craft Commerce is an eCommerce platform built on top of the very popular Craft CMS, which is extremely flexible and customisable so you can build exactly the store you need, enabling you to build a more bespoke eCommerce website.",
  },
  {
    q: "How much does Craft Commerce cost?",
    a: "Unfortunately, we don't have set project prices. Every brief we work on has different requirements which alters the spec of the job. Once we've received the brief, we can give you an indication of the cost and timescale.",
  },
  {
    q: "Why use Craft Commerce over Shopify?",
    a: "Craft Commerce doesn't use templates so this enables us to create fully bespoke eCommerce experiences, and everything you interact with on Craft Commerce is designed to just make sense. Bottom line: If you want an eCommerce store that can scale and be cost-effective in the long run Craft Commerce is your solution.",
  },
  {
    q: "What are the USPs of Craft Commerce?",
    a: "User-friendly interface, completely customisable backend, Twig for easy template creation and clean code, build what you need instead of reworking something you don't, user-friendly dashboard and order management, live preview your product listings before you publish, faster site load speeds due to lightweight code, and increased security.",
  },
  {
    q: "Can I still use plugins with Craft Commerce?",
    a: "Yes. Craft Commerce comes with hundreds of plugins to extend Craft's functionality. You can extend Craft's functionality with off-the-shelf plugins or take advantage of our framework and APIs to create your own.",
  },
];

export default function CraftCommercePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Craft Commerce
          </span>
          <h1>Craft Commerce Agency</h1>
          <p>
            Craft Commerce is an eCommerce platform built on top of the very
            popular Craft CMS, which is extremely flexible and customisable so
            you can build exactly the store you need, enabling you to build a
            more bespoke eCommerce website.
          </p>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <p className="sharing-text">
            Here at Shape, we use both Shopify and Craft Commerce. Craft
            Commerce doesn&apos;t use templates so this enables us to create
            fully bespoke eCommerce experiences, and everything you interact
            with on Craft Commerce is designed to just make sense. Bottom
            line: If you want an eCommerce store that can scale and be
            cost-effective in the long run Craft Commerce is your solution.
          </p>
          <h2 className="section-title">Why Craft Commerce?</h2>
          <div className="faq-list">
            {USPS.map((u) => (
              <div key={u} className="faq-item">
                <p>{u}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 24 }}>
            Craft Commerce comes with hundreds of plugins to extend
            Craft&apos;s functionality — or take advantage of our framework
            and APIs to create your own.
          </p>
          <a className="btn btn-primary" href="/project-planner/">
            Start a Craft Commerce project
          </a>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> FAQ
          </span>
          <h2 className="section-title">Craft Commerce questions, answered.</h2>
          <div className="faq-list">
            {FAQS.map((f) => (
              <div key={f.q} className="faq-item">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            Weighing it up against Shopify?{" "}
            <a href="/shopify/">See our Shopify page</a>.
          </p>
        </div>
      </section>

      <WorkTogetherMarquee />

      <CtaBand />
    </>
  );
}
