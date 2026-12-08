import CtaBand from "../components/CtaBand";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";

export const metadata = {
  title: "Shopify Agency Manchester | Shopify Developer | MadeByShape",
  description:
    "Are you looking for a Shopify Agency or Shopify Developer in Manchester? MadeByShape's shopify experts can build your Shopify eCommerce website in 4 weeks.",
};

const BENEFITS = [
  "Shopify makes it easy to build and manage your online store.",
  "Use one platform to sell products to anyone, anywhere.",
  "Take the guesswork out of marketing with built-in tools that help you analyse campaigns on Facebook and Google.",
  "Use a single dashboard to manage orders, shipping, and payments anywhere you go.",
];

const FAQS = [
  {
    q: "What is Shopify?",
    a: "Shopify is a commerce platform that allows anyone to set up an online store and sell their products. Shopify is the cheaper eCommerce option we offer here at MadeByShape, as opposed to using Craft Commerce.",
  },
  {
    q: "Are Shape the right Shopify Developer / Shopify Agency for me?",
    a: "Our team of Shopify experts can build an online store with hundreds of built-in features and can integrate it with third-party apps. We can take care of everything for you, and we pay close attention to every detail so nothing is missed from a design and development perspective.",
  },
  {
    q: "Why choose Shopify?",
    a: "Shopify is a no-fuss platform that is easy to use and allows for a faster turnaround so you can be up and running fairly quickly. We can build a fully functional custom Shopify eCommerce store within just four weeks.",
  },
  {
    q: "Why should I use Shopify over more known platforms?",
    a: "Shopify is the cheaper, faster option versus Craft Commerce — and prices start from £3,000 + VAT. We wrote an article on the pros and cons of Shopify vs Craft Commerce to help you decide.",
  },
];

export default function ShopifyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Shopify
          </span>
          <h1>Shopify Agency Manchester</h1>
          <p>
            Shopify is a commerce platform that allows anyone to set up an
            online store and sell their products. Shopify is the cheaper
            eCommerce option we offer here at MadeByShape, as opposed to using
            Craft Commerce.
          </p>
          <p>
            <strong>
              We can build a fully functional custom Shopify eCommerce store
              within just four weeks.
            </strong>
          </p>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <p className="sharing-text">
            Our team of Shopify experts can build an online store with
            hundreds of built-in features and can integrate it with
            third-party apps. We can take care of everything for you. We pay
            close attention to every detail so nothing is missed from a design
            and development perspective.
          </p>
          <div className="faq-list">
            {BENEFITS.map((b) => (
              <div key={b} className="faq-item">
                <p>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">Shopify vs Craft Commerce</h2>
          <p className="section-sub">
            Shopify is a no-fuss platform that is easy to use and allows for a
            faster turnaround so you can be up and running fairly quickly. We
            wrote an article on the pros and cons of Shopify vs Craft
            Commerce.{" "}
            <a href="/craft-commerce/">See Craft Commerce</a>
          </p>
          <p className="section-sub">
            <strong>Shopify prices start from £3,000 + VAT.</strong>
          </p>
          <a className="btn btn-primary" href="/project-planner/">
            Start a Shopify project
          </a>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> FAQ
          </span>
          <h2 className="section-title">Shopify questions, answered.</h2>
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
