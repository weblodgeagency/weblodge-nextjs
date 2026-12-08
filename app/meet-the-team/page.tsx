import CtaBand from "../components/CtaBand";
import GooeyButton from "../components/GooeyButton";
import { HOME_BLOG_POSTS, ANDY_SQUARE, ELLA_PHOTO, NATASIA_SQUARE } from "../data/site";

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";
const SERVD = "https://servd-made-byshape.b-cdn.net/production/uploads";

// Signed avatar URLs are used where captured live; the rest use the site's
// own servd profile-image pattern (unverified per member — see report).
const sq = (name: string) =>
  `${SERVD}/images/profile-images-2024/square/${name}-MadeByShape.jpg`;

const TEAM: { name: string; role?: string; img: string }[] = [
  { name: "Andy Golpys", role: "Co-Founder", img: ANDY_SQUARE },
  { name: "Jason Mayo", role: "Co-Founder", img: sq("Jay") },
  { name: "Tom", role: "Web Developer", img: `${CDN}/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=b9b07ff245678b32418698f430a32140` },
  { name: "Mike", role: "Designer", img: `${CDN}/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=d52f022312aa117fc4d3d899b4b3b4ea` },
  { name: "Ella", role: "Brand Designer", img: ELLA_PHOTO },
  { name: "Mark", img: sq("Mark") },
  { name: "Jo", role: "Web Developer", img: sq("Jo") },
  { name: "Joe", role: "Web Developer", img: `${CDN}/images/profile-images-2024/square/Joe-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887835&s=ad103af45b338c8452657f4d1feccd0b` },
  { name: "Nick", role: "Web Developer", img: sq("Nick") },
  { name: "Sully", img: sq("Sully") },
  { name: "Chris Golpys", role: "Accounts & Finance", img: sq("Chris") },
  { name: "Ruby", img: sq("Ruby") },
  { name: "Natasia", img: NATASIA_SQUARE },
  { name: "Roxie", img: sq("Roxie") },
  { name: "Kerry", img: sq("Kerry") },
  { name: "Dipper", role: "The dog", img: sq("Dipper") },
];

const TEAM_VIDEOS = [
  { name: "Ellie", img: ELLA_PHOTO },
  { name: "Tom", img: TEAM[2].img },
  { name: "Mike", img: TEAM[3].img },
  { name: "Chris", img: TEAM[10].img },
];

const STUDIO_POSTS = [
  HOME_BLOG_POSTS[1], // Our Culture, Our Value & Our Studio
  HOME_BLOG_POSTS[2], // Why haven't we upscaled our web design agency?
  HOME_BLOG_POSTS[5], // Why I chose to work for a small design agency
  HOME_BLOG_POSTS[3], // Why our studio outside of Manchester works for us
  HOME_BLOG_POSTS[4], // Types of clients we want to work with
  {
    slug: "joe-buckley-why-i-chose-shape",
    title: "Joe Buckley, why I chose Shape",
    readTime: "",
    excerpt: "I'm the newest addition to the team here at Shape, if you want to get to know me better, go and take a read of my profile. ...",
    image: "",
    author: "Joe",
    authorImg: TEAM[7].img,
  },
];

export const metadata = {
  title: "Meet the Team | MadeByShape",
  description:
    "Experts at Branding, Websites and SEO — meet the MadeByShape team in our Manchester office.",
};

export default function TeamPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Meet the Team
          </span>
          <h1>Meet the team</h1>
          <p>Experts at Branding, Websites and SEO</p>
          <p>
            Our team spans Branding, Web Design, Web Development and Organic
            and Technical SEO — all from our Manchester office.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="team-grid">
            {TEAM.map((m) => (
              <div key={m.name} className="team-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.img} alt={m.name} loading="lazy" style={{ width: "100%", borderRadius: 12 }} />
                <h3>{m.name}</h3>
                {m.role && <p>{m.role}</p>}
              </div>
            ))}
            <a href="/careers/" className="team-card" style={{ textDecoration: "none" }}>
              <div className="team-photo" />
              <h3>This could be you</h3>
              <p>Join the team →</p>
            </a>
          </div>
        </div>
      </section>

      {/* Team videos */}
      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Hear it from our team
          </span>
          <h2 className="section-title">Hear it from our team</h2>
          <div className="team-grid">
            {TEAM_VIDEOS.map((m) => (
              <div key={m.name} className="team-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.img} alt={m.name} loading="lazy" style={{ width: "100%", borderRadius: 12 }} />
                <h3>{m.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog carousel */}
      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> Blog
          </span>
          <h2 className="section-title">Articles from inside the studio</h2>
          <div className="blog-grid">
            {STUDIO_POSTS.map((post) => (
              <a key={post.slug} href={`/web-design-blog/${post.slug}/`} className="blog-card">
                {post.image ? (
                  <div className="blog-card-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.image} alt="" loading="lazy" />
                  </div>
                ) : (
                  <div className="blog-thumb" />
                )}
                <div className="blog-card-body">
                  {post.readTime && <div className="blog-card-read">{post.readTime}</div>}
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="testimonial-author" style={{ marginTop: 16 }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.authorImg} alt={post.author} loading="lazy" style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover" }} />
                    <div>
                      <strong>{post.author}</strong>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
          <div style={{ marginTop: 40 }}>
            <GooeyButton href="/web-design-blog/">View the Blog</GooeyButton>
          </div>
          <p style={{ marginTop: 32 }}>
            Want to work with this lot?{" "}
            <a href="/careers/">View open roles</a> ·{" "}
            <a href="/culture/">Our culture</a>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
