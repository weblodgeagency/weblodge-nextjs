import PhotoStrip from "../components/PhotoStrip";

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";

const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
];

const CLAUSES = [
  "The information provided by you to us during your use of the services, or otherwise when using the website will be held by us on our servers and computers and used by us to review, develop and improve the website and online services and to enable us to provide you with relevant information as requested by you and also information concerning our marketing programmes.",
  "We may inform you from time to time about latest news, features and services which we believe may be of interest to you. Should you not wish to receive such information from MadeByShape Ltd. or from an affiliated third party you may so elect by indicating on the enquiry reply form or otherwise when using the website your desire not to receive such additional information.",
  "We will not sell your personal information. However, we may disclose information or data which is provided by you on the enquiry reply form or otherwise when using the website to other companies or organisations, carefully selected by us, who may send information to you from time to time. If you do not want your information or data to be used or disclosed in this way, you may so elect by indicating on the enquiry reply form or otherwise when using the website your desire not to receive such additional information.",
  "Due to the nature of the Internet, the information and data provided by you may be transferred outside the country where it is submitted to us. If you are submitting such information or data from a country within the European Economic Area (”EEA”) it is possible that it will be transferred outside the EEA.",
  "We will not hold such information or data for any longer than is necessary for the purposes set out in this policy statement.",
  "The website may include hyperlinks to other websites. Your use of such hyperlinks is subject to this policy statement. If you use the hyperlinks then you will be leaving the website. Your access and use of other websites will not be governed by this policy statement and it is your responsibility to check the other websites and the privacy policies that may govern those sites to ascertain how your information and data will be treated if you access and use them.",
  "You have the right to request access to and/or the correction or deletion of any personal information about you held by us.",
  "If you have any questions concerning this Data Protection and Privacy Policy please contact us at MadeByShape Ltd, Gibfield Enterprise Centre, 1 Gibfield Park Avenue, Atherton, Manchester, M46 0SU.",
  "By accepting this policy statement you consent to the use (including processing and storage), transfer and disclosure of your information and data referred to in this policy statement for the purposes set out in this policy statement.",
];

export const metadata = {
  title: "Privacy Policy | MadeByShape",
  description:
    "Because your privacy is important to us here at MadeByShape. We do not collect personal information about our users without their knowledge",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Live /privacy-policy/ layout: left column (lg 6/16, sticky) holds
          only the eyebrow + the HUGE "Privacy Policy" H2 (36px base,
          40px md, 48px lg, 72px 2xl, 80px 4xl, leading-none); the right
          column (lg 10/16, xl 9/16) holds "Because your privacy is
          important to us." as a smaller H2 (20px, lg 24px), then the
          numbered clauses as plain paragraphs ("1. ..."), then "Cookies"
          as an H3. */}
      <style
        dangerouslySetInnerHTML={{
          __html:
            ".privacy-grid{display:flex;flex-wrap:wrap;justify-content:space-between}.privacy-left{width:100%}.privacy-right{width:100%;padding-top:48px}.privacy-title{font-size:36px;line-height:1;margin:0}.privacy-sub{font-size:20px;line-height:1.25;margin:0 0 12px}.privacy-cookies{font-size:20px;line-height:1.25;margin:48px 0 12px}@media(min-width:768px){.privacy-title{font-size:40px}}@media(min-width:1024px){.privacy-left{width:37.5%}.privacy-left-inner{position:sticky;top:128px}.privacy-right{width:62.5%;padding-top:0}.privacy-title{font-size:48px}.privacy-sub{font-size:24px}}@media(min-width:1280px){.privacy-right{width:56.25%}}@media(min-width:1536px){.privacy-title{font-size:72px}}@media(min-width:2560px){.privacy-title{font-size:80px}.privacy-sub{font-size:30px}.privacy-cookies{font-size:24px}}",
        }}
      />
      <section className="page-hero">
        <div className="container">
          <div className="privacy-grid">
            <div className="privacy-left">
              <div className="privacy-left-inner">
                <span className="section-label">
                  <span className="dot" /> The boring legal stuff
                </span>
                <h2 className="privacy-title">Privacy Policy</h2>
              </div>
            </div>
            <div className="privacy-right">
              <h2 className="privacy-sub">Because your privacy is important to us.</h2>
              {CLAUSES.map((c, i) => (
                <p key={i} style={{ marginBottom: 24 }}>
                  {/* Round 24 (item 19a): render the number + clause as ONE
                      string — `{i + 1}. {c}` emitted three text nodes
                      ("1", ". ", "The…") with <!-- --> separators, which
                      some text dumps joined as "1.The"; live renders one
                      text node "1. The information…". */}
                  {`${i + 1}. ${c}`}
                </p>
              ))}

              <h3 className="privacy-cookies">Cookies</h3>
              <p>
                MadeByShape Ltd will not use cookies to collect personally
                identifiable information about you. You can use your browser
                settings to restrict or block cookies set by our website. If you
                decide you wish to do this simply use the help function in your
                browser. If you do decide to restrict or block cookies this may
                impact the functionality of our website. For a more comprehensive
                guide visit www.aboutcookies.org. If you want to delete cookies on a mobile phone refer to your
                handset manual.
              </p>
            </div>
          </div>
        </div>
      </section>


      <PhotoStrip />

      <section className="ai-section">
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="ai-eyebrow">Don't believe the hype?</span>
          <h1>See what AI has<br /> to say about us</h1>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
