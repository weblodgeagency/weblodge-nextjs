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
  title: "404 - Page Not Found | MadeByShape",
  description: "Oh sh*t... this is embarrassing. Hmm, it looks like you're lost.",
};

export default function NotFound() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>404 - Oh Sh*t... this is embarrassing</h1>
          <p className="section-sub" style={{ marginTop: 24 }}>
            Hmm, it looks like you&rsquo;re lost. So here are some nice
            pictures of our studio.
          </p>
          <div style={{ marginTop: 24 }}>
            <GooeyButton href="/meet-the-team/">
              Learn more about our team
            </GooeyButton>
          </div>
        </div>
      </section>

      {/* Studio photos as a 4×2 grid of 8 distinct photos, as on the
          live 404 page, with the real live alt texts. */}
      <section>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 16,
              paddingBottom: 32,
            }}
          >
            {STUDIO_PHOTOS.map((photo) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                style={{
                  width: "100%",
                  aspectRatio: "1 / 1",
                  objectFit: "cover",
                  borderRadius: 24,
                }}
              />
            ))}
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
        </div>
      </section>

      <CtaBand />
    </>
  );
}
