import CtaBand from "../components/CtaBand";
import BlogIndex from "./BlogIndex";

export const metadata = {
  title: "Web Design Blog | MadeByShape",
  description:
    "News, views and digital insights around the topics of Branding, Web Design and Digital Agency from MadeByShape, a Brand and Web Agency in Manchester, UK.",
};

export default function BlogIndexPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Web Design Blog
          </span>
          <h1>The latest from our design studio</h1>
          <p>
            News, views and digital insights around the topics of Branding,
            Web Design and Digital Agency from MadeByShape, a Brand and Web
            Agency in Manchester, UK.
          </p>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <BlogIndex />
          <p style={{ marginTop: 32 }}>
            Looking for older posts?{" "}
            <a href="/web-design-blog/why-did-rise-at-seven-choose-madebyshape/">
              Why did Rise at Seven choose MadeByShape?
            </a>{" "}
            ·{" "}
            <a href="/web-design-blog/our-culture-our-value-our-studio/">
              Our Culture, Our Value &amp; Our Studio
            </a>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
