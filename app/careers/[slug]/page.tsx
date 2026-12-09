// Job pages /careers/<slug>/ (R25, item 10) — rebuilt from fresh live
// HTML (madebyshape.co.uk/careers/<slug>/, 2026-12-09). Structure as on
// live: full-bleed photo hero (60vh | lg 70vh) with the dark
// "Tell me more about this role" pill in the bottom-right white notch
// box; pills row ("Full Time/Part Time • Hybrid • Manchester") + gooey
// white H2 below the hero; two-column rich text — sticky left sidebar
// ("Join us!" card + Contents, rendered in React with live's buildToc
// slug algorithm) + content column; team panel, "Feel the atmosphere" gallery,
// team carousel, "Apply for this position" form, "Meet the Boss" (Andy),
// PhotoStrip + AI section. Shared sections come from CareersSections
// (same content as /careers, gallery + team carousel repeated x2 as on
// live); job copy + form fields come from data/careers-jobs.ts.
import { notFound } from "next/navigation";
import { ArrowIcon } from "../../components/GooeyButton";
import { CAREER_JOBS, CAREER_JOB_SLUGS } from "../../data/careers-jobs";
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

// Live corner-curve paths (white notch svg): the hero CTA box uses the
// 100x100 quarter-circle; the pills box uses the smaller variant.
const CORNER_PATH =
  "M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z";
const CORNER_PATH_SM =
  "M98.1 0h1.9v51.9h-1.9c0-27.6-22.4-50-50-50V0h50z";
const CLOSE_PATH =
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

// Live's dark gooey pill with the down (rotate-90) arrow, as on the job
// hero ("Tell me more about this role") and the "Join us!" card
// ("Apply for this role"). GooeyButton can't rotate its arrow, so this
// renders the same .gooey-btn.dark shape with the arrow turned down.
function DarkDownButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} className="gooey-btn dark">
      <span className="gooey-pill">{children}</span>
      <span className="gooey-chip">
        <ArrowIcon style={{ transform: "rotate(90deg)" }} />
      </span>
    </a>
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

      {/* Hero: full-bleed photo (60vh | lg 70vh), top gradient, and the
          dark "Tell me more about this role" pill in the bottom-right
          white notch box, as on live. */}
      <section className="car-job-hero">
        <div className="car-job-hero-grad" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero.src}
          srcSet={hero.srcSet}
          sizes="100vw"
          alt={hero.alt}
          loading="eager"
          className="car-job-hero-img"
        />
        <div className="car-job-hero-cta">
          <svg className="car-job-hero-notch" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
            <path d={CORNER_PATH} />
          </svg>
          <DarkDownButton href={`#${job.anchor}`}>Tell me more about this role</DarkDownButton>
        </div>
      </section>

      {/* Pills + gooey white H2 below the hero, as on live. */}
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
            <span className="car-job-h2-line" style={{ zIndex: 1 }}>
              We’re looking for a&nbsp;&nbsp;<br />
            </span>
            <span className="car-job-h2-line" style={{ zIndex: 0 }}>
              {title}&nbsp;&nbsp;<br />
            </span>
          </h2>
        </div>
      </div>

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
                  <a href="#" className="car-job-join-close" data-job-card-close aria-label="Dismiss">
                    <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                      <path d={CLOSE_PATH} />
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
                      {p}
                    </p>
                  ))}
                </div>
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
                              <div style={{ fontWeight: 300, lineHeight: 1.375 }}>{b.text}</div>
                            </div>
                          </div>
                        ) : (
                          <p key={j} className="car-job-p">{b.text}</p>
                        )
                      )}
                    </div>
                  </div>
                ))}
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
            <JobApplicationForm fields={job.fields} />
          </div>
        </div>
      </section>

      <MeetTheBoss />

      <CareersFooter />

      <CareersScript />
    </>
  );
}
