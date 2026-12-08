import CtaBand from "../components/CtaBand";

export const metadata = {
  title: "Privacy Policy | MadeByShape",
  description:
    "How MadeByShape collects, uses and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Privacy Policy
          </span>
          <h1>Privacy Policy (you really care?)</h1>
          <p>How we collect, use and protect your personal information.</p>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96, maxWidth: 760 }}>
          <div className="faq-list">
            <div className="faq-item">
              <h3>Who we are</h3>
              <p>
                MadeByShape Ltd, Gibfield Enterprise Centre, 1 Gibfield Park
                Avenue, Atherton, Manchester M46 0SU, United Kingdom. Company
                Registration Number 10529058. You can contact us at{" "}
                <a href="mailto:hello@madebyshape.co.uk">
                  hello@madebyshape.co.uk
                </a>{" "}
                or on <a href="tel:01942894596">01942 894 596</a>.
              </p>
            </div>
            <div className="faq-item">
              <h3>What information we collect</h3>
              <p>
                When you contact us or use our project planner, we collect the
                details you provide — your name, email address, phone number,
                company and anything you tell us about your project. We also
                collect basic analytics about how this website is used, so we
                can improve it.
              </p>
            </div>
            <div className="faq-item">
              <h3>How we use it</h3>
              <p>
                We use your information to reply to your enquiry, prepare a
                quotation for your project, and — where you have asked us to —
                keep you updated about our work. We do not sell your personal
                information to anyone.
              </p>
            </div>
            <div className="faq-item">
              <h3>How long we keep it</h3>
              <p>
                We keep enquiry details only for as long as needed to deal
                with your enquiry and any resulting project, and then delete
                them.
              </p>
            </div>
            <div className="faq-item">
              <h3>Your rights</h3>
              <p>
                You can ask us for a copy of the personal information we hold
                about you, ask us to correct it, or ask us to delete it, at
                any time — just email{" "}
                <a href="mailto:hello@madebyshape.co.uk">
                  hello@madebyshape.co.uk
                </a>
                .
              </p>
            </div>
            <div className="faq-item">
              <h3>Cookies</h3>
              <p>
                This website uses cookies to understand how visitors use the
                site and to remember your preferences (such as dark mode). You
                can disable cookies in your browser settings.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
