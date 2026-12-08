import CtaBand from "./components/CtaBand";
import GooeyButton from "./components/GooeyButton";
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

const AI_SOCIALS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/madebyshape/mycompany/",
    viewBox: "0 0 448 512",
    path: "M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z",
  },
  {
    name: "X",
    href: "https://twitter.com/madebyshape",
    viewBox: "0 0 512 512",
    path: "M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8l164.9-188.5L26.8 48h145.6l100.5 132.9L389.2 48zm-24.8 373.8h39.1L151.1 88h-42l255.3 333.8z",
  },
  {
    name: "GitHub",
    href: "https://github.com/madebyshape/",
    viewBox: "0 0 496 512",
    path: "M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/madebyshape",
    viewBox: "0 0 448 512",
    path: "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z",
  },
  {
    name: "Behance",
    href: "https://www.behance.net/madebyshape",
    viewBox: "0 0 576 512",
    path: "M232 237.2c31.8-15.2 48.4-38.2 48.4-74 0-70.6-52.6-87.8-113.3-87.8H0v354.4h171.8c64.4 0 124.9-30.9 124.9-102.9 0-44.5-21.1-77.4-64.7-89.7zM77.9 135.9H151c28.1 0 53.4 7.9 53.4 40.5 0 30.1-19.7 42.2-47.5 42.2h-79v-82.7zm83.3 233.7H77.9V272h84.9c34.3 0 56 14.3 56 50.6 0 35.8-25.9 47-57.6 47zm358.5-240.7H376V94h143.7v34.9zM576 305.2c0-75.9-44.4-139.2-124.9-139.2-78.2 0-131.3 58.8-131.3 135.8 0 79.9 50.3 134.7 131.3 134.7 61.3 0 101-27.6 120.1-86.3H509c-6.7 21.9-34.3 33.5-55.7 33.5-41.3 0-63-24.2-63-65.3h185.1c.3-4.2.6-8.7.6-13.2zM390.4 274c2.3-33.7 24.7-54.8 58.5-54.8 35.4 0 53.2 20.8 56.2 54.8H390.4z",
  },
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
          <div className="ai-socials">
            {AI_SOCIALS.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={`${s.name} — MadeByShape`}>
                <span className="sr-only">MadeByShape</span>
                <svg viewBox={s.viewBox} aria-hidden="true">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
