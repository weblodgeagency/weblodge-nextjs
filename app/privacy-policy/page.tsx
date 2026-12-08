import CtaBand from "../components/CtaBand";
import GooeyButton from "../components/GooeyButton";

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";

const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION)}` },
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

// The 6-photo strip from the live privacy page, in live order.
const PHOTO_STRIP = [
  `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-204.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011711&s=91407c70e950560795c76d21d0a0c1bc`,
  `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-202.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143474&s=6287da9827b1456800f83ab0af89d419`,
  `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-189.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143461&s=b388995734b9c3dc3eb7a85c1ae836af`,
  `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-45.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011948&s=01f1a1363e579fe5a60a4880176712f7`,
  `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-34.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143425&s=eb9064e7c492b57edae97bf204c20027`,
  `${CDN}/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-231.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143372&s=802e7c480c2cd22bec35271e02d4c91b`,
];

export const metadata = {
  title: "Privacy Policy | MadeByShape",
  description:
    "Because your privacy is important to us here at MadeByShape. We do not collect personal information about our users without their knowledge",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 48,
              alignItems: "start",
            }}
          >
            <div>
              <span className="section-label">
                <span className="dot" /> The boring legal stuff
              </span>
              <h1>Privacy Policy</h1>
              <p>Because your privacy is important to us.</p>
            </div>
            <div>
              <ol className="faq-list" style={{ listStyle: "none", padding: 0 }}>
                {CLAUSES.map((c, i) => (
                  <li key={i} className="faq-item">
                    <p>
                      <strong>{i + 1}.</strong> {c}
                    </p>
                  </li>
                ))}
              </ol>

              <h2 style={{ marginTop: 48 }}>Cookies</h2>
              <p>
                MadeByShape Ltd will not use cookies to collect personally
                identifiable information about you. You can use your browser
                settings to restrict or block cookies set by our website. If you
                decide you wish to do this simply use the help function in your
                browser. If you do decide to restrict or block cookies this may
                impact the functionality of our website. For a more comprehensive
                guide visit{" "}
                <a href="https://www.aboutcookies.org" target="_blank" rel="noopener noreferrer">
                  www.aboutcookies.org
                </a>
                . If you want to delete cookies on a mobile phone refer to your
                handset manual.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${CDN}/images/Google-Review-Badge-White.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730706461&s=e43683f309f37723bac836d7b338a1e3`}
            alt="Google Review Badge White"
            loading="lazy"
            style={{ maxWidth: 220 }}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: 12,
              marginTop: 32,
            }}
          >
            {PHOTO_STRIP.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt="" loading="lazy" style={{ width: "100%", borderRadius: 12 }} />
            ))}
          </div>
        </div>
      </section>

      <section className="ai-section">
        <div className="container" style={{ paddingBottom: 96 }}>
          <h2>
            Don&apos;t believe the hype?
            <br />
            See what AI has to say about us
          </h2>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <GooeyButton href="/project-planner/">
              Do you like what you&apos;ve seen so far? Start a project
            </GooeyButton>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
