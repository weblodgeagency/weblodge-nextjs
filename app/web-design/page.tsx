import CtaBand from "../components/CtaBand";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";
import GooeyButton from "../components/GooeyButton";
import WorkCard from "../components/WorkCard";
import { WORK_PROJECTS, HOME_BLOG_POSTS, STONELETTERS_IMAGE, HANNAH_PHOTO } from "../data/site";

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

const FAQS: { q: string; a: string }[] = [
  {
    q: "How long does it take to build a website?",
    a: "Timelines depend on the spec of the website project, but here's some guidelines... Shopify projects usually take around 4 weeks. Craft CMS projects usually take a minimum of 5 weeks. Craft Commerce projects usually take a minimum of 8 weeks.",
  },
  {
    q: "What size companies do you produce web designs for?",
    a: "We work with ambitious start up businesses through to large global organisations such as Blackberry, NHS and L'Occitane so we can tailor our services to suit your needs.",
  },
  {
    q: "Do you redesign existing websites?",
    a: "Yeah not a problem, we'll take a look at your current website and outline what we think needs improving. This gives you the option to redesign your current site, or start from scratch.",
  },
  {
    q: "Do you work internationally?",
    a: "Yep, at Shape we work with companies all over the world. We use Slack, Zoom, Skype and many other online applications which allow us to communicate seamlessly throughout a project from start to finish.",
  },
  {
    q: "Do you offer ongoing help with our new site once it's launched?",
    a: "We certainly do, we offer what's called Shape Support to help you with all of your website needs, this is completely optional and all of our websites come built on Craft CMS meaning you can add, edit and update every part of your website yourself.",
  },
  {
    q: "Will my website work on smart phones and tablets as well?",
    a: "Every website we design and build comes compatible on any screen size. More and more people access the web on smaller devices such as phones and tablets so we understand the importance of a responsive website.",
  },
  {
    q: "How much does a website cost?",
    a: "Unfortunately, we don't have set project prices. Every brief we work on has different requirements which alters the spec of the job. So, once we've received the brief - we can give you an indication of the cost and timescale.",
  },
  {
    q: "We have a limited budget, will you still work with us?",
    a: "We work with a range of clients - from start up brands through to large global organisations such as the NHS and Blackberry. Our mindset is that we want to work with clients of the same vision. If you want to improve your brand online, and understand the way we work - and the discussions are of mutual understanding - then we want to work with you. In terms of budget, the easiest way to find out if a project is possible... is to let us know what your budget is. That way, if we know the budget, we can advise the best way of spending your money.",
  },
];

const CAPABILITIES: { title: string; desc: string }[] = [
  { title: "Web Design", desc: "Bespoke web design perfect for your brand and target audience." },
  { title: "eCommerce", desc: "Sell products online 24/7 through a well-designed, easy-to-use eCommerce website." },
  { title: "UX Design", desc: "Provide meaningful and relevant experiences to users through user experience (UX) design." },
  { title: "Responsive Design", desc: "Designed for all the latest devices, including iPhone and iPad." },
  { title: "Wireframes", desc: "A visualization tool for presenting a website's proposed structure, functions, and content." },
  { title: "Strategy", desc: "Not only looking at the now, but also to the future to see potential growth." },
];

const FAVOURITE_SLUGS = ["gary-neville", "found", "releve-clothing", "enabl", "sketch-studios", "nth-degree"];

const VIDEO_TESTIMONIALS = ["Andy", "Sophie", "Sam", "Ellie"];

const EXTRA_POSTS = [
  { slug: "shape-take-on-the-yorkshire-three-peaks-challenge-for-the-christie", title: "Shape take on the Yorkshire Three Peaks Challenge for The Christie", excerpt: "In the fast-paced world of deadlines and Zoom calls, it's easy to forget the power of teamwork beyond the office walls. But what if I told you on ...", author: "Ella", image: "" },
  { slug: "why-our-studio-just-outside-of-manchester-works-for-us", title: "Why our studio just outside of Manchester works for us", excerpt: "Hi, I'm Andy Golpys, Co-Founder here at MadeByShape. I started my web career 18 years ago as a freelancer, whilst at University. I produced w...", author: "Andy", image: HOME_BLOG_POSTS[3].image },
  { slug: "a-peek-into-madebyshapes-environment", title: "A Peek into MadeByShape's Environment", excerpt: "A good workplace environment is crucial because it sets the stage for happy employees, teamwork, and getting stuff done. It's scientifically prove...", author: "Andy", image: "" },
  { slug: "small-and-large-web-design-agencies-the-difference", title: "Small and Large Web Design Agencies: The Difference", excerpt: "Find out the differences between large and small web design and web development agencies here and how they impact your project.", author: "Natasia", image: "" },
];

export const metadata = {
  title: "Web Design Agency | MadeByShape",
  description:
    "Award Winning Website Design services offered by professional digital agency MadeByShape in Manchester",
};

export default function WebDesignPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Web Design
          </span>
          <h1>A Web Design Studio in Manchester.</h1>
          <p>
            Here at MadeByShape, we offer honest advice, industry experience,
            and a great portfolio of work.
          </p>
          <p>
            UI/UX, wireframes, research and development — we understand all
            areas of web design. We can take a start-up business with nothing
            to a fully functioning brand online and offline. We can revamp an
            existing website or take a successful brand to the next level. Our
            talented and creative in-house{" "}
            <a href="/meet-the-team/">web design team in Manchester</a> will
            work alongside you in collaboration to create a site that reflects
            your brand, talks to your audience with meaning and personality,
            and has great functionality across the latest devices.
          </p>
          <div style={{ marginTop: 24 }}>
            <GooeyButton href="/about/">Tell me more</GooeyButton>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-194.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143471&s=c22c49698e26b50f380c30e5c01a73b3`}
            alt="Shape April 2022 HR 194"
            loading="lazy"
            style={{ width: "100%", maxWidth: 900, borderRadius: 24, marginTop: 32 }}
          />
        </div>
      </section>

      {/* Let's work together marquee */}
      <section className="logo-marquee" aria-hidden="true">
        <div className="logo-marquee-track">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} style={{ fontSize: 32, fontWeight: 700 }}>Let&apos;s work together</span>
          ))}
        </div>
      </section>

      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Web Design
          </span>
          <h2 className="section-title">
            Are you a startup brand, well established company, in the UK or
            worldwide? It doesn&apos;t matter. We work with a range of clients.
          </h2>
          <div style={{ margin: "24px 0" }}>
            <GooeyButton href="/about/">About Shape</GooeyButton>
          </div>
          <h3>Our Website Capabilities</h3>
          <div className="faq-list" style={{ marginTop: 16 }}>
            {CAPABILITIES.map((c) => (
              <div key={c.title} className="faq-item">
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${CDN}/images/Projects/Releve/releve-front.jpeg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625559861&s=3eacd8cd6407c69587a8fa7c0cbefb0a`}
            alt="Releve front"
            loading="lazy"
            style={{ width: "100%", maxWidth: 900, borderRadius: 24, marginTop: 32 }}
          />
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">We&apos;re the real sh*t</h2>
          <p className="section-sub">
            We know it&apos;s hard for brands to setup an online experience,
            and budgets can be tight.
          </p>
          <p>
            We like to help new brands grow and work in a long-term
            relationship.
          </p>
          <p>
            We also have experience designing, building, testing, and launching
            websites for large global organisations. We can be an extension of
            your in-house marketing team. Take advantage of our expert team to
            be your complete digital arm.
          </p>
          <p>Here since 2010</p>
          <p>Craft CMS Verified Partner</p>
          <div style={{ marginTop: 24 }}>
            <GooeyButton href="/contact/">Schedule a call with our team</GooeyButton>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${CDN}/images/India-2022/Individuals-Black-Wall/Shape-April-2022-HR-154.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143162&s=9ba6e4d7f39dd534a5bbe95cd6672cd9`}
            alt="Shape April 2022 HR 154"
            loading="lazy"
            style={{ width: "100%", maxWidth: 900, borderRadius: 24, marginTop: 32 }}
          />
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">
            We approach every project with a clear vision.
          </h2>
          <p>
            We like to remove the &apos;waffle&apos; and design beautiful, easy
            to use websites that are functional.
          </p>
          <p>
            We don&apos;t *just* build pretty websites. Here at MadeByShape, we
            understand all aspects of a successful site, from design through
            web development and testing, to SEO and Hosting. We tailor our
            service to the client and the project requirements.
          </p>
          <div style={{ marginTop: 24 }}>
            <GooeyButton href="/project-planner/">Start a project today</GooeyButton>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-48.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143449&s=140822e688c006ab145e4d32aa5097a5`}
            alt="Shape April 2022 HR 48"
            loading="lazy"
            style={{ width: "100%", maxWidth: 900, borderRadius: 24, marginTop: 32 }}
          />
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">
            We handle every project in-house, we don&apos;t outsource.
          </h2>
          <p>
            We&apos;re a strong team of 16, we know how much work we can take
            on, and we let clients know if there will be a delay. Every website
            project we take on is produced in-house, with no outsourcing
            involved. If we feel we&apos;re not the right fit for your project,
            we will use our digital industry experience to recommend a suitable
            agency for you. Our team of brand designers, web designers, and
            content writers work together to give you the perfect solution.
          </p>
          <h2 className="section-title" style={{ marginTop: 48 }}>
            We use the latest technologies available to create timeless designs.
          </h2>
          <h3 style={{ marginTop: 48 }}>What we can help you with</h3>
          <p className="section-sub">
            A team of web design experts that can help you design and build a
            website you&apos;re proud of
          </p>
          <div style={{ marginTop: 24 }}>
            <GooeyButton href="/contact/">Get in touch today</GooeyButton>
          </div>
        </div>
      </section>

      {/* Favourite projects carousel */}
      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Our favourite Web design Projects
          </span>
          <h2 className="section-title">Our favourite Web design Projects</h2>
          <div className="work-grid">
            <div className="work-col-left">
              {FAVOURITE_SLUGS.filter((_, i) => i % 2 === 0).map((slug) => {
                const p = WORK_PROJECTS.find((x) => x.slug === slug)!;
                return <WorkCard key={slug} project={p} />;
              })}
            </div>
            <div className="work-col-right">
              {FAVOURITE_SLUGS.filter((_, i) => i % 2 === 1).map((slug) => {
                const p = WORK_PROJECTS.find((x) => x.slug === slug)!;
                return <WorkCard key={slug} project={p} />;
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Video testimonials */}
      <section className="testimonial">
        <div className="container">
          <div className="testimonial-inner">
            <div className="testimonial-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={STONELETTERS_IMAGE} alt="Stoneletters" loading="lazy" />
            </div>
            <div>
              <p className="testimonial-quote">
                Shape created something better than I ever could have imagined
              </p>
              <div className="testimonial-author">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={HANNAH_PHOTO} alt="Hannah Wessel" loading="lazy" />
                <div>
                  <strong>Hannah Wessel</strong>
                  <span>Co-Founder, Stoneletters</span>
                </div>
              </div>
              <div style={{ marginTop: 28 }}>
                <GooeyButton href="/testimonials/">View all testimonials</GooeyButton>
              </div>
            </div>
          </div>
          <h3 style={{ marginTop: 48 }}>Video testimonials</h3>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 16 }}>
            {VIDEO_TESTIMONIALS.map((name) => (
              <div key={name} className="faq-item" style={{ flex: "1 1 160px" }}>
                <h3>▶ {name}</h3>
                <p>Video testimonial</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Written testimonials */}
      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Testimonials
          </span>
          <h2 className="section-title">Why our clients love Craft CMS</h2>
          <div style={{ marginBottom: 24 }}>
            <GooeyButton href="/contact/">Let&apos;s chat</GooeyButton>
          </div>
          <div className="faq-list">
            <div className="faq-item">
              <p>
                Our website just blows our competitors out the water. It&apos;s
                so much easier to navigate than before and is just a cut above
                the rest. If I went back in time I would definitely choose Shape
                again, I just wouldn&apos;t bother with anyone else. The team at
                Shape are very friendly, very responsive and they are great
                value for money.
              </p>
              <h3>Emily Schweitzer</h3>
              <p>Inside Out Contracts</p>
            </div>
            <div className="faq-item">
              <p>
                Our website smashes our competitors websites out the park.
                We&apos;ve had lots of comments about how good it is, how easy
                it is to navigate through and how beautiful it is. Benefits of
                working with Shape are that they really engross themselves in
                your brand &amp; put that across in your website.
              </p>
              <h3>Suzie Steel</h3>
              <p>The Plough</p>
            </div>
            <div className="faq-item">
              <p>
                If I went back in time I would definitely work with Shape
                again. Our website would stand up as being totally unique
                against all our competitors. Shape are so hip &amp; so different
                and their approach is so fresh. Andy really goes above and
                beyond with everything you ask him to do.
              </p>
              <h3>Rachel Bates</h3>
              <p>Rachel Bates</p>
            </div>
            <div className="faq-item">
              <p>
                I don&apos;t think I understood just how good a website could be
                until I saw the drafts from Shape. Shape have worked with
                massive companies like Blackberry, but they also make time for
                smaller local businesses as well and I think that is really
                good in a company. The team is young &amp; it&apos;s current, with
                unbelievable designs and they&apos;re nice guys as well.
              </p>
              <h3>Nicola Wellard</h3>
              <p>Silver Sixpence</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Shameful Plug
          </span>
          <h2 className="section-title">
            We work with start-up businesses through to global organisations.
          </h2>
          <div style={{ marginTop: 24 }}>
            <GooeyButton href="/contact/">Join them</GooeyButton>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> The answers to your questions.
          </span>
          <h2 className="section-title">The answers to your questions.</h2>
          <div style={{ marginBottom: 24 }}>
            <GooeyButton href="/contact/">Get in touch</GooeyButton>
          </div>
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

      {/* A little bit extra */}
      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> Still here?
          </span>
          <h2 className="section-title">Some bonus content</h2>
          <div className="blog-grid">
            {EXTRA_POSTS.map((post) => (
              <a key={post.slug} href={`/web-design-blog/${post.slug}/`} className="blog-card">
                {post.image ? (
                  <div className="blog-card-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="blog-card-photo" src={post.image} alt="" loading="eager" />
                  </div>
                ) : (
                  <div className="blog-thumb" />
                )}
                <div className="blog-card-body">
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <p style={{ marginTop: 12 }}><strong>{post.author}</strong></p>
                </div>
              </a>
            ))}
          </div>
          <div style={{ marginTop: 40 }}>
            <GooeyButton href="/web-design-blog/">View the blog</GooeyButton>
          </div>
        </div>
      </section>

      <WorkTogetherMarquee />

      <CtaBand />
    </>
  );
}
