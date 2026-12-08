import CtaBand from "../components/CtaBand";
import { BLOG_INDEX_TITLES, slugifyTitleFull } from "../data/site";

export const metadata = {
  title: "Web Design Blog",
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
          <div className="blog-grid">
            {BLOG_INDEX_TITLES.map((title) => (
              <article key={title} className="blog-card">
                <div className="blog-thumb" />
                <div className="blog-body">
                  <h3>
                    <a href={`/web-design-blog/${slugifyTitleFull(title)}/`}>
                      {title}
                    </a>
                  </h3>
                  <span className="blog-meta">Web Design Blog</span>
                </div>
              </article>
            ))}
          </div>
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
