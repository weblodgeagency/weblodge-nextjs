import GooeyButton from "./components/GooeyButton";
import AiSocialLinks from "./components/AiSocialLinks";
import PhotoStrip from "./components/PhotoStrip";

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION)}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION)}` },
];


// The 8 studio photos from the live 404 page, in live order, with the
// live alt texts verbatim (including the live "witreframes" typo).
const STUDIO_PHOTOS: { src: string; alt: string }[] = [
  {
    src: `${CDN}/images/India-2022/Chillout-Area/Shape-April-2022-HR-175.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011832&s=e19014f3eb901418311caf1ce06e12c5`,
    alt: "Shape April 2022 HR 175",
  },
  {
    src: `${CDN}/images/India-2022/Chillout-Area/Shape-April-2022-HR-172.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142287&s=4196ca2021bff875272f702555baf784`,
    alt: "Shape April 2022 HR 172",
  },
  {
    src: `${CDN}/images/India-2022/Chillout-Area/Shape-April-2022-HR-169.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142285&s=857499a9acce9039cceaad972aa4fadb`,
    alt: "Shape April 2022 HR 169",
  },
  {
    src: `${CDN}/images/India-2022/Chillout-Area/Shape-April-2022-HR-162.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142274&s=590eb62456978914e587358745d769f1`,
    alt: "Shape April 2022 HR 162",
  },
  {
    src: `${CDN}/images/India-2022/Chillout-Area/Shape-April-2022-HR-159.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142270&s=c854dff43f772c6091acb80acf58b315`,
    alt: "Shape April 2022 HR 159",
  },
  {
    src: `${CDN}/images/MadeByShape-Studio/Shape-2018-LR-169_2022-03-21-100832_ltrm.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.4965&fp-y=0.6298&dm=1647857312&s=03c3d91ec7bd56f2802d06021c2975d4`,
    alt: "Shape 2018 LR 169",
  },
  {
    src: `${CDN}/images/MadeByShape-Studio/Shape-2018-LR-100.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604333633&s=fb0b558d7d9148fafaf7e55f1c94b07b`,
    alt: "Andy sketching ideas during a meeting",
  },
  {
    src: `${CDN}/images/MadeByShape-Studio/shape-office.jpg?w=400&h=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604318950&s=3e04e600820b3bd3e17280e5b751a71d`,
    alt: "The team go through some new website witreframes",
  },
];

export const metadata = {
  title: "Web Design Manchester | Web Design Agency | MadeByShape",
  description: "Oh sh*t... this is embarrassing. Hmm, it looks like you're lost.",
};

export default function NotFound() {
  return (
    <>
      {/* Live 404 hero: centred H1 (text-3xl | sm:text-5xl | md:text-6xl |
          xl:text-8xl | 4xl:text-9xl, leading-none) overlapping the top of
          the arched photo fan below. The 8 studio photos are NOT a grid:
          they fan out in an arch around a huge circle (mobile 350vw,
          tablet/desktop 250vw) — each photo rotated index*18-55deg about
          the circle's centre, and the whole circle slowly rotates (live:
          GSAP 150s, -360deg, infinite). The subtext + black button sit
          centred over the bottom of the arch, like the live page. */}
      <style
        dangerouslySetInnerHTML={{
          __html:
            ".notfound-h1{position:relative;z-index:30;text-align:center;line-height:1;margin-bottom:-40px;font-size:30px}@media(min-width:640px){.notfound-h1{font-size:48px}}@media(min-width:768px){.notfound-h1{font-size:60px}}@media(min-width:1024px){.notfound-h1{margin-bottom:-56px}}@media(min-width:1280px){.notfound-h1{font-size:96px}}@media(min-width:2560px){.notfound-h1{font-size:128px}}.arch-wrap{position:relative;overflow:hidden}.arch-window{position:relative;overflow:hidden;height:70vw;padding-top:20px}.arch-circle{position:relative;width:350vw;height:350vw;margin-left:-125vw;animation:arch-spin 150s linear infinite}.arch-photo{position:absolute;top:0;left:50%;height:50%;width:40vw;transform-origin:bottom left}.arch-photo img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:16px;display:block}@media(min-width:768px){.arch-window{height:65vw}.arch-circle{width:250vw;height:250vw;margin-left:-75vw}.arch-photo{width:25vw}}@media(min-width:1280px){.arch-window{height:35vw}.arch-photo{width:20vw}.arch-photo img{border-radius:24px}}@keyframes arch-spin{to{transform:rotate(-360deg)}}",
        }}
      />
      <section className="page-hero" style={{ paddingBottom: 0 }}>
        <div className="container">
          <h1 className="notfound-h1">
            404 - Oh Sh*t...
            <br />
            this is embarrassing
          </h1>
        </div>
        <div className="arch-wrap">
          <div className="arch-window">
            <div className="arch-circle">
              {STUDIO_PHOTOS.map((photo, i) => (
                <div
                  key={photo.src}
                  className="arch-photo"
                  style={{ transform: `rotate(${i * 18 - 55}deg) translateX(-50%)` }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              bottom: 0,
              width: "100%",
              textAlign: "center",
              padding: "0 16px 32px",
              zIndex: 30,
            }}
          >
            <p style={{ margin: "0 0 24px" }}>
              Hmm, it looks like you&rsquo;re lost.
              <br />
              So here are some nice pictures of our studio.
            </p>
            <GooeyButton href="/meet-the-team/" dark>
              Learn more about our team
            </GooeyButton>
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
          <AiSocialLinks />
        </div>
      </section>

    </>
  );
}
