import CtaBand from "../components/CtaBand";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";

export const metadata = {
  title: "Craft CMS Agency | Craft CMS Developer Manchester | MadeByShape",
  description:
    "MadeByShape are an official Craft CMS Agency partner based in Manchester, UK working on start-up websites through to global brands.",
};

const FEATURES = [
  "User-friendly responsive control panel",
  "Multisite",
  "Localisation (languages)",
  "Large plugin store",
  "Content blocks and custom fields",
  "Full flexibility",
  "Secure",
  "Scalable",
];

const FAQS = [
  {
    q: "What is Craft CMS?",
    a: "Craft CMS is a content management system built on Yii (a PHP + MySQL framework) that lets our developers build your website with no limits — no limits on the design specification, no restrictions on development, PHP, content, JavaScript or commerce.",
  },
  {
    q: "How easy is it for me to change content myself?",
    a: "VERY EASY! You can add new content, edit content, and remove content very easily and quickly, and create new pages yourself. We don't charge per page — we charge for the spec of the project. After that, you can create unlimited pages. We provide training on managing your content, and if you've used WordPress previously, we are confident you'll love Craft CMS.",
  },
  {
    q: "What's so special about Craft CMS?",
    a: "It uses Twig for easy template creation and clean code, runs GraphQL natively and can run as a headless CMS. It's commercially developed by Pixel & Tonic and open source, so the community can improve it — which means faster fixes and patches.",
  },
  {
    q: "Who uses Craft CMS?",
    a: "Netflix, Ikea, Sonos, Wrangler and Ideo, among others. Craft CMS was even chosen as the CMS for the W3C (Tim Berners-Lee).",
  },
  {
    q: "What language is Craft CMS?",
    a: "Craft CMS is built on Yii, a PHP + MySQL framework — which means faster features and security patches.",
  },
  {
    q: "Is Craft CMS an Open Source CMS?",
    a: "Yes. It's commercially developed by Pixel & Tonic and open source, so the community can improve it.",
  },
  {
    q: "Do you work with clients in London?",
    a: "Yes — we work with clients worldwide, including London, Leeds, Dublin, Belfast, Miami, Barcelona, Paris, Hong Kong, Zurich and Amsterdam. Our co-founder Andy travels for face-to-face meetings.",
  },
];

export default function CraftCmsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Craft CMS
          </span>
          <h1>Craft CMS Agency</h1>
          <p>
            MadeByShape are an official Craft CMS Agency partner based in
            Manchester, UK — working on start-up websites through to global
            brands. With Craft CMS, our developers can build your website with
            no limits.
          </p>
        </div>
      </section>

      <section className="sharing">
        <div className="container">
          <p className="sharing-text">
            Content editing is VERY EASY. Add new content, edit content, and
            remove content very easily and quickly — create new pages yourself.
            We don&apos;t charge per page. We charge for the spec of the
            project. After that, you can create unlimited pages.
          </p>
          <p className="sharing-text">
            You&apos;re not locked in, either. Craft CMS is very popular and
            it has its own director of agencies — you could select another
            agency to take on your project in the future if you ever needed to.
          </p>
          <h2 className="section-title">Craft CMS features</h2>
          <div className="work-filters">
            {FEATURES.map((f) => (
              <span key={f} className="work-filter">{f}</span>
            ))}
          </div>
          <p style={{ marginTop: 24 }}>
            Built on Yii (PHP + MySQL) with Twig templating and GraphQL
            natively. Used by Netflix, Ikea, Sonos, Wrangler and Ideo — and
            chosen as the CMS for the W3C.
          </p>
          <a className="btn btn-primary" href="/project-planner/">
            Start a Craft CMS project
          </a>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> FAQ
          </span>
          <h2 className="section-title">Craft CMS questions, answered.</h2>
          <div className="faq-list">
            {FAQS.map((f) => (
              <div key={f.q} className="faq-item">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            Wondering why we don&apos;t use WordPress?{" "}
            <a href="/web-design-blog/">Read the article on our blog</a>.
          </p>
        </div>
      </section>

      <WorkTogetherMarquee />

      <CtaBand />
    </>
  );
}
