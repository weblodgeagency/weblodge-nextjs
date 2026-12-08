import CtaBand from "../components/CtaBand";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";

export const metadata = {
  title: "Frequently Asked Web Design Questions | MadeByShape",
  description:
    "Answers to the most common questions about working with MadeByShape — timelines, pricing, editing your site, and more.",
};

const FAQS = [
  {
    q: "How long does it take to build a website?",
    a: "It depends on the spec, but as a guide: Shopify projects take around 4 weeks, Craft CMS projects take a minimum of 5 weeks, Craft Commerce projects take a minimum of 8 weeks, and branding projects take around 4 weeks.",
  },
  {
    q: "How much does a website cost?",
    a: "Unfortunately, we don't have set project prices. Every brief we work on has different requirements which alters the spec of the job. Once we've received the brief, we can give you an indication of the cost and timescale.",
  },
  {
    q: "Is it easy to edit my website myself?",
    a: "VERY EASY! Your site is built for you to add, edit and remove content and create unlimited pages — and we don't charge per page.",
  },
  {
    q: "Can you build PPC landing pages?",
    a: "Yes — PPC-specific landing pages are designed in the design phase, and you can add and edit landing pages and URLs yourself after launch.",
  },
  {
    q: "Who do you work with?",
    a: "We work with a range of clients, from start-up brands to large global organisations such as the NHS and Blackberry. We want clients of the same vision — share your budget and we'll advise you on the best way to spend it.",
  },
  {
    q: "Do you outsource anything?",
    a: "The only aspects we outsource (but offer full project management to the client on) are: Photography, Videography and Social Media Campaigns.",
  },
  {
    q: "How many revisions do I get?",
    a: "As many as you want. We guide you through the process and ask for your feedback at certain stages.",
  },
  {
    q: "Can I meet the team?",
    a: "Yes — all our staff are nice people. We can schedule a call or a Zoom meeting, or meet face-to-face when available.",
  },
  {
    q: "What are your payment terms?",
    a: "We usually do 50% upfront, 25% on design sign-off, and 25% on build. But these terms can be discussed — we are flexible.",
  },
  {
    q: "Where are you based? Does location matter?",
    a: "We're based in Manchester, but we work with clients all over the UK — all over the world in fact. So location does not matter. We communicate clearly at certain stages via email and sometimes Zoom.",
  },
];

export default function FaqPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> FAQs
          </span>
          <h1>Frequently Asked Questions</h1>
          <p>The answers to your questions about working with Shape.</p>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <div className="faq-list">
            {FAQS.map((f) => (
              <div key={f.q} className="faq-item">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            Still stuck? <a href="/contact/">Get in touch</a> — we reply to
            every message.
          </p>
        </div>
      </section>

      <WorkTogetherMarquee />

      <CtaBand />
    </>
  );
}
