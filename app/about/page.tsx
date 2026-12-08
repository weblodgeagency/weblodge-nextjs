import type { CSSProperties } from "react";
import GooeyButton from "../components/GooeyButton";
import BlogCarousel from "../components/BlogCarousel";
import PhotoStrip from "../components/PhotoStrip";
import VideoPlayer from "../components/VideoPlayer";
import WorkationVideo from "./WorkationVideo";
import ReviewsCarousel from "./ReviewsCarousel";
import { TeamCarousel } from "../meet-the-team/page";
import { HOME_BLOG_POSTS, ANDY_SQUARE, ELLA_PHOTO, NATASIA_SQUARE } from "../data/site";
import { TEAM_MEMBERS, ABOUT_CAROUSEL_ORDER, AWARD_IMAGES, TEAM_QA_VIDEOS } from "../data/team";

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

// The five further "MadeByShape" links that follow the AI buttons on the
// live homepage (the live site's social links, in live order): LinkedIn,
// X/Twitter, GitHub, Instagram, Behance.
const AI_MADEBYSHAPE_LINKS = [
  { name: "MadeByShape", href: "https://www.linkedin.com/company/madebyshape/mycompany/" },
  { name: "MadeByShape", href: "https://twitter.com/madebyshape" },
  { name: "MadeByShape", href: "https://github.com/madebyshape/" },
  { name: "MadeByShape", href: "https://instagram.com/madebyshape" },
  { name: "MadeByShape", href: "https://www.behance.net/madebyshape" },
];

// About stats (live /about/: Swiper carousel of 4 slides, each an H3
// label + a big animated digit-roller number + a description paragraph).
// Numbers verified from the live page: Clients 250+, Referrals 55%,
// Male:Female ratio 56:44, Burritos consumed 189. Descriptions are the
// live ones, already present in the replica.
const ABOUT_STATS = [
  {
    label: "Clients",
    value: "250+",
    desc: "With over a decade of experience, Shape is an energetic, fresh and vibrant team offering creative talent and industry knowledge.",
  },
  {
    label: "Referrals",
    value: "55%",
    desc: "Over 55% of our projects are referrals from clients already with us. Our clients love to spread the love far and wide.",
  },
  {
    label: "Male:Female ratio",
    value: "56:44",
    desc: "In a male-dominated industry, we are proud to say we're striving for equal gender roles at Shape.",
  },
  {
    label: "Burritos consumed",
    value: "189",
    desc: "We're not lying. We love a burrito and know a good one when we try it. Our favourite spot is Panchos (not an ad, we wish)",
  },
];

// Digit-roller number, like the live site's Alpine countUp: every digit is
// a vertical 0–9 strip, every symbol a vertical strip of the live symbol
// set (: % . + , £ M B K); the strips sit on "0" until the stats scroll
// into view, when a small inline script flips data-inview and CSS
// translates each strip to its target character. data-value / aria-label
// carry the final number as plain text (the live HTML never contains
// "56:44" contiguously either — the digits are separate elements there).
const ROLLER_SYMBOLS = [":", "%", ".", "+", ",", "£", "M", "B", "K"];

function StatNumber({ value }: { value: string }) {
  return (
    <div
      className="about-stat-number"
      data-value={value}
      data-inview="false"
      role="img"
      aria-label={value}
    >
      {value.split("").map((ch, i) => {
        const isDigit = /[0-9]/.test(ch);
        const target = isDigit
          ? Number(ch)
          : ROLLER_SYMBOLS.indexOf(ch);
        const chars = isDigit
          ? ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
          : ROLLER_SYMBOLS;
        return (
          <span key={i} className="about-stat-digit" aria-hidden="true">
            <span
              className="about-stat-strip"
              style={
                {
                  "--digit": target,
                  transitionDelay: `${i * 70}ms`,
                } as CSSProperties
              }
            >
              {chars.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </span>
          </span>
        );
      })}
    </div>
  );
}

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

// Team carousel order: the live /about/ carousel's first visible set is
// Nick / Roxie / Kerry / "You" (ABOUT_CAROUSEL_ORDER, rotated from the
// live DOM order so the server HTML starts on Nick too).
const ABOUT_TEAM = ABOUT_CAROUSEL_ORDER.map(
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
          {/* Live /about/: lime gooey "Learn about us" button below the
              hero photo strip, linking to the #178 anchor at the start of
              the intro section (live: <a href="#178"
              class="...bg-primary-600...">Learn about us</a> with the
              buttonFilter gooey SVG filter — GooeyButton is the replica's
              lime pill + arrow chip). */}
          <div style={{ display: "flex", justifyContent: "center", marginTop: 32 }}>
            <GooeyButton href="#178">Learn about us</GooeyButton>
          </div>
        </div>
      </section>

      {/* Live /about/ anchor target for the "Learn about us" button:
          the live page has an empty <div id="178"></div> here, directly
          before the intro section. */}
      <div id="178" />

      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> About us
          </span>
          <h2 className="section-title">
            Expert web designers and web developers trained in the digital
            industry who offer a bespoke, professional and trustworthy service.
          </h2>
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
          {/* Live /about/ intro showreel: a PLAIN autoplay muted loop
              <video> (muted autoplay playsinline loop, controlslist
              "nodownload nofullscreen noremoteplayback", source
              shape-showreel-2024_looping-v3.mp4) — NO controls, NO "Play"
              link, NO timer. Same first-frame treatment as the homepage
              hero: the poster frame (/showreel-poster.jpg, the "BRINGING
              IDEAS TO LIFE" frame) is painted as the container background
              and the video stays hidden (data-ready="false") until its
              currentTime passes 0.9s, because the showreel's first ~1s is
              a blank beige field and its moov atom sits at the end of the
              24 MB file. The gate is a tiny inline script (this page is a
              server component with a metadata export, so it cannot use
              hooks): it only flips the data-ready attribute, which React
              does not manage, so hydration cannot undo it. */}
          <div
            className="hero-panel-video"
            style={{
              marginTop: 32,
              backgroundImage: "url(/showreel-poster.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <video
              id="about-intro-video"
              className="about-intro-video"
              data-ready="false"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/showreel-poster.jpg"
              controlsList="nodownload nofullscreen noremoteplayback"
            >
              <source
                src={`${SERVD}/videos/shape-showreel-2024_looping-v3.mp4`}
                type="video/mp4"
              />
            </video>
          </div>
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(){var v=document.getElementById('about-intro-video');if(!v)return;var check=function(){if(v.currentTime>0.9){v.setAttribute('data-ready','true');}};v.addEventListener('timeupdate',check);v.addEventListener('play',check);check();})();`,
            }}
          />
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
          {/* Team-profiles carousel, live /about/ order: the live card
              (fun photos under the portrait, portrait fades on hover,
              white chip with first name + role and LinkedIn control),
              looping with Previous / Next Slide buttons. The member list
              is rotated to start on Nick and the "You" card sits 4th, so
              the first visible set is Nick / Roxie / Kerry / "You", as on
              the live page — in the server HTML, not just after
              hydration. */}
          <div style={{ marginTop: 32 }}>
            <TeamCarousel members={ABOUT_TEAM} showYouCard youCardIndex={3} />
          </div>
          {/* Live /about/ stats: a carousel of 4 slides, each an H3 label
              + a big animated digit-roller number + a description
              paragraph (see ABOUT_STATS / StatNumber above). A small
              inline script flips data-inview when the stats scroll into
              view; CSS then rolls each digit strip to its target. */}
          <div className="faq-list about-stats" style={{ marginTop: 32 }}>
            {ABOUT_STATS.map((s) => (
              <div key={s.label} className="faq-item">
                <h3>{s.label}</h3>
                <StatNumber value={s.value} />
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(){var els=document.querySelectorAll('.about-stat-number');if(!els.length)return;var show=function(el){el.setAttribute('data-inview','true');};if(!('IntersectionObserver' in window)){els.forEach(show);return;}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target);}});},{threshold:0.25});els.forEach(function(el){io.observe(el);});})();`,
            }}
          />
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
          {/* Live /about "Shameful Plug" section has NO video here — just
              the H2 and the "Get in touch today" button (verified from the
              live HTML 2026-12-09). The inline showreel player that used
              to sit here added two "Toggle play/pause" links the live
              page does not have, so it was removed (round 11). */}
        </div>
      </section>

      {/* Reviews carousel */}
      <section>
        <div className="container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${CDN}/images/Google-Review-Badge-Alt-Black.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1730706291&s=ae6f561a5930b62e50456bae8387eb0b`}
            alt="Google Review Badge Alt Black"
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
          {/* Live /about: the workation video is a still image
              (4O2A8545.jpg) with a "Watch now" button that opens a Vimeo
              modal (822986690) — no inline iframe (verified from the live
              HTML 2026-12-09, round 11). */}
          <WorkationVideo />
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

      {/* NOTE (round 10): a "Work hard. Play harder." section with a single
          hardcoded workation card used to sit here. It is NOT on the live
          /about page — "Work hard" / "Play harder" occur 0 times in the
          live HTML, and the workation post already appears in the live
          "Latest from our studio" blog carousel below, as it does here.
          Deleted rather than "fixed": the section was invented copy. */}

      {/* Hear it from our team — live /about/: the eyebrow is "Hear it
          from our team" and the H2 is "Meet the people who will be working
          on your project"; each player has its live thumbnail, three
          "Toggle play/pause" toggles (VideoPlayer qaPlayer) and the
          question as an H2 below the video, as on the live page. */}
      <section>
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Hear it from our team
          </span>
          <h2 className="section-title">Meet the people who will be working on your project</h2>
          <div className="team-grid" style={{ marginTop: 32 }}>
            {TEAM_VIDEOS.map((v) => (
              <div key={v.q}>
                <VideoPlayer src={v.src} poster={v.thumb} portrait autoPlay={false} qaPlayer />
                <div style={{ position: "relative", marginTop: 32 }}>
                  <svg width="20" height="20" viewBox="0 0 17 11" fill="currentColor" aria-hidden="true" style={{ position: "absolute", top: 0, left: 0 }}>
                    <path d="M0 6.646C0 3.107 2.531 1.002 4.11.032c.2-.123.416.133.262.312A8.202 8.202 0 002.92 2.777 4.023 4.023 0 110 6.647zm8.955 0c0-3.539 2.531-5.644 4.11-6.613.2-.123.416.132.263.31a8.202 8.202 0 00-1.454 2.434 4.023 4.023 0 11-2.92 3.87z" />
                  </svg>
                  <h2 style={{ fontSize: 20, lineHeight: 1.3, fontWeight: 600, paddingLeft: 40, margin: 0 }}>{v.q}</h2>
                </div>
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
          <div className="ai-buttons" style={{ marginTop: 16 }}>
            {AI_MADEBYSHAPE_LINKS.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
