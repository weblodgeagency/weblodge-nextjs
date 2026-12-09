// Job pages /careers/<slug>/ (R25, item 10; R26 item 10a–d) — rebuilt
// from fresh live HTML (madebyshape.co.uk/careers/<slug>/, 2026-12-09).
// Structure as on live: full-bleed photo hero (60vh | lg 70vh) with the
// pills + gooey white H2 in a white card OVERLAPPING the hero bottom
// (title block inside the hero, mb-16) and the dark "Tell me more about
// this role" pill in the bottom-right white notch box; two-column rich
// text — sticky left sidebar ("Join us!" card + Contents, rendered in
// React with live's buildToc slug algorithm) + content column with
// live's inline images interleaved and the "Our Studio in Manchester"
// block after the last section, plus the sticky Share rail; team panel,
// "Feel the atmosphere" gallery, team carousel, "Apply for this
// position" form, "Meet the Boss" (Andy), PhotoStrip + AI section.
// Shared sections come from CareersSections (same content as /careers,
// gallery + team carousel repeated x2 as on live); job copy + form
// fields come from data/careers-jobs.ts.
import { notFound } from "next/navigation";
import { ArrowIcon } from "../../components/GooeyButton";
import { CAREER_JOBS, CAREER_JOB_SLUGS, type JobLink } from "../../data/careers-jobs";
import {
  CareersStyles,
  TeamPanel,
  AtmosphereGallery,
  TeamCarouselSection,
  MeetTheBoss,
  CareersFooter,
  CareersScript,
} from "../CareersSections";
import JobApplicationForm from "../JobApplicationForm";

// "Join us!" card image (live, all 9 jobs): Chillout-Area HR-175.
const HERO_IMG =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Chillout-Area/Shape-April-2022-HR-175.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011832&s=32448010801530a479460f7764bf655f";

// Contents (TOC) heading slugs — live's buildToc algorithm
// (heading text, lower-cased, spaces to dashes, + 1-based index).
// Rendered in React (not built by script): the pre-existing React
// #418 hydration error makes React client-re-render job pages and
// wipes any DOM the parse-time inline script built, so the TOC list
// and heading ids must be part of React's own tree to survive.
// Live builds ids from innerHTML (so "&" becomes "&amp;"); the raw
// heading text is used here so each href matches its id exactly.
const tocSlug = (title: string, index: number) =>
  title
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
    .replace(/ /g, "-") +
  "-" +
  (index + 1);

const CHECK_PATH =
  "M447.9 142.5l-23.2 22L181 395.3l-22 20.8-22-20.8L23.2 287.6 0 265.6l44-46.5 23.2 22L159 328l221.7-210 23.2-22 44 46.5z";

// R32 (Worker C): inline links in job copy — live's rich-text links
// (Content Writer: SEO, Craft CMS, "what she's learnt…"). Each link
// is applied to its nth occurrence of the link text (link.occurrence,
// default 1): "SEO" occurs three times in the intro paragraph and
// live links only the third ("If you know nothing about SEO"). Hrefs
// are live's exact hrefs, target _blank like live; rel is passed
// through when live sets one (the Ella link carries
// rel="noreferrer noopener", the other two carry none).
// R33 (Worker B): link.target — null means live sets NO target
// (Project Manager's "our studio" link has neither target nor rel),
// so the attribute is omitted; otherwise target defaults to _blank.
function renderJobText(text: string, links?: JobLink[]) {
  if (!links || links.length === 0) return text;
  const out: React.ReactNode[] = [];
  let rest = text;
  let key = 0;
  for (const link of links) {
    let idx = -1;
    let from = 0;
    const n = link.occurrence ?? 1;
    for (let k = 0; k < n; k++) {
      idx = rest.indexOf(link.text, from);
      if (idx === -1) break;
      from = idx + link.text.length;
    }
    if (idx === -1) continue;
    if (idx > 0) out.push(rest.slice(0, idx));
    out.push(
      <a key={key++} href={link.href} target={link.target === null ? undefined : link.target ?? "_blank"} rel={link.rel}>
        {link.text}
      </a>
    );
    rest = rest.slice(idx + link.text.length);
  }
  if (rest) out.push(rest);
  return <>{out}</>;
}

// Live corner-curve paths (white notch svg): the hero CTA box uses the
// 100x100 quarter-circle; the pills box uses the smaller variant.
const CORNER_PATH =
  "M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z";
const CORNER_PATH_SM =
  "M98.1 0h1.9v51.9h-1.9c0-27.6-22.4-50-50-50V0h50z";
// Map pin (studio card) + share icons, as on live.
const PIN_PATH =
  "M192 512s192-208 192-320C384 86 298 0 192 0S0 86 0 192c0 112 192 320 192 320zm0-384a64 64 0 110 128 64 64 0 110-128z";
const LINKEDIN_PATH =
  "M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z";
const X_PATH =
  "M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8l164.9-188.5L26.8 48h145.6l100.5 132.9L389.2 48zm-24.8 373.8h39.1L151.1 88h-42l255.3 333.8z";
const FACEBOOK_PATH =
  "M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z";
const LINK_PATH =
  "M580.2 267.3c56.2-56.2 56.2-147.4 0-203.6s-147.4-56.3-203.6 0L365.3 75l45.3 45.3 11.3-11.3c31.2-31.2 81.9-31.2 113.1 0s31.2 81.9 0 113.1L421.8 335.2c-31.2 31.2-81.9 31.2-113.1 0-25.6-25.6-30.3-64.3-13.8-94.6 1.8-3.4 3.9-6.7 6.3-9.8L250 192.4c-4.3 5.7-8.1 11.6-11.4 17.8-29.5 54.6-21.3 124.2 24.9 170.3 56.2 56.2 147.4 56.2 203.6 0l113.1-113.2zM59.8 244.7c-56.2 56.2-56.2 147.4 0 203.6s147.4 56.2 203.6 0l11.3-11.3-45.3-45.3-11.3 11.3c-31.2 31.2-81.9 31.2-113.1 0s-31.2-81.9 0-113.1l113.2-113.1c31.2-31.2 81.9-31.2 113.1 0 25.6 25.6 30.3 64.3 13.8 94.6-1.8 3.4-3.9 6.7-6.3 9.8l51.2 38.4c4.3-5.7 8.1-11.6 11.4-17.8 29.5-54.6 21.3-124.2-24.9-170.3-56.2-56.2-147.4-56.2-203.6 0L59.8 244.7z";
// Round 39 (check 38, item 2): the "Join us!" card close-link X icon
// (live, all 9 jobs — viewBox 0 0 384 512, w-3 h-3). NOT the X_PATH
// social icon above; this is the Font Awesome "times" X live uses
// for the card's close link.
const JOIN_CLOSE_X_PATH =
  "M326.6 166.6l22.7-22.6L304 98.7l-22.6 22.6-89.4 89.4-89.4-89.4L80 98.7 34.7 144l22.6 22.6 89.4 89.4-89.3 89.4L34.7 368 80 413.3l22.6-22.6 89.4-89.4 89.4 89.4 22.6 22.6 45.3-45.3-22.6-22.6-89.4-89.4 89.4-89.4z";
const JOB_HERO: Record<string, { src: string; srcSet: string; alt: string }> = {
  "account-manager": {
    src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=518a63aaa057de5553f2b95a1f80be03",
    srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=1d4004cadc4401933ab6b1b36c78314d 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=9951b0b8bbe5854a119c58966641e6c1 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=266cbdc3d886a43fd6256b01537ecc5b 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=518a63aaa057de5553f2b95a1f80be03 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=2500&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=9c1dae22dffaf930d1bdac2e79c23a08 2500w",
    alt: "Shape April 2022 HR 183",
  },
  "content-strategist": {
    src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Chillout-Area/Shape-April-2022-HR-175.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011832&s=399b810e70aaf221e2c206c1e6275960",
    srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Chillout-Area/Shape-April-2022-HR-175.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011832&s=32448010801530a479460f7764bf655f 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Chillout-Area/Shape-April-2022-HR-175.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011832&s=c0fec9bc5a5e264c6519151656ff5db3 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Chillout-Area/Shape-April-2022-HR-175.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011832&s=4346c7da680f3f72b9fce39b31681ad9 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Chillout-Area/Shape-April-2022-HR-175.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011832&s=399b810e70aaf221e2c206c1e6275960 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Chillout-Area/Shape-April-2022-HR-175.jpg?w=2500&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011832&s=eab3f8ad7ee1cdd59293acb869fc5ab1 2500w",
    alt: "Shape April 2022 HR 175",
  },
  "content-writer": {
    src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-72.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011788&s=d9333c40a4030920b019916eeac25136",
    srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-72.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011788&s=c8c629d25e7b3321a472c39e40d63d8a 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-72.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011788&s=07ef37e8138797d8485a2beaa6d958c0 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-72.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011788&s=8206b278cfb8a31afa8e288b805a5d17 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-72.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011788&s=d9333c40a4030920b019916eeac25136 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-72.jpg?w=2500&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011788&s=951be3aa6462afc4a17a64fb7c8b4c06 2500w",
    alt: "Shape April 2022 HR 72",
  },
  "freelance-illustrators": {
    src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-96.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707313843&s=2283e32de1fbe0ae6f9c77deee615e2c",
    srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-96.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707313843&s=38e53360d5df3e20bb93301907b9385b 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-96.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707313843&s=e8c5ecaecec117f74799f6e60d15ca22 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-96.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707313843&s=e2b4a9a4b5bd44b1c32e9fb351966493 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-96.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707313843&s=2283e32de1fbe0ae6f9c77deee615e2c 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-96.jpg?w=2500&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707313843&s=8e0f5990cffced8f43a8a8d9e8c60aa6 2500w",
    alt: "Shape April 2022 HR 96",
  },
  "freelance-photographers": {
    src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-204.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011711&s=ad8e9d95bb6f83f5954c7943664e653f",
    srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-204.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011711&s=91407c70e950560795c76d21d0a0c1bc 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-204.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011711&s=f588870212814b56036fd08f48c8add9 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-204.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011711&s=ad68efe44816bdfa4775967ba8a156af 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-204.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011711&s=ad8e9d95bb6f83f5954c7943664e653f 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-204.jpg?w=2500&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011711&s=8672148804270cfb5ef80a10a2166719 2500w",
    alt: "Shape April 2022 HR 204",
  },
  "front-end-web-developer": {
    src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-195.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011997&s=0463a3f8b5fcac6807a91e8030b14cd1",
    srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-195.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011997&s=77efef0a6a2a982bc45ea0569f410a7d 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-195.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011997&s=81720a2ffed48ffa73f7867fadf9a37e 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-195.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011997&s=ea25f3dcdd3828774c8014358108ba07 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-195.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011997&s=0463a3f8b5fcac6807a91e8030b14cd1 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-195.jpg?w=2500&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011997&s=dd917bbaf36f51c07a661dbcc2224dd8 2500w",
    alt: "Shape April 2022 HR 195",
  },
  "project-manager": {
    src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-43.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011750&s=c709ef885dd1c1633f0f8770de4663f6",
    srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-43.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011750&s=e50f3c16f39ef43e19df17e383480602 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-43.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011750&s=87048ad319dd54e9c0c49bb5cbc75fbc 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-43.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011750&s=db96008c8aabf23f6b613710cb8b07d6 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-43.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011750&s=c709ef885dd1c1633f0f8770de4663f6 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-43.jpg?w=2500&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011750&s=4f4f83356726064783334112cf370e93 2500w",
    alt: "Shape April 2022 HR 43",
  },
  "web-developer": {
    src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-45.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011948&s=1d3cb1df03d13dff910702b91908404e",
    srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-45.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011948&s=01f1a1363e579fe5a60a4880176712f7 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-45.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011948&s=9d544b478718791cefe3b0177763285e 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-45.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011948&s=63bfb328628436cce158bd4f70b880d4 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-45.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011948&s=1d3cb1df03d13dff910702b91908404e 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-45.jpg?w=2500&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011948&s=8d1dfb7f77977cea1d052ae9ab66e570 2500w",
    alt: "Shape April 2022 HR 45",
  },
  "work-experience": {
    src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=b505da2503493d6289d727e04f655d4c",
    srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=41d502a38fda267c5ff0d1d2992d7ae7 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=3e348fb3e38213316830b00650ac0fc8 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=7f3c38e84cf5a0a60cbaf9cf751f2a53 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=b505da2503493d6289d727e04f655d4c 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=2500&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=1aa832a8f7df0adccf2320f7d55809cd 2500w",
    alt: "Shape April 2022 HR 98",
  },
};

// Pills, as on live: every job is Hybrid in Manchester; the first pill
// is Full Time except the two freelance roles and work experience.
const JOB_TYPE: Record<string, "Full Time" | "Part Time"> = {
  "account-manager": "Full Time",
  "content-strategist": "Full Time",
  "content-writer": "Full Time",
  "freelance-illustrators": "Part Time",
  "freelance-photographers": "Part Time",
  "front-end-web-developer": "Full Time",
  "project-manager": "Full Time",
  "web-developer": "Full Time",
  "work-experience": "Part Time",
};

// Numeric block anchors for the rich-text sections, in data order (the
// intro anchor is job.anchor; these are the section anchors), as on
// live — the "Tell me more" pill and the Contents links land on them.
const SECTION_ANCHORS: Record<string, string[]> = {
  "account-manager": ["435811", "282333", "282345", "282359"],
  "content-strategist": ["435757", "280580", "280591", "280605"],
  "content-writer": ["435707", "226923", "226938", "226937"],
  "freelance-illustrators": ["2276", "2281"],
  "freelance-photographers": ["2280", "2288"],
  "front-end-web-developer": ["435928", "407210", "435936", "435941"],
  "project-manager": ["2324", "2311", "2300", "2301"],
  "web-developer": ["435871", "308317", "435881", "435886"],
  "work-experience": ["2327", "2330", "2331"],
};

// Inline description images + studio block, per job (R26 item 10c) —
// extracted from fresh live HTML (madebyshape.co.uk/careers/<slug>/,
// 2026-12-09). src/srcSet are live's <source type=webp> set (q=80) +
// the w=320 img src; aspect is 66.5625% (2000x1333) on every image.
// Placement (live block order): intro image after the intro block;
// mid image after sections[mid.after]; studio block after the last section.
type JobInlineImg = { src: string; srcSet: string; alt: string };
const IMG_1: JobInlineImg = {
  src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-132.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334140&s=0789dcb32995621edf689df6af62859c",
  srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-132.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334140&s=0789dcb32995621edf689df6af62859c 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-132.jpg?w=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334140&s=abc657527a70a04170c90746e32b6505 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-132.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334140&s=502655a01647975cc2142026435a2b17 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-132.jpg?w=1000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334140&s=de22458e220eb2acf6ceb4da53a6e74f 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-132.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334140&s=c55a64acc47acf0cb0a360a69cb60e88 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-132.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334140&s=5a751470a10aded5225e1dd7d43d291d 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-132.jpg?w=2000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604334140&s=e3b977b2a6f7b161511880febd991ba8 2000w",
  alt: "Kirsty concentrating at her desk",
};
const IMG_2: JobInlineImg = {
  src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=2d9f0fd68ca6a9a99492b3005d07cf76",
  srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=2d9f0fd68ca6a9a99492b3005d07cf76 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=c9dbd5cf338632e6ba23a9feb355c024 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=181aa663617a63970137e2882a2aa16a 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=1000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=a96a5a8386f08dbe5398407b4e0cf99e 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=a57d0ba1db763ce08d7693ce77e04d91 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=8d3a06a605d1651610c2204bf84d85e0 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-106.jpg?w=2000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604312935&s=2b1ad8de8f3bb338fd175499c5e8eab5 2000w",
  alt: "Jason going through website wireframes at MadeByShape",
};
const IMG_3: JobInlineImg = {
  src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=0946d452ef61a73244f850d80a27f3e2",
  srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=0946d452ef61a73244f850d80a27f3e2 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=7a2f8644622299caab3b281e6fd8d8ee 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=d5c7502d030e73644ae304e4f21916a2 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=1000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=4cd1dd9684d8bd754e4542ddffd8125b 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=ff0124b0d24144bf053a91b04e705f47 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=dc9c64f2942311aee1171790d1727a8a 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-12.jpg?w=2000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706012481&s=f04c08812fc750f57898c0271fa09d1d 2000w",
  alt: "Shape April 2022 HR 12",
};
const IMG_4: JobInlineImg = {
  src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-28.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142733&s=58d2c456ffbd4fc386e16e93007aed76",
  srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-28.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142733&s=58d2c456ffbd4fc386e16e93007aed76 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-28.jpg?w=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142733&s=e4c53dd97b496a05dc57bb1d58653830 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-28.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142733&s=92879b146748b68458f76779b49255ee 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-28.jpg?w=1000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142733&s=eebb0406562a672bc43767f4ea567809 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-28.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142733&s=e6289e90579751724261ed1646948946 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-28.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142733&s=09a648076cd47da07491f92d5ab09f3d 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-28.jpg?w=2000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142733&s=fbd9f2a7f36b36a06a204e392a9ae459 2000w",
  alt: "Shape April 2022 HR 28",
};
const IMG_5: JobInlineImg = {
  src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=c390c69d75455c1517b4deb86512370b",
  srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=c390c69d75455c1517b4deb86512370b 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=8acc086d8344da4e54d2b8e92ae685c3 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=c34096f8abc142fde8a6895e02cb4078 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=1000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=1baa735a4e775549cce1026155a38696 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=31f1b06aef5918b07e59c6f25893a65c 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=4c005b64d03bd54dfa3481c179abfba5 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-222.jpg?w=2000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143511&s=9f0c62f01ba19007408c556805866e41 2000w",
  alt: "Shape April 2022 HR 222",
};
const IMG_6: JobInlineImg = {
  src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-14.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142698&s=497bfcc3045b3fed6356b2acc5dab29c",
  srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-14.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142698&s=497bfcc3045b3fed6356b2acc5dab29c 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-14.jpg?w=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142698&s=4ac7cfe2951b7d613515a9525dd8f423 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-14.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142698&s=52366025fb0b5537556458a1fe842408 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-14.jpg?w=1000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142698&s=863b94fdf634df9fcb0d502bf1b68775 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-14.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142698&s=504e97bbc2d4b2964eb955ccd20f8683 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-14.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142698&s=65375152d3984230c2a575300e53fe08 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/Empty-Studio/Shape-April-2022-HR-14.jpg?w=2000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651142698&s=33abb43aab84d9090c88f7ab3cede7a9 2000w",
  alt: "Shape April 2022 HR 14",
};
const IMG_7: JobInlineImg = {
  src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=09755cfbf304e391ea94298ab1f7924b",
  srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=09755cfbf304e391ea94298ab1f7924b 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=d41511d117026a80525bfb6a77c0e397 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=9951b0b8bbe5854a119c58966641e6c1 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=1000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=d8c10269f4423f714841f597f0c3458b 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=266cbdc3d886a43fd6256b01537ecc5b 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=518a63aaa057de5553f2b95a1f80be03 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-183.jpg?w=2000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011889&s=2a8b3287e865c147b3e5f8912d34d782 2000w",
  alt: "Shape April 2022 HR 183",
};
const IMG_8: JobInlineImg = {
  src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=734e42ec579a1bce70f94031475d7f28",
  srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=734e42ec579a1bce70f94031475d7f28 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=6c3b7230c1e7c45c7494dbc54ab08125 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=3e348fb3e38213316830b00650ac0fc8 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=1000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=a4a081c5ee4998737a3e4758a2829c44 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=7f3c38e84cf5a0a60cbaf9cf751f2a53 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=b505da2503493d6289d727e04f655d4c 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-98.jpg?w=2000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706013023&s=5bbe3301403fe9dddc951a7c3e25b9d5 2000w",
  alt: "Shape April 2022 HR 98",
};
const IMG_9: JobInlineImg = {
  src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=59d6b12050d23cb2165ad9c0b5a77411",
  srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=59d6b12050d23cb2165ad9c0b5a77411 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=a8f7cddfcaa092310878a3b92eaa0f12 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=3e21c50b3ea3ad30d0dc850ecb7aec47 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=1000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=1ee3720138d512304f9c6984f789c6d8 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=ebae8af83760aab8a8d1fb5311426fed 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=4c524aa162e660be1b02b2e953cd8475 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-188.jpg?w=2000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143459&s=197d7885be3c524d7462c8893f0787b2 2000w",
  alt: "Shape April 2022 HR 188",
};
const IMG_10: JobInlineImg = {
  src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-167.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=60be84ff031307c0518148587554f78c",
  srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-167.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=60be84ff031307c0518148587554f78c 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-167.jpg?w=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=96abe19ec95486f209d6188d38f748ea 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-167.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=fce0c4099825b51bab1ec7c92d46a0c9 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-167.jpg?w=1000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=c33bb9ea2843f998ed223194f80cd16f 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-167.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=d557dce435e2d1fe5a509e338aad911b 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-167.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=41946f8232f0f61fe3773f0aba549101 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images-archive/Shape-2018-LR-167.jpg?w=2000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1597751687&s=680baa699d6db2d65841b0963e0e4bec 2000w",
  alt: "Shape 2018 Lr 167",
};
const IMG_11: JobInlineImg = {
  src: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-37.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706010514&s=a5abd685bfa799ee0389c4e8a9709ca6",
  srcSet: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-37.jpg?w=320&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706010514&s=a5abd685bfa799ee0389c4e8a9709ca6 320w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-37.jpg?w=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706010514&s=5ef159ccebdc51f9ca26a88856797e66 600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-37.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706010514&s=3ba601949efe720e09a9063bc298e898 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-37.jpg?w=1000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706010514&s=5d90e0268b8b763752f8a44cd656d9c9 1000w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-37.jpg?w=1200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706010514&s=ddc6fa86011876499ffa8997abe31030 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-37.jpg?w=1600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706010514&s=7c05dba132bdca210da9fe42fb524cfd 1600w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-37.jpg?w=2000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706010514&s=88527198e3cb0f247e202e7741d70297 2000w",
  alt: "Shape April 2022 HR 37",
};

const JOB_INLINE: Record<string, { intro?: { anchor: string; img: JobInlineImg }; mid?: { anchor: string; after: number; img: JobInlineImg }; studio: { anchor: string; img: JobInlineImg } }> = {
  "account-manager": { intro: { anchor: "282331", img: IMG_1 }, mid: { anchor: "282343", after: 1, img: IMG_2 }, studio: { anchor: "434811", img: IMG_3 } },
  "content-strategist": { intro: { anchor: "280930", img: IMG_2 }, mid: { anchor: "280589", after: 1, img: IMG_4 }, studio: { anchor: "434775", img: IMG_3 } },
  "content-writer": { mid: { anchor: "226936", after: 1, img: IMG_5 }, studio: { anchor: "434741", img: IMG_3 } },
  "freelance-illustrators": { intro: { anchor: "2275", img: IMG_6 }, studio: { anchor: "434672", img: IMG_3 } },
  "freelance-photographers": { mid: { anchor: "2287", after: 0, img: IMG_7 }, studio: { anchor: "434687", img: IMG_3 } },
  "front-end-web-developer": { mid: { anchor: "407208", after: 0, img: IMG_8 }, studio: { anchor: "434893", img: IMG_3 } },
  "project-manager": { mid: { anchor: "2325", after: 1, img: IMG_9 }, studio: { anchor: "434708", img: IMG_3 } },
  "web-developer": { mid: { anchor: "247048", after: 0, img: IMG_8 }, studio: { anchor: "434845", img: IMG_3 } },
  "work-experience": { mid: { anchor: "2328", after: 0, img: IMG_10 }, studio: { anchor: "434645", img: IMG_11 } },
};

// Live's dark gooey pill with the arrow, as on the job hero
// ("Tell me more about this role", arrow turned down), the "Join us!"
// card ("Apply for this role", arrow down) and the studio card
// ("Get Directions", arrow diagonal — pass down={false}). GooeyButton
// can't rotate its arrow, so this renders the same .gooey-btn.dark
// shape with the arrow turned down by default.
function DarkDownButton({
  href,
  children,
  down = true,
}: {
  href: string;
  children: React.ReactNode;
  down?: boolean;
}) {
  return (
    <a href={href} className="gooey-btn dark">
      <span className="gooey-pill">{children}</span>
      <span className="gooey-chip">
        <ArrowIcon style={down ? { transform: "rotate(90deg)" } : undefined} />
      </span>
    </a>
  );
}

// Inline description image (R26 item 10c): live's rounded image block
// inside the rich-text column (rounded-2xl | lg:rounded-3xl, 66.5625%
// aspect, lazy), preceded by its numeric block anchor like live.
function JobInlineImage({ img, anchor }: { img: JobInlineImg; anchor: string }) {
  return (
    <>
      <div id={anchor} />
      <div className="car-job-block">
        <div className="car-job-inline-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img.src} srcSet={img.srcSet} sizes="100vw" alt={img.alt} loading="lazy" />
        </div>
      </div>
    </>
  );
}

// "Our Studio in Manchester" block (R26 item 10c): live's image with
// white corner cutouts + lime caption card overlaid bottom-left on
// desktop, stacked below the image on mobile — after the last section.
function JobStudioBlock({ img, anchor }: { img: JobInlineImg; anchor: string }) {
  const card = (
    <>
      <div className="car-job-studio-h">Our Studio in Manchester</div>
      <div className="car-job-studio-row">
        <div className="car-job-studio-addr">
          <svg className="car-job-studio-pin" width="12" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
            <path d={PIN_PATH} />
          </svg>
          <p className="car-job-studio-addr-p">
            1 Gibfield Park Avenue, Atherton,
            <br />
            Manchester, M46 0SU
          </p>
        </div>
        <div className="car-job-studio-btn">
          <DarkDownButton href="https://maps.app.goo.gl/D1FTmHdoArgnpMEy8" down={false}>
            Get Directions
          </DarkDownButton>
        </div>
      </div>
    </>
  );
  return (
    <>
      <div id={anchor} />
      <div className="car-job-studio">
        <div className="car-job-studio-imgwrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img.src} srcSet={img.srcSet} sizes="100vw" alt={img.alt} loading="lazy" />
          <div className="car-job-studio-corner car-job-studio-corner-tl" aria-hidden="true">
            <svg className="car-job-studio-notch car-job-studio-notch-bl" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
              <path d={CORNER_PATH} />
            </svg>
            <svg className="car-job-studio-notch car-job-studio-notch-tr" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
              <path d={CORNER_PATH} />
            </svg>
          </div>
          <div className="car-job-studio-corner car-job-studio-corner-br" aria-hidden="true">
            <svg className="car-job-studio-notch car-job-studio-notch-tl" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
              <path d={CORNER_PATH} />
            </svg>
            <svg className="car-job-studio-notch car-job-studio-notch-br" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
              <path d={CORNER_PATH} />
            </svg>
          </div>
          <div className="car-job-studio-cap">
            <div className="car-job-studio-card">{card}</div>
          </div>
        </div>
        <div className="car-job-studio-capm">
          <div className="car-job-studio-card">{card}</div>
        </div>
      </div>
    </>
  );
}

export function generateStaticParams() {
  return CAREER_JOB_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = CAREER_JOBS[slug];
  return { title: job ? job.title : "Careers | MadeByShape" };
}

export default async function CareerJobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = CAREER_JOBS[slug];
  if (!job) notFound();
  const hero = JOB_HERO[slug];
  const title = job.hero.replace("We’re looking for a ", "");
  const sectionAnchors = SECTION_ANCHORS[slug] ?? [];
  const inline = JOB_INLINE[slug];
  // Share rail (R26 item 10c): live shares the live page URL with a
  // per-fetch ?token=…; the replica shares its own canonical URL
  // (no token — the token is a Craft preview token, not canonical).
  const role = job.title.replace(" | MadeByShape", "");
  const pageUrl = `https://saas.weblodge.agency/careers/${slug}/`;
  const shareLinkedIn = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(pageUrl)}&title=${encodeURIComponent(role)}`;
  const shareTwitter = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${role} - ${pageUrl}`)}`;
  const shareFacebook = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`;
  // Contents headings, in live's buildToc order: intro H2 first, then
  // each section H2 (team panel / atmosphere / form H2s are outside
  // the wrapper and are not in live's TOC either).
  const tocHeadings = [
    job.introHeading,
    ...job.sections.map((s) => s.heading),
  ];

  return (
    <>
      <CareersStyles />

      {/* Hero: full-bleed photo (60vh | lg 70vh), top gradient, the dark
          "Tell me more about this role" pill in the bottom-right white
          notch box, and — as on live — the pills + gooey white H2 in a
          white card OVERLAPPING the hero bottom: the title block is an
          in-flow flex child of the hero (mb-16), not a block below it.
          (R26 item 10a; R25 had it below the hero, heading y ~760+.)
          R26 item 10b: the hero photo is preloaded (imageSrcSet) and
          fetchPriority high with live's 2500x1667 dimensions, so it is
          discovered at first paint like live's — the plain eager img
          was still "pending" at first screenshot on the live replica. */}
      <section className="car-job-hero">
        <link rel="preload" as="image" imageSrcSet={hero.srcSet} imageSizes="100vw" />
        <div className="car-job-hero-grad" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero.src}
          srcSet={hero.srcSet}
          sizes="100vw"
          alt={hero.alt}
          loading="eager"
          fetchPriority="high"
          width={2500}
          height={1667}
          className="car-job-hero-img"
        />
        <div className="car-job-hero-cta">
          <svg className="car-job-hero-notch" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
            <path d={CORNER_PATH} />
          </svg>
          <DarkDownButton href={`#${job.anchor}`}>Tell me more about this role</DarkDownButton>
        </div>
        <div className="container-outer car-job-titlewrap">
          <div className="car-job-titlebox">
            <div className="car-job-pills">
              <div className="car-job-pills-tab" aria-hidden="true" />
              <div className="car-job-pills-inner">
                <span className="car-job-pill-item">{JOB_TYPE[slug]}</span>
                <span className="car-job-pill-dot" aria-hidden="true" />
                <span className="car-job-pill-item">Hybrid</span>
                <span className="car-job-pill-dot car-job-pill-dot-loc" aria-hidden="true" />
                <span className="car-job-pill-item car-job-pill-loc">Manchester</span>
              </div>
              <svg className="car-job-pills-notch" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
                <path d={CORNER_PATH_SM} />
              </svg>
            </div>
            <h2 className="car-job-h2">
              {/* R27 item 5b: live's hero H2 first span is "We're looking
                  for a &nbsp;&nbsp;" (regular space + 2 nbsp) on 8 jobs,
                  but "a&nbsp;&nbsp;" (no regular space) on
                  freelance-illustrators (fresh live HTML 2026-12-09, all
                  9 job pages). The replica had a&nbsp;&nbsp; on all 9;
                  the missing space is the double-space diff check 26
                  saw on the live headings. The string form is deliberate
                  — JSX would collapse the bare space before &nbsp;. */}
              <span className="car-job-h2-line" style={{ zIndex: 1 }}>
                We’re looking for a{slug === "freelance-illustrators" ? "\u00A0\u00A0" : " \u00A0\u00A0"}
                <br />
              </span>
              <span className="car-job-h2-line" style={{ zIndex: 0 }}>
                {title}&nbsp;&nbsp;<br />
              </span>
            </h2>
          </div>
        </div>
      </section>

      {/* Description: sticky sidebar ("Join us!" card + Contents) +
          content column, as on live. The Contents list and heading ids
          are rendered here in React (see tocSlug above) so they survive
          the #418 hydration re-render. */}
      <section className="car-job-body">
        <div className="container-outer">
          <div className="car-job-layout">
            <div className="car-job-side">
              <div className="car-job-sticky">
                <div className="car-job-join">
                  {/* Round 39 (check 38, item 2): live DOES have a close
                      link on the "Join us!" card — an UNNAMED <a href="#">
                      with only the X icon, first child of the card, before
                      the image (fresh live HTML, all 9 jobs, 2026-12-10).
                      Round 30 removed it on a wrong "0 dismiss" text
                      search — the link has no text at all, so that search
                      could never find it. Restored here with no text and
                      no accessible name, exactly like live; the click hides
                      the card (live's Alpine x-on:click.prevent=
                      "active = false"), wired in CareersScript via
                      [data-join-close]. */}
                  <a href="#" className="car-job-join-close" data-join-close>
                    <svg viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                      <path d={JOIN_CLOSE_X_PATH} />
                    </svg>
                  </a>
                  <div className="car-job-join-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={HERO_IMG} alt="Shape April 2022 HR 175" loading="lazy" />
                  </div>
                  <div className="car-job-join-text">
                    <div className="car-job-join-eyebrow">Join us!</div>
                    <h2 className="car-job-join-h">{job.label}</h2>
                    <DarkDownButton href="#423270">Apply for this role</DarkDownButton>
                  </div>
                </div>
                <div className="car-job-toc">
                  <div className="car-job-toc-label">Contents</div>
                  <div className="car-job-toc-list" data-toc-id={job.anchor}>
                    <ul>
                      {tocHeadings.map((heading, i) => (
                        <li key={i} className="car-job-toc-item">
                          <div className="car-job-toc-bar" aria-hidden="true" />
                          <a className="car-job-toc-link" href={`#${tocSlug(heading, i)}`}>
                            {heading}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="car-job-content">
              <div className="car-job-tocwrap" data-toc-wrapper={job.anchor}>
                <div id={job.anchor} />
                <div className="car-job-block">
                  <h2 id={tocSlug(job.introHeading, 0)} className="car-job-intro-h car-job-toc-anchor">{job.introHeading}</h2>
                  {job.introParas.map((p, i) => (
                    <p key={i} className="car-job-p">
                      {typeof p === "string" ? p : renderJobText(p.text, p.links)}
                    </p>
                  ))}
                </div>
                {/* R26 item 10c: inline image after the intro (live block
                    order — AM, CS, FI only). */}
                {inline.intro ? (
                  <JobInlineImage img={inline.intro.img} anchor={inline.intro.anchor} />
                ) : null}
                {job.sections.map((s, i) => (
                  <div key={i}>
                    <div id={sectionAnchors[i]} />
                    <div className="car-job-block">
                      <h2 id={tocSlug(s.heading, i + 1)} className="car-job-sec-h car-job-toc-anchor">{s.heading}</h2>
                      {s.blocks.map((b, j) =>
                        b.type === "item" ? (
                          <div key={j} style={{ width: "100%", marginBottom: 24 }}>
                            <div style={{ display: "flex", gap: 20 }}>
                              <div
                                aria-hidden="true"
                                style={{
                                  width: 20,
                                  height: 20,
                                  flexShrink: 0,
                                  marginTop: 1,
                                  borderRadius: 999,
                                  background: "var(--lime)",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                }}
                              >
                                <svg width="12" height="12" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                                  <path d={CHECK_PATH} />
                                </svg>
                              </div>
                              <div style={{ fontWeight: 300, lineHeight: 1.375 }}>{renderJobText(b.text, b.links)}</div>
                            </div>
                          </div>
                        ) : (
                          <p key={j} className="car-job-p">{renderJobText(b.text, b.links)}</p>
                        )
                      )}
                    </div>
                    {/* R26 item 10c: inline image after this section
                        (live block order — all jobs except FI). */}
                    {inline.mid && inline.mid.after === i ? (
                      <JobInlineImage img={inline.mid.img} anchor={inline.mid.anchor} />
                    ) : null}
                  </div>
                ))}
                {/* R26 item 10c: "Our Studio in Manchester" block after
                    the last section, on every job page. */}
                <JobStudioBlock img={inline.studio.img} anchor={inline.studio.anchor} />
              </div>
            </div>
            {/* R26 item 10c: sticky Share rail (live's third flex child
                of the row, hidden below lg). Popup + copy-link wiring
                is in CareersScript (post-hydration, like the TOC). */}
            <div className="car-job-share">
              <div className="car-job-share-sticky">
                <div className="car-job-share-label">Share</div>
                <div className="car-job-share-btns">
                  <a href={shareLinkedIn} target="_blank" rel="noopener noreferrer" className="car-job-share-btn" data-share-popup aria-label="Share on LinkedIn">
                    <span className="r18-sr-only">Share on LinkedIn</span>
                    <svg className="car-job-share-ic" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                      <path d={LINKEDIN_PATH} />
                    </svg>
                  </a>
                  <a href={shareTwitter} target="_blank" rel="noopener noreferrer" className="car-job-share-btn" data-share-popup aria-label="Share on Twitter">
                    <span className="r18-sr-only">Share on Twitter</span>
                    <svg className="car-job-share-ic" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
                      <path d={X_PATH} />
                    </svg>
                  </a>
                  <a href={shareFacebook} target="_blank" rel="noopener noreferrer" className="car-job-share-btn" data-share-popup aria-label="Share on Facebook">
                    <span className="r18-sr-only">Share on Facebook</span>
                    <svg className="car-job-share-ic" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
                      <path d={FACEBOOK_PATH} />
                    </svg>
                  </a>
                  <span className="car-job-share-copywrap">
                    <a href="#" className="car-job-share-btn" data-share-copy={pageUrl} aria-label="Share on Email">
                      <span className="r18-sr-only">Share on Email</span>
                      <svg className="car-job-share-ic" viewBox="0 0 640 512" fill="currentColor" aria-hidden="true">
                        <path d={LINK_PATH} />
                      </svg>
                    </a>
                    <span className="car-job-share-copied" data-share-copied>
                      Copied!
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TeamPanel />

      <AtmosphereGallery />

      <TeamCarouselSection />

      {/* Application form (live anchor id 423270). */}
      <section id="423270">
        <div className="container">
          <div style={{ fontWeight: 300, fontSize: 14, marginBottom: 8 }}>Think you fit the bill?</div>
          <h2 className="section-title" style={{ maxWidth: 560 }}>Apply for this position</h2>
          <div style={{ maxWidth: 960, marginTop: 32 }}>
            <JobApplicationForm fields={job.fields} jobSlug={slug} />
          </div>
        </div>
      </section>

      <MeetTheBoss />

      <CareersFooter />

      <CareersScript />
    </>
  );
}
