import CtaBand from "../components/CtaBand";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";

export const metadata = {
  title: "eCommerce Website Design & Custom Web Development | MadeByShape",
  description:
    "Professional eCommerce websites from MadeByShape Web Design Agency in Manchester, specialists in Craft CMS and Shopify.",
};

const FAQS = [
  {
    q: "What does eCommerce stand for?",
    a: "eCommerce is the term used for any website which sells things online, whether it be products or services. Any website where a user can buy things online is classed as an eCommerce website.",
  },
  {
    q: "How much does an eCommerce website cost?",
    a: "Unfortunately, we don't have set project prices. Every brief we work on has different requirements which alters the spec of the job. Once we've received the brief, we can give you an indication of the cost and timescale.",
  },
  {
    q: "We have a limited budget, will you still work with us?",
    a: "We work with a range of clients — from start up brands through to large global organisations such as the NHS and Blackberry. Let us know what your budget is and we'll advise you on the best way to spend it.",
  },
  {
    q: "How many products do I need to create an online store?",
    a: "There isn't a set number of products you need. So long as you have a product to sell, we can do the rest.",
  },
  {
    q: "My shop is only small, are you still able to work with me?",
    a: "We love working on small independent shops, such as our work with Mysa Skincare, as well as dealing with established global companies, such as Henry Jacques, and creating unique website features & systems.",
  },
];

export default function EcommercePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> eCommerce
          </span>
          <h1>eCommerce Website Design</h1>
          <p>
            eCommerce is the term used for any website which sells things
            online, whether it be products or services. Any website where a
            user can buy things online is classed as an eCommerce website.
          </p>
          <p>
            Professional eCommerce websites from MadeByShape — specialists in{" "}
            <a href="/craft-commerce/">Craft Commerce</a> and{" "}
            <a href="/shopify/">Shopify</a>.
          </p>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <h2 className="section-title">Two platforms, one goal</h2>
          <p className="sharing-text">
            <strong>Craft Commerce</strong> — a fully bespoke eCommerce
            experience built on Craft CMS, with no templates and no limits.{" "}
            <a href="/craft-commerce/">Learn about Craft Commerce</a>
          </p>
          <p className="sharing-text">
            <strong>Shopify</strong> — the cheaper, faster option. A fully
            functional custom Shopify store within just four weeks, from
            £3,000 + VAT.{" "}
            <a href="/shopify/">Learn about Shopify</a>
          </p>
          <a className="btn btn-primary" href="/project-planner/">
            Start an eCommerce project
          </a>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> FAQ
          </span>
          <h2 className="section-title">eCommerce questions, answered.</h2>
          <div className="faq-list">
            {FAQS.map((f) => (
              <div key={f.q} className="faq-item">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WorkTogetherMarquee />

      <CtaBand />
    </>
  );
}
