import CtaBand from "../components/CtaBand";
import GooeyButton from "../components/GooeyButton";
import BlogCarousel from "../components/BlogCarousel";
import PhotoStrip from "../components/PhotoStrip";
import VideoPlayer from "../components/VideoPlayer";
import WorkTogetherMarquee from "../components/WorkTogetherMarquee";
import ReviewsCarousel from "./ReviewsCarousel";
import { HOME_BLOG_POSTS, ANDY_SQUARE, ELLA_PHOTO, NATASIA_SQUARE } from "../data/site";
import { TEAM_MEMBERS, ABOUT_TEAM_ORDER, AWARD_IMAGES, TEAM_QA_VIDEOS } from "../data/team";

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";
const SERVD = "https://servd-made-byshape.b-cdn.net/production/uploads";

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION)}` },
];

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

// Team carousel order, from the live /about/ page.
const ABOUT_TEAM = ABOUT_TEAM_ORDER.map(
  (slug) => TEAM_MEMBERS.find((m) => m.slug === slug)!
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
  { quote: "Having just launched our brand new website with MadeByShape, we've already received comments from inbound leads who have said how much they like our website. You can't get much better feedback then that! They're a great team to work with, and communication throughout was spot on.", name: "Jack Shepherd", company: "The Social Shepherd" },
  { quote: "A brilliant design studio that built my website from scratch. They are friendly and approachable, with lots of great ideas that help with the planning and improvement of any project. Highly recommend!", name: "Joe Wood", company: "Wiseup Networks" },
];

const TEAM_VIDEOS = TEAM_QA_VIDEOS;

const ABOUT_BLOG = [
  { slug: "our-culture-our-value-our-studio", title: "Our Culture, Our Value & Our Studio", excerpt: "In our own words, how important culture, values and studio environment is to us as a web design agency at MadeByShape", author: "Natasia", authorImg: NATASIA_SQUARE, readTime: "6 min read", image: HOME_BLOG_POSTS[1].image },
  { slug: "why-havent-we-upscaled-our-web-design-business", title: "Why haven’t we upscaled our web design business?", excerpt: "Co-Founder of MadeByShape, Andy Golpys, explains why we haven't turned our digital agency of 10 staff into 30.", author: "Andy", authorImg: ANDY_SQUARE, readTime: "10 min read", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-112.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312568&s=aebfb985f5cdf11a3507bf900a56376d" },
  { slug: "why-i-chose-to-work-for-a-small-design-agency", title: "Why I chose to work for a small design agency", excerpt: "The size of the business you work for should be well-considered when looking for a job in design. Here's why I chose to work for a small design agency...", author: "Ella", authorImg: ELLA_PHOTO, readTime: "3 min read", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Ella-Small-Agency.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652349998&s=9156e9d6dfa47dfa7725b32e830e6017" },
  { slug: "why-our-studio-just-outside-of-manchester-works-for-us", title: "Why our studio just outside of Manchester works for us", excerpt: "Hi, I'm Andy Golpys, Co-Founder here at MadeByShape. I started my web career 18 years ago as a freelancer, whilst at University. I produced w...", author: "Andy", authorImg: ANDY_SQUARE, readTime: "4 min read", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/web-design-manchester-21.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604416875&s=f0ddced4223436b85bc6fad2056f7dd3" },
  { slug: "joe-buckley-why-i-chose-shape", title: "Joe Buckley, why I chose Shape", excerpt: "I'm the newest addition to the team here at Shape, if you want to get to know me better, go and take a read of my profile. ...", author: "Joe", authorImg: `${CDN}/images/profile-images-2024/square/Joe-MadeByShape.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887835&s=ad103af45b338c8452657f4d1feccd0b`, readTime: "2 min read", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Joe-Buckley-Studio/Shape.-May-2022-HR-37.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1652341641&s=4e8597f5a100fd70b02e27b8e9106f9a" },
  { slug: "our-workation-to-whalley-via-airbnb", title: "Our workation to Whalley via Airbnb", excerpt: "We hired an Airbnb in Whalley for the whole team to work together, and it was fantastic. In this blog post I'll explain why we did it, how it...", author: "Andy", authorImg: ANDY_SQUARE, readTime: "8 min read", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/4O2A8466.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1683018512&s=7c5082a4258c86a5b06d2e46bd739387" },
  { slug: "celebrating-13-years-the-agency", title: "Celebrating 13 years: The Agency", excerpt: "We started MadeByShape in 2010. In this article we look back at how the Agency was created.", author: "Andy", authorImg: ANDY_SQUARE, readTime: "8 min read", image: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/blog/Celebrating-10-years-poem/celebrating-13-years-the-agency-thumb.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1684484293&s=16b00c41f1cfd01a217b5639e92f6b11" },
];

export const metadata = {
  title: "About Digital Agency Manchester | MadeByShape",
  description:
    "MadeByShape are a full service Creative and Digital Design Agency based in Manchester with an outstanding reputation for quality for Branding & Web Design",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero about-hero">
        <div className="container" style={{ textAlign: "center" }}>
          <span className="section-label" style={{ justifyContent: "center" }}>
            <span className="dot" /> About Digital Agency Manchester
          </span>
          <h1 style={{ textAlign: "center" }}>Good design makes life better.</h1>
          <div className="about-hero-arc">
            {HERO_PHOTOS.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt="" loading="lazy" className={`about-hero-photo about-hero-photo-${i}`} />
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
              preload="none"
              poster="/showreel-poster.jpg"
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
          {/* Team-profiles carousel, live /about/ order: portrait + the
              full set of fun photos cycling on hover, first name + role
              (as on the live page), LinkedIn + profile buttons. */}
          <style>{`
            .team-hover-stack { position: absolute; inset: 0; opacity: 0; transition: opacity 0.3s ease; }
            .team-card:hover .team-hover-stack { opacity: 1; }
            .team-hover-stack img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; border-radius: 0; }
            .team-card:hover .team-hover-stack img { animation-name: team-fun-cycle; animation-timing-function: linear; animation-iteration-count: infinite; }
            @keyframes team-fun-cycle { 0% { opacity: 0; } 8% { opacity: 1; } 20% { opacity: 1; } 28% { opacity: 0; } 100% { opacity: 0; } }
          `}</style>
          <div className="scroller" style={{ marginTop: 32 }}>
            {ABOUT_TEAM.map((m) => {
              const fun = m.hoverImages ?? (m.hover ? [m.hover] : []);
              return (
                <div key={m.slug} className="team-card" style={{ minWidth: 200, flex: "0 0 auto" }}>
                  <div className="team-media">
                    <a href={m.profile} aria-label={`${m.short}'s profile`} style={{ display: "block" }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={m.portrait} alt={m.name} loading="lazy" />
                      {fun.length > 0 && (
                        <span className="team-hover-stack" aria-hidden="true">
                          {fun.map((src, i) => (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              key={src}
                              src={src}
                              alt=""
                              loading="lazy"
                              style={{ animationDuration: `${fun.length}s`, animationDelay: `${i}s` }}
                            />
                          ))}
                        </span>
                      )}
                      <span className="team-card-btn" aria-hidden="true">+</span>
                    </a>
                    {m.linkedin && (
                      <a
                        href={m.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="team-card-linkedin"
                        aria-label={`${m.name} on LinkedIn`}
                      >
                        <svg width="14" height="14" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                          <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
                        </svg>
                      </a>
                    )}
                  </div>
                  <h3>
                    <a href={m.profile} style={{ textDecoration: "none", color: "inherit" }}>{m.short}</a>
                  </h3>
                  <p>{m.role}</p>
                </div>
              );
            })}
            <div className="team-card" style={{ minWidth: 200, flex: "0 0 auto" }}>
              <div className="team-media" style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "var(--panel)", aspectRatio: "3 / 4" }}>
                <a href="/careers/" aria-label="Want to work at Shape?" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", textDecoration: "none", color: "inherit" }}>
                  <span style={{ fontSize: 64 }}>+</span>
                </a>
              </div>
              <h3>
                <a href="/careers/" style={{ textDecoration: "none", color: "inherit" }}>You</a>
              </h3>
              <p>Want to work at Shape?</p>
            </div>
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
              <h3>Referrals</h3>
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
          {/* Showreel player with Play/Pause + sound controls, like the live
              "Shameful Plug" section, plus a "Play video" link. */}
          <div style={{ marginTop: 32, maxWidth: 900 }}>
            <VideoPlayer
              src={`${SERVD}/videos/shape-showreel-2024_looping-v3.mp4`}
              loop
            />
          </div>
          <div style={{ marginTop: 16 }}>
            <a href="/#showreel" className="text-link">
              Play video →
            </a>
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
          <ReviewsCarousel reviews={REVIEWS} />
        </div>
      </section>

      {/* Behind the scenes — our team workation */}
      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Behind the scenes
          </span>
          <h2 className="section-title">Our team workation</h2>
          <div style={{ position: "relative", paddingTop: "56.25%", maxWidth: 900, marginTop: 24 }}>
            <iframe
              src="https://player.vimeo.com/video/822986690"
              title="Our team workation"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0, borderRadius: 24 }}
            />
          </div>
          <p style={{ marginTop: 16 }}>Watch now</p>
          <div style={{ marginTop: 16 }}>
            <a
              className="btn btn-secondary"
              href="https://www.linkedin.com/in/andygolpys/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow Andy on LinkedIn
            </a>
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
          <p style={{ fontSize: 18, maxWidth: 900 }}>
            Meet the people who will be working on your project
          </p>
          <div className="team-grid" style={{ marginTop: 32 }}>
            {TEAM_VIDEOS.map((v) => (
              <div key={v.q} className="team-card">
                <h3>{v.q}</h3>
                <video src={v.src} controls playsInline preload="metadata" style={{ width: "100%", borderRadius: 12, marginTop: 12 }} />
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
              {[...AWARD_IMAGES, ...AWARD_IMAGES].map((a, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={a.src} alt={a.alt} loading="lazy" style={{ height: 120, width: "auto" }} />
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
          <BlogCarousel posts={ABOUT_BLOG} />
          <div style={{ marginTop: 40 }}>
            <GooeyButton href="/web-design-blog/">View the Blog</GooeyButton>
          </div>
        </div>
      </section>

      <WorkTogetherMarquee />

      <PhotoStrip />

      <section className="ai-section">
        <div className="container">
          <span className="ai-eyebrow">Don&apos;t believe the hype?</span>
          <h1>See what AI has to say about us</h1>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
