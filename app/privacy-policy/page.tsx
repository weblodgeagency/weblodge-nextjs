import CtaBand from "../components/CtaBand";

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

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

const PHOTO_STRIP = [
  `${CDN}/images/India-2022/Empty-Studio/Shape-April-2022-HR-201.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142747&s=ac2c8013dee87f79b22c4e0c0aae7dab`,
  `${CDN}/images/India-2022/Chillout-Area/Shape-April-2022-HR-163.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142276&s=623a91582904eeaaa558600540e49349`,
  `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-208.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143487&s=19b949fe09dfe3e0161a0a345a83f057`,
  `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-215.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143498&s=2b69f2b4d69766ef9557bfde462cb117`,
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
          <span className="section-label">
            <span className="dot" /> Privacy Policy
          </span>
          <h1>Privacy Policy</h1>
          <p>Because your privacy is important to us.</p>
        </div>
      </section>

      <section>
        <div className="container">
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
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${CDN}/images/Google-Review-Badge-Alt-Black.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730706291&s=ae6f561a5930b62e50456bae8387eb0b`}
            alt="Google Review Badge"
            loading="lazy"
            style={{ maxWidth: 220 }}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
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

      <CtaBand />
    </>
  );
}
