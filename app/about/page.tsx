import CtaBand from "../components/CtaBand";
import GooeyButton from "../components/GooeyButton";
import { HOME_BLOG_POSTS, ANDY_SQUARE, ELLA_PHOTO, NATASIA_SQUARE } from "../data/site";

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";
const SERVD = "https://servd-made-byshape.b-cdn.net/production/uploads";

const HERO_PHOTOS = [
  `${CDN}/images/India-2022/Empty-Studio/Shape-April-2022-HR-201.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142747&s=ac2c8013dee87f79b22c4e0c0aae7dab`,
  `${CDN}/images/India-2022/Empty-Studio/Shape-April-2022-HR-200.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142745&s=babedcc3fa45f9af1a08b9a9062682f7`,
  `${CDN}/images/India-2022/Chillout-Area/Shape-April-2022-HR-163.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142276&s=623a91582904eeaaa558600540e49349`,
  `${CDN}/images/India-2022/Empty-Studio/Shape-April-2022-HR-198.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142740&s=b277c4ce6152387dcd4771b708003cf7`,
  `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-208.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143487&s=19b949fe09dfe3e0161a0a345a83f057`,
  `${CDN}/images/MadeByShape-Studio/Shape-2018-LR-169_200119_175819.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604326504&s=bf17266e2762cabc752c1a107cfd715b`,
  `${CDN}/images/India-2022/Individuals-Black-Wall/Shape-April-2022-HR-101.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143071&s=3a162be72d42e6e50308ae56a152957e`,
  `${CDN}/images/India-2022/Chillout-Area/Shape-April-2022-HR-175.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011832&s=e19014f3eb901418311caf1ce06e12c5`,
  `${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-215.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143498&s=2b69f2b4d69766ef9557bfde462cb117`,
];

const AWARD_IMAGES = [
  "certificate-area-hm.png", "certificate-iet-mobile_excellence.png", "certificate-MadeByShape-jury.png",
  "cssda-special-kudos-MadeByShape.png", "THIS-IS-DIGITAL.png", "certificate-iet-hm.png",
  "certificate-shape-christmas-sotd.png", "cssda-ux-MadeByShape.png", "certificate-this-is-digital-hm.png",
  "certificate-three-little-words-mobile_excellence.png", "Made-By-Shape-site.png", "certificate-madebyshape-1-hm.png",
  "certificate-mysa-skincare-mobile_excellence.png", "certificate-riley-studio-hm.png", "cssda-ui-MadeByShape.png",
  "certificate-riley-studio-mobile_excellence.png", "certificate-boys-by-girls-hm.png", "certificate-njorun-active-hm.png",
  "certificate-co-co-mobile_excellence.png", "certificate-three-little-words-hm.png", "certificate-shape-design-studio-sotd.png",
  "certificate-hex-test-hm.png", "certificate-madebyshape-1-mobile_excellence.png", "certificate-alphabet-hm.png",
  "certificate-hex-test-mobile_excellence.png", "certificate-madebyshape-hm.png",
].map(
  (f) => `${CDN}/images/Awards/${f}?w=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5`
);

const REVIEWS: { quote: string; name?: string; company?: string }[] = [
  { quote: "I've been working with Andy and the MadeByShape team for around 12 months now. They've been nothing shy of perfect. The team completely designed and rebuilt my website using CraftCMS which has been such a positive change against my old website in WordPress. Can't recommend Shape enough", name: "Daniel Poll", company: "Noramble" },
  { quote: "MadeByShape was amazing to work with. They did the branding for my new athleisure shop in Toronto, Canada. They were extremely responsive and a pleasure to work with. I didn't have to give them too much direction and they completely nailed it.", name: "Gillian Medina", company: "Relevé Clothing" },
  { quote: "For anyone needing a team that can capture a brand's essence and translate it into an effective digital presence, Andy and the Shape team are a great choice. Their work speaks for itself – clear, effective, and true to Skew's brand.", name: "Oliver Dyer", company: "Skew Studios" },
  { quote: "MadeByShape have just completed a website design and build for me and it's been an absolute pleasure. The quality of work has been brilliant and communication has always been smooth. I honestly can't fault them! Our new website looks slick and works perfectly. I highly recommend Andy and his team.", name: "Fiona King", company: "Three Little Words" },
  { quote: "The whole process from development to launch to ongoing support is seamless. The team at Shape are super helpful and using Craft CMS is a joy after switching from WordPress. I highly recommend MadeByShape.", name: "John McChrystal", company: "Crystal Health" },
  { quote: "MadeByShape is the most professional, responsive, and knowledgeable web design agency I have ever worked with. Andy has a great vision in understanding first his customers' needs then directing them to the right answer. I would easily recommend MadeByShape. It is always a pleasure to work and collaborate with them.", name: "Papis Camara", company: "Papis4Business" },
  { quote: "Andy and the team have done a fantastic job of taking my initial brief and creating our brand design into reality which we are all super proud of! Very professional and theta definitely know what they are doing!", name: "Adam Sage", company: "MiChild Nurseries" },
  { quote: "Andy and the team are fantastic to work with. They are creative and responsive and are not afraid to question and challenge. We are still mid project but are extremely happy with their work so far. They are patient, give great advice and have a nice way of telling you when you need to rethink! Would hugely recommend them.", name: "Hayley Sampson", company: "Hayley Sampson" },
  { quote: "Having just launched our brand new website with MadeByShape, we've already received comments from inbound leads who have said how much they like our website. You can't get much better feedback then that! They're a great team to work with, and communication throughout was spot on." },
  { quote: "A brilliant design studio that built my website from scratch. They are friendly and approachable, with lots of great ideas that help with the planning and improvement of any project. Highly recommend!", name: "Joe Wood", company: "Wiseup Networks" },
];

const TEAM_VIDEOS = [
  { name: "Ellie", img: ELLA_PHOTO },
  { name: "Tom", img: `${CDN}/images/profile-images-2024/square/Tom-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887830&s=b9b07ff245678b32418698f430a32140` },
  { name: "Mike", img: `${CDN}/images/profile-images-2024/square/Mike-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887833&s=d52f022312aa117fc4d3d899b4b3b4ea` },
  { name: "Chris", img: `${SERVD}/images/profile-images-2024/square/Chris-MadeByShape.jpg` },
];

const ABOUT_BLOG = [
  { slug: "our-culture-our-value-our-studio", title: "Our Culture, Our Value & Our Studio", excerpt: "In our own words, how important culture, values and studio environment is to us as a web design agency at MadeByShape", author: "Natasia", authorImg: NATASIA_SQUARE, image: HOME_BLOG_POSTS[1].image },
  { slug: "why-havent-we-upscaled-our-web-design-business", title: "Why haven't we upscaled our web design agency?", excerpt: "Co-Founder of MadeByShape, Andy Golpys, explains why we haven't turned our digital agency of 10 staff into 30.", author: "Andy", authorImg: ANDY_SQUARE, image: HOME_BLOG_POSTS[2].image },
  { slug: "why-i-chose-to-work-for-a-small-design-agency", title: "Why I chose to work for a small design agency", excerpt: "The size of the business you work for should be well-considered when looking for a job in design. Here's why I chose to work for a small design agency...", author: "Ella", authorImg: ELLA_PHOTO, image: HOME_BLOG_POSTS[5].image },
  { slug: "why-our-studio-just-outside-of-manchester-works-for-us", title: "Why our studio just outside of Manchester works for us", excerpt: "Hi, I'm Andy Golpys, Co-Founder here at MadeByShape. I started my web career 18 years ago as a freelancer, whilst at University. I produced w...", author: "Andy", authorImg: ANDY_SQUARE, image: HOME_BLOG_POSTS[3].image },
  { slug: "joe-buckley-why-i-chose-shape", title: "Joe Buckley, why I chose Shape", excerpt: "I'm the newest addition to the team here at Shape, if you want to get to know me better, go and take a read of my profile. ...", author: "Joe", authorImg: `${CDN}/images/profile-images-2024/square/Joe-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887835&s=ad103af45b338c8452657f4d1feccd0b`, image: "" },
  { slug: "our-workation-to-whalley-via-airbnb", title: "Our workation to Whalley via Airbnb", excerpt: "We hired an Airbnb in Whalley for the whole team to work together, and it was fantastic. In this blog post I'll explain why we did it, how it...", author: "Andy", authorImg: ANDY_SQUARE, image: "" },
  { slug: "celebrating-13-years-the-agency", title: "Celebrating 13 years: The Agency", excerpt: "We started MadeByShape in 2010. In this article we look back at how the Agency was created.", author: "Andy", authorImg: ANDY_SQUARE, image: "" },
];

export const metadata = {
  title: "About Digital Agency Manchester | MadeByShape",
  description:
    "MadeByShape are a full service Creative and Digital Design Agency based in Manchester with an outstanding reputation for quality for Branding & Web Design",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> About Digital Agency Manchester
          </span>
          <h1>Good design makes life better.</h1>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
              gap: 12,
              marginTop: 32,
            }}
          >
            {HERO_PHOTOS.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt="" loading="lazy" style={{ width: "100%", borderRadius: 12 }} />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Learn about us
          </span>
          <h2 className="section-title">About us</h2>
          <p className="section-sub">
            Expert web designers and web developers trained in the digital
            industry who offer a bespoke, professional and trustworthy service.
          </p>
          <p>
            We are an Award-Winning <a href="/branding/">Branding</a> and Web
            Design Agency based in Manchester, UK specialising in{" "}
            <a href="/web-design/">Web Design</a>, Web Development,{" "}
            <a href="/ecommerce/">eCommerce</a> and{" "}
            <a href="/search-engine-optimisation-manchester/">Organic SEO</a>.
          </p>
          <p>
            With over a decade of experience, Shape is an energetic, fresh and
            vibrant team offering creative talent, industry knowledge and
            extremely high standards.
          </p>
          <p>
            We work with ambitious start-up businesses through to large global
            organisations such as Blackberry, NHS and L&apos;Occitane so we can
            tailor our services to suit your needs. Our preferred content
            management system of choice is{" "}
            <a href="/craft-cms/">Craft CMS</a>.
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

      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Our Team
          </span>
          <h2 className="section-title">Multiple personalities, No egos.</h2>
          <div style={{ marginTop: 24 }}>
            <GooeyButton href="/meet-the-team/">Meet the whole Team</GooeyButton>
          </div>
          <div className="faq-list" style={{ marginTop: 32 }}>
            <div className="faq-item">
              <h3>Clients</h3>
              <p>
                With over a decade of experience, Shape is an energetic, fresh
                and vibrant team offering creative talent and industry
                knowledge.
              </p>
            </div>
            <div className="faq-item">
              <h3>Referrals — 55%+</h3>
              <p>
                Over 55% of our projects are referrals from clients already
                with us. Our clients love to spread the love far and wide.
              </p>
            </div>
            <div className="faq-item">
              <h3>Male:Female ratio</h3>
              <p>
                In a male-dominated industry, we are proud to say we&apos;re
                striving for equal gender roles at Shape.
              </p>
            </div>
            <div className="faq-item">
              <h3>Burritos consumed</h3>
              <p>
                We&apos;re not lying. We love a burrito and know a good one when
                we try it. Our favourite spot is Panchos (not an ad, we wish)
              </p>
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
            <GooeyButton href="/contact/">Get in touch today</GooeyButton>
          </div>
        </div>
      </section>

      {/* Reviews carousel */}
      <section>
        <div className="container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${CDN}/images/Google-Review-Badge-Alt-Black.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730706291&s=ae6f561a5930b62e50456bae8387eb0b`}
            alt="Google Review Badge"
            loading="lazy"
            style={{ maxWidth: 220 }}
          />
          <h2 className="section-title" style={{ marginTop: 24 }}>
            People love us, and we love them
          </h2>
          <div style={{ marginBottom: 24 }}>
            <a className="text-link" href="https://www.google.com" target="_blank" rel="noopener noreferrer">
              Read more Reviews →
            </a>
          </div>
          <div
            style={{ display: "flex", overflowX: "auto", gap: 24, scrollSnapType: "x mandatory", paddingBottom: 8 }}
          >
            {REVIEWS.map((r, i) => (
              <div key={i} className="faq-item" style={{ flex: "0 0 min(420px, 85vw)", scrollSnapAlign: "start" }}>
                <p>&ldquo;{r.quote}&rdquo;</p>
                {r.name && (
                  <h3 style={{ marginTop: 16 }}>{r.name}</h3>
                )}
                {r.company && <p>{r.company}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work hard. Play harder. */}
      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Work hard. Play harder.
          </span>
          <h2 className="section-title">Work hard. Play harder.</h2>
          <a href="/web-design-blog/our-workation-to-whalley-via-airbnb/" className="blog-card" style={{ display: "block", maxWidth: 640 }}>
            <div className="blog-card-body">
              <h3>Our workation to Whalley via Airbnb</h3>
              <p>
                We hired an Airbnb in Whalley for the whole team to work
                together, and it was fantastic. In this blog post I&apos;ll
                explain why we did it, how it...
              </p>
              <p style={{ marginTop: 12 }}><strong>Andy</strong></p>
            </div>
          </a>
        </div>
      </section>

      {/* Hear it from our team */}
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

      {/* Culture */}
      <section>
        <div className="container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${CDN}/images/India-2022/People-in-Studio/Shape-April-2022-HR-48.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143449&s=140822e688c006ab145e4d32aa5097a5`}
            alt="Shape April 2022 HR 48"
            loading="lazy"
            style={{ width: "100%", maxWidth: 900, borderRadius: 24 }}
          />
          <span className="section-label" style={{ marginTop: 32 }}>
            <span className="dot" /> Our Culture
          </span>
          <h2 className="section-title">
            We&apos;ve created an environment where everyone feels comfortable
            and open, but we can have a laugh along the way
          </h2>
          <p>
            We produce good work for good people, and with the idea that staff
            and the client will be happy throughout the full process. This in
            return will bring more work our way, whether that&apos;s via
            recommendation or further work from that client.
          </p>
          <blockquote style={{ fontSize: 20, marginTop: 24 }}>
            &ldquo;My vision has always been to look after the clients we work
            with, but to also look after the staff just as much. That will get
            the best results for everyone.&rdquo;
          </blockquote>
          <div className="testimonial-author" style={{ marginTop: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${CDN}/images/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886233&s=ab1df0fc40d6b7fe24aef5df134baec9`}
              alt="Andy Golpys"
              loading="lazy"
              style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover" }}
            />
            <div>
              <strong>Andy Golpys</strong>
              <span>Co-Founder</span>
            </div>
          </div>
          <div style={{ marginTop: 24 }}>
            <GooeyButton href="/culture/">Learn about our culture</GooeyButton>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> We don&apos;t pay for awards
          </span>
          <h2 className="section-title">
            We win awards and get recognised for our work
          </h2>
          <div style={{ marginBottom: 24 }}>
            <GooeyButton href="/contact/">You could be next</GooeyButton>
          </div>
          <div className="logo-marquee">
            <div className="logo-marquee-track">
              {[...AWARD_IMAGES, ...AWARD_IMAGES].map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={src} alt="Award" loading="lazy" style={{ height: 120, width: "auto" }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog carousel */}
      <section>
        <div className="container" style={{ paddingBottom: 96 }}>
          <span className="section-label">
            <span className="dot" /> Blog
          </span>
          <h2 className="section-title">Latest from our studio</h2>
          <div className="blog-grid">
            {ABOUT_BLOG.map((post) => (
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
        </div>
      </section>

      <CtaBand />
    </>
  );
}
