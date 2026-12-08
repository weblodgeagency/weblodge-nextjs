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
          <h1>The Blog</h1>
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
        </div>
      </section>

      <CtaBand />
    </>
  );
}
