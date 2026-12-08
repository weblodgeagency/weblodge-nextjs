import ContactForm from "./ContactForm";

const SERVD = "https://servd-made-byshape.b-cdn.net/production/uploads";

const FAQS: { q: string; a: string }[] = [
  {
    q: "Timelines",
    a: "Timelines depend on the spec of the website project, but here are some guidelines... Shopify projects usually take around four weeks. Craft CMS projects usually take a minimum of five weeks. Craft Commerce projects usually take a minimum of eight weeks. Branding projects usually take around four weeks.",
  },
  {
    q: "Pricing",
    a: "Unfortunately, we don't have set project prices. Every brief we work on has different requirements which alters the spec of the job. So, once we've received the brief, we can give you an indication of the cost and timescale. We wrote this article about the importance of a website budget a while back and it's still relevant.",
  },
  {
    q: "Who do we work with?",
    a: "We work with a range of clients, from start-up brands to large global organisations such as the NHS and Blackberry. Our mindset is that we want to work with clients of the same vision. If you want to improve your brand online and understand the way we work (and the discussions are of mutual understanding) then we want to work with you. In terms of budget, the easiest way to find out if a project is possible is to let us know what your budget is. That way we can advise the best way of spending your money. We wrote this article about the importance of a website budget a while back and it's still relevant.",
  },
  {
    q: "Do we outsource anything?",
    a: "The only aspects we outsource (but offer full project management to the client on) are: Photography, Videography and Social Media Campaigns.",
  },
  {
    q: "Do you work internationally?",
    a: "We work with clients all over the UK... all over the world in fact. So location does not matter. We will guide you through the process and communicate clearly at certain stages via email and sometimes Zoom. If available, we are happy to have face-to-face meetings.",
  },
  {
    q: "Payment terms",
    a: "We usually do 50% upfront, 25% on design sign-off, and 25% on build. But these terms can be discussed if need be. We are flexible. We just want to work with the right partner.",
  },
  {
    q: "Revisions",
    a: "As many as you want. But we guide you through this process and ask for your feedback at certain stages. We have vast experience in delivering brand + website projects. We will go through multiple stages in a hierarchy so that you never get to a stage where you don't feel comfortable with the progress.",
  },
  {
    q: "Calls and meetings",
    a: "Yes of course, we can schedule a traditional phone call or zoom meeting into the diary that convenient for both parties. All of our staff work from home at the moment, and occasionally go into the studio. So it's quicker to email us and organise a time for a discussion, rather than just ringing the studio number.",
  },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/madebyshape/mycompany/" },
  { label: "X", href: "https://twitter.com/madebyshape" },
  { label: "GitHub", href: "https://github.com/madebyshape/" },
  { label: "Instagram", href: "https://instagram.com/madebyshape" },
  { label: "Behance", href: "https://www.behance.net/madebyshape" },
];

export const metadata = {
  title: "Contact Shape Web Design Studio Manchester | MadeByShape",
  description:
    "We work with businesses of all sizes, all over the world - from our studio in Manchester, UK. For all enquiries please email: hello@madebyshape.co.uk",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Contact
          </span>
          <h1>It&apos;s nice to meet ya</h1>
          <p>
            We work with businesses of all sizes, all over the world — from
            our studio in Manchester, UK.
          </p>
          <div className="hero-panel-video" style={{ marginTop: 32 }}>
            <video
              src={`${SERVD}/videos/shape-showreel-2024_looping-v3.mp4`}
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
        </div>
      </section>

      <section className="contact">
        <div className="container">
          <div className="contact-wrap">
            <div className="contact-info">
              <a className="contact-line" href="tel:01942894596">
                <span>Phone</span>
                01942 894 596
              </a>
              <a className="contact-line" href="mailto:hello@madebyshape.co.uk">
                <span>Email</span>
                hello@madebyshape.co.uk
              </a>
              <p>
                MadeByShape, Gibfield Enterprise Centre, 1 Gibfield Park
                Avenue, Atherton, Manchester M46 0SU, United Kingdom
              </p>
              <p>
                <a
                  href="https://what3words.com/topped.little.pirate"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ///topped.little.pirate
                </a>
              </p>
              <p>
                All of our staff work from home at the moment, and
                occasionally go into the studio. So it&apos;s quicker to email
                us and organise a time for a discussion, rather than just
                ringing the studio number.
              </p>
              <div style={{ marginTop: 24 }}>
                <h3>Follow us</h3>
                <ul style={{ listStyle: "none", padding: 0, display: "flex", gap: 16, flexWrap: "wrap", marginTop: 8 }}>
                  {SOCIALS.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Manchester Studio
          </span>
          <h2 className="section-title">Manchester Studio</h2>
          <p>
            MadeByShape, Gibfield Enterprise Centre, 1 Gibfield Park Avenue,
            Atherton, Manchester M46 0SU, United Kingdom
          </p>
          <p>
            <a
              href="https://what3words.com/topped.little.pirate"
              target="_blank"
              rel="noopener noreferrer"
            >
              ///topped.little.pirate
            </a>
          </p>
          <p>
            We work with clients all over the UK — all over the world in fact.
            So location does not matter. We will guide you through the process
            and communicate clearly at certain stages via email and sometimes
            Zoom. If available, we are happy to have face-to-face meetings.
          </p>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> Anything else?
          </span>
          <h2 className="section-title">Anything else?</h2>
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
    </>
  );
}
