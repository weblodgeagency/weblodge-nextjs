import GooeyButton from "./components/GooeyButton";
import ArchedHero from "./components/ArchedHero";
import PhotoStrip from "./components/PhotoStrip";

const CDN = "https://made-byshape.transforms.svdcdn.com/production/uploads";

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
];


// The 8 studio photos from the live 404 page, in live order, with the
// live alt texts verbatim (including the live "witreframes" typo).
// All 8 are rendered — ArchedHero fans the full set around the live
// 250vw circle and slowly spins it, so only the ~5-6 nearest the apex
// sit inside the window (see the ArchedHero note above).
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
  description: "Oh sh*t... this is embarrassing. Hmm, it looks like you’re lost.",
};

export default function NotFound() {
  return (
    <>
      {/* Live 404 hero (round 16, live fan): centred H1 (text-3xl |
          sm:text-5xl | md:text-6xl | xl:text-8xl | 4xl:text-9xl,
          leading-none) overlapping the top of the arched photo fan
          below. The live page fans all 8 studio photos around a huge
          circle (250vw desktop, 20vw photos, 12deg step, offset
          55deg) and slowly spins it -360deg over 300s, re-indexing
          every 10s — ArchedHero replicates that mechanism, so only
          the ~5-6 photos nearest the apex sit inside the 35vw window
          with white gaps between them. The "Hmm, it looks like
          you're lost." text + dark button sit overlaid at the bottom
          of the arch, centred, like the live page (live overlay:
          -bottom-0 | lg:bottom-20 | xl:-bottom-5 | 2xl:bottom-0) —
          with NO extra padding/margin below the window, so the button
          is visible immediately without scrolling at 1440px (round
          15's 64px padding + 80px margin pushed it to the very
          bottom edge of a 900px viewport). The H1 rules below use
          the .page-hero h1.notfound-h1 selector on purpose: the
          plain .notfound-h1 selector loses to .page-hero h1 on
          font-size and margin, which left the H1 at 86px with a
          24px gap instead of the live 96px overlapping the fan by
          56px. H1 separator is a HYPHEN: the fresh live 404 HTML
          (~/workspace/r16/404.html, 2026-12-09) reads "404 - Oh
          Sh*t..." (U+002D), not an en dash — do not change it.
          Button href stays /meet-the-team/: live links
          /meet-our-team/, but no such route exists in this replica
          (the team page is /meet-the-team/). Shared ArchedHero
          component (also used by /about/) replicates all of this. */}
      <style
        dangerouslySetInnerHTML={{
          __html:
            ".page-hero h1.notfound-h1{position:relative;z-index:30;text-align:center;line-height:1;margin-bottom:-40px;font-size:30px}@media(min-width:640px){.page-hero h1.notfound-h1{font-size:48px}}@media(min-width:768px){.page-hero h1.notfound-h1{font-size:60px}}@media(min-width:1024px){.page-hero h1.notfound-h1{margin-bottom:-56px}}@media(min-width:1280px){.page-hero h1.notfound-h1{font-size:96px}}@media(min-width:2560px){.page-hero h1.notfound-h1{font-size:128px}}",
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
        <ArchedHero
          photos={STUDIO_PHOTOS}
          overlay={
            <>
              {/* Round 15: margin "0 auto 24px" — the block must be
                  centred, not just its text: .page-hero p caps the
                  width at 720px, so margin-left: 0 left the whole
                  block (and its centred text) sitting left-of-centre,
                  half-hidden behind the fan's left photo. */}
              <p style={{ margin: "0 auto 24px" }}>
                Hmm, it looks like you&rsquo;re lost.
                <br />
                So here are some nice pictures of our studio.
              </p>
              <GooeyButton href="/meet-the-team/" dark>
                Learn more about our team
              </GooeyButton>
            </>
          }
        />
      </section>

      <PhotoStrip />

      <section className="ai-section">
        <div className="container">
          <span className="ai-eyebrow">Don't believe the hype?</span>
          <h1>See what AI has<br /> to say about us</h1>
          <div className="ai-buttons">
            {AI_LINKS.map((l) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.name}
              </a>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
