"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import GooeyButton, { ArrowIcon, MeetArrowPair } from "./components/GooeyButton";
import WorkCard from "./components/WorkCard";
import PhotoStrip from "./components/PhotoStrip";
import WorkTogetherMarquee from "./components/WorkTogetherMarquee";
import VimeoModal from "./components/VimeoModal";
import { WORK_PROJECTS, HOME_WORK_SLUGS, SERVICES, HOME_BLOG_POSTS, ANDY_PHOTO, HANNAH_PHOTO } from "./data/site";
import { blogImageAlt, blogAvatarAlt } from "./data/blog-post-meta";

// Round 22 (Worker E — hero cycling): the showreel files are SELF-HOSTED
// faststart copies of live's exact files (same bytes of picture/sound,
// stream-copied with `ffmpeg -c copy -movflags +faststart`, so every frame
// is identical). Live serves them from BunnyCDN with the moov atom at the
// END of the file (desktop moov at byte 23,937,320 of 24,003,795), so a
// browser cannot play a single frame until it has fetched the file tail —
// on a slow/flaky session the hero never starts and sits on the static
// beige poster forever (check 21: "stayed on the beige showreel frame in
// every capture and never advanced", while live's cached/warm video
// cycled). The faststart copies put moov first, so playback starts as
// soon as the first bytes arrive, from the same origin as the page.
const SHOWREEL_DESKTOP = "/showreel-2024-looping.mp4";
const SHOWREEL_MOBILE = "/showreel-2024-portrait.mp4";

const CLIENT_LOGOS = Array.from({ length: 15 }, (_, i) => `/logos/client-${i}.svg`);

// Live "Like what you see?" tile (work grid, 3rd column, hidden below lg):
// "Contact us" GooeyButton + Google reviews badge linking to the live
// Google Maps place page. The badge is google-reviews-badge.png
// (400x108) — NOT the white footer badge (GOOGLE_BADGE_WHITE in data).
const GOOGLE_REVIEWS_BADGE =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/google-reviews-badge.png?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1702301485&s=a559fc5608bf902cd329da89be5a9b01";
const GOOGLE_MAPS_PLACE =
  "https://www.google.com/maps/place/MadeByShape/@53.5302612,-2.5068987,17z/data=!3m1!4b1!4m10!1m2!2m1!1sgoogle+madebyshape!3m6!1s0x487b07e652b96f39:0x5975dd3da8b8b001!8m2!3d53.530258!4d-2.50471!9m1!1b1";

// Live alt text for the five expertise service thumbnails (SERVICES in
// data/site.ts carries no alt field and is not editable from this file).
const SERVICE_ALTS: Record<string, string> = {
  "Brand Identity": "Bag",
  Websites: "1",
  SEO: "5",
  "Craft CMS": "Phone copy",
  Shopify: "Artboard 1 copy 11 2 2x",
};

const AI_QUESTION =
  "As a Marketing Director/Business Owner, I want to know what makes MadeByShape the best partner for reinventing our brand or scaling our Website and SEO, and why their approach consistently delivers professional results. Summarise the highlights from MadeByShape's website: https://madebyshape.co.uk";
const AI_LINKS = [
  { name: "OpenAI", href: `https://chat.openai.com/?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Google", href: `https://www.google.com/search?udm=50&aep=11&q=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
  { name: "Grok", href: `https://x.com/i/grok?text=${encodeURIComponent(AI_QUESTION).replaceAll("'", "%27")}` },
];

// R57 J: live testimonial image srcsets verbatim (fresh live probe
// 2026-12-11): feature src w=400 with 400/800/1200/1600w auto-format
// srcset sizes="100vw" (old replica: bare w=1600 src, no srcset —
// mobile face crop/zoom differed); Hannah chip 200w auto srcset.
const STONELETTERS_SRC = "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Stoneletters-testimonial-large-image.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1754560187&s=6a166900d0dee222f6efb9da324ed906";
const STONELETTERS_SRCSET = "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Stoneletters-testimonial-large-image.jpg?w=400&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1754560187&s=da65caa56954f900c4ba9e2890b02bd0 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Stoneletters-testimonial-large-image.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1754560187&s=44c573125beb69b24348507a151fa5d1 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Stoneletters-testimonial-large-image.jpg?w=1200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1754560187&s=ba706235e727653872c5cbed6088e0aa 1200w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Stoneletters-testimonial-large-image.jpg?w=1600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1754560187&s=4d746c0253d301e88d93af5b1217b867 1600w";
const HANNAH_SRCSET = "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Hannah-Wessel-Profile-image.jpg?w=200&h=200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706092693&s=840ca8eede6b2931a86f1ad63bb7e0a0 200w";

// R57 J: live home blog-card image markup verbatim (fresh live probe
// 2026-12-11): author avatar is a w=200 <picture> (webp source +
// auto-format img srcset, sizes="100vw"), card photo w=400 src with
// 400w/800w webp + auto srcsets, sizes="100vw". The old replica used
// bare w=400 author / w=800 photo srcs with no srcset. Signed URLs
// copied verbatim, keyed by post slug.
const HOME_BLOG_IMAGES: Record<string, { authorSrc: string; authorWebp: string; authorAuto: string; photoSrc: string; photoWebp: string; photoAuto: string }> = {
  "why-did-rise-at-seven-choose-madebyshape": {
    authorSrc: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    authorWebp: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f 200w",
    authorAuto: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=186a3ce2c2c7dd9479ba03c14cd293b4 200w",
    photoSrc: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/risexshape-team.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752042228&s=42432807df03247c57f26391725958b9",
    photoWebp: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/risexshape-team.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752042228&s=42432807df03247c57f26391725958b9 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/risexshape-team.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752042228&s=c11fd54554ab5b510f7d1512e6b88446 800w",
    photoAuto: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/risexshape-team.jpg?w=400&h=225&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752042228&s=6953f53a6f79385afeb939fbbdde7f2c 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Rise-x-Shape/risexshape-team.jpg?w=800&h=450&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1752042228&s=a9d712684dcb26a95c462032411f7290 800w",
  },
  "our-culture-our-value-our-studio": {
    authorSrc: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788",
    authorWebp: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a5a3a13d003684dc2756d9db436a4788 200w",
    authorAuto: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Natasia-MadeByShape.jpg?w=200&h=200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887831&s=a1d3888cd94d82bc9484b634af3db1ca 200w",
    photoSrc: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-94.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392524&s=606a767bd8af87c33b90c6ad1a8c3ecb",
    photoWebp: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-94.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392524&s=606a767bd8af87c33b90c6ad1a8c3ecb 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-94.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392524&s=4e92a49ab4b59c23bde2a3af3b4da237 800w",
    photoAuto: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-94.jpg?w=400&h=225&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392524&s=75a0f01886c1b5f32d33725b31f94e89 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-94.jpg?w=800&h=450&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604392524&s=e0d187142e1945e8a1c81a2e76618b64 800w",
  },
  "why-havent-we-upscaled-our-web-design-business": {
    authorSrc: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    authorWebp: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f 200w",
    authorAuto: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=186a3ce2c2c7dd9479ba03c14cd293b4 200w",
    photoSrc: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/shape-office.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604318950&s=93377d5dcd943c8f4e0820d73432cf32",
    photoWebp: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/shape-office.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604318950&s=93377d5dcd943c8f4e0820d73432cf32 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/shape-office.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604318950&s=20e4ba34ff9ff066f86bda5e20d8538c 800w",
    photoAuto: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/shape-office.jpg?w=400&h=225&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604318950&s=43fa1e5dc2e925590db7943a59dddf02 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/shape-office.jpg?w=800&h=450&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604318950&s=300b65d9e5f5fc382de35b7d98bbe69a 800w",
  },
  "why-our-studio-just-outside-of-manchester-works-for-us": {
    authorSrc: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    authorWebp: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f 200w",
    authorAuto: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=186a3ce2c2c7dd9479ba03c14cd293b4 200w",
    photoSrc: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-15.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484939&s=b45b7122df757dd67d34f2a5d58f0eb0",
    photoWebp: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-15.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484939&s=b45b7122df757dd67d34f2a5d58f0eb0 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-15.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484939&s=11dd8d8690ea9596b426127f54806bcb 800w",
    photoAuto: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-15.jpg?w=400&h=225&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484939&s=809e4fc4ed45ba03e12ae6cc3456be56 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/MadeByShape-Studio/Shape-2018-LR-15.jpg?w=800&h=450&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604484939&s=3dca5b60c2551a3ef3db23f8c1410064 800w",
  },
  "types-of-clients-we-want-to-work-with": {
    authorSrc: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f",
    authorWebp: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=ae4d9ca6a39b5c1b2fab75687820c86f 200w",
    authorAuto: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/profile-images-2024/square/Andy-MadeByShape.jpg?w=200&h=200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704887838&s=186a3ce2c2c7dd9479ba03c14cd293b4 200w",
    photoSrc: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Natasia/DSC08632-low.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136300&s=8a1159945451538d6187b9a8f23271cf",
    photoWebp: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Natasia/DSC08632-low.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136300&s=8a1159945451538d6187b9a8f23271cf 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Natasia/DSC08632-low.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136300&s=6757f2e5dd5e8b4fc3f98c8f03f72dbc 800w",
    photoAuto: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Natasia/DSC08632-low.jpg?w=400&h=225&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136300&s=f9121993c80ee5cb2695f823ff5a144f 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Natasia/DSC08632-low.jpg?w=800&h=450&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1625136300&s=68b51a280037af17b28bf9f5118dbf7c 800w",
  },
  "why-i-chose-to-work-for-a-small-design-agency": {
    authorSrc: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Ella-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=a42cb88c7f143d46b7fc7fa41b71ce4b",
    authorWebp: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Ella-MadeByShape.jpg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=a42cb88c7f143d46b7fc7fa41b71ce4b 200w",
    authorAuto: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Ella-MadeByShape.jpg?w=200&h=200&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1704886333&s=0c036c7406eb9a79bd9b4f886d7b5e1e 200w",
    photoSrc: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Cards-011.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604417189&s=2f808d5b99c405eb46f22df7ff99a450",
    photoWebp: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Cards-011.jpg?w=400&h=225&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604417189&s=2f808d5b99c405eb46f22df7ff99a450 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Cards-011.jpg?w=800&h=450&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604417189&s=be141550ee3ac65b0d581aac5c2128e2 800w",
    photoAuto: "https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Cards-011.jpg?w=400&h=225&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604417189&s=611a1218b3dc5704a67a1251d8d6c563 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/Shape-Cards-011.jpg?w=800&h=450&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1604417189&s=cc9bc91b955aaa54517f8828e6231011 800w",
  },
};

// R56 AI fix: provider icons, same four marks the project already renders
// on /about/ (app/about/page.tsx AI_ICONS, taken from the fresh live
// /about/ HTML in round 53) — the home pills previously rendered no icon
// at all. 24px at lg, 20px below (live: w-5 | lg:w-6).
const AI_ICONS: Record<string, ReactNode> = {
  OpenAI: (<svg width={24} height={24} viewBox="0 0 640 640" fill="currentColor" aria-hidden="true"><path d="M260.4 249.8L260.4 201.2C260.4 197.1 261.9 194 265.5 192L363.3 135.7C376.6 128 392.5 124.4 408.9 124.4C470.3 124.4 509.3 172 509.3 222.7C509.3 226.3 509.3 230.4 508.8 234.5L407.3 175.1C401.2 171.5 395 171.5 388.9 175.1L260.4 249.8zM488.7 439.2L488.7 323C488.7 315.8 485.6 310.7 479.5 307.1L351 232.4L393 208.3C396.6 206.3 399.7 206.3 403.2 208.3L501 264.7C529.2 281.1 548.1 315.9 548.1 349.7C548.1 388.6 525.1 424.5 488.7 439.3L488.7 439.3zM230.2 336.8L188.2 312.2C184.6 310.2 183.1 307.1 183.1 303L183.1 190.4C183.1 135.6 225.1 94.1 281.9 94.1C303.4 94.1 323.4 101.3 340.3 114.1L239.4 172.5C233.3 176.1 230.2 181.2 230.2 188.4L230.2 336.9L230.2 336.9zM320.6 389L260.4 355.2L260.4 283.5L320.6 249.7L380.8 283.5L380.8 355.2L320.6 389zM359.3 544.7C337.8 544.7 317.8 537.5 300.9 524.7L401.8 466.3C407.9 462.7 411 457.6 411 450.4L411 301.9L453.5 326.5C457.1 328.5 458.6 331.6 458.6 335.7L458.6 448.3C458.6 503.1 416.1 544.6 359.3 544.6L359.3 544.6zM237.8 430.5L140.1 374.2C111.9 357.8 93 323 93 289.2C93 249.8 116.6 214.4 152.9 199.6L152.9 316.3C152.9 323.5 156 328.6 162.1 332.2L290.1 406.4L248.1 430.5C244.5 432.5 241.4 432.5 237.9 430.5zM232.2 514.5C174.3 514.5 131.8 471 131.8 417.2C131.8 413.1 132.3 409 132.8 404.9L233.7 463.3C239.8 466.9 246 466.9 252.1 463.3L380.6 389.1L380.6 437.7C380.6 441.8 379.1 444.9 375.5 446.9L277.7 503.2C264.4 510.9 248.5 514.5 232.1 514.5L232.1 514.5zM359.2 575.4C421.2 575.4 472.9 531.4 484.6 473C541.9 458.1 578.8 404.4 578.8 349.6C578.8 313.8 563.4 278.9 535.8 253.9C538.4 243.1 539.9 232.4 539.9 221.6C539.9 148.4 480.5 93.6 411.9 93.6C398.1 93.6 384.8 95.6 371.5 100.3C348.5 77.8 316.7 63.4 281.9 63.4C219.9 63.4 168.2 107.4 156.5 165.8C99.2 180.6 62.3 234.4 62.3 289.2C62.3 325 77.7 359.9 105.3 384.9C102.7 395.7 101.2 406.4 101.2 417.2C101.2 490.4 160.6 545.2 229.2 545.2C243 545.2 256.3 543.2 269.6 538.5C292.6 561 324.4 575.4 359.2 575.4z" /></svg>),
  Claude: (<svg width={24} height={24} viewBox="0 0 640 640" fill="currentColor" aria-hidden="true"><path d="M164.4 404.5L265.1 348L266.8 343.1L265.1 340.4L260.2 340.4L243.4 339.4L185.9 337.8L136 335.7L87.7 333.1L75.5 330.5L64.1 315.5L65.3 308L75.5 301.1L90.2 302.4C109.1 303.7 136.1 305.5 171.2 308L206.4 310.1L258.6 315.5L266.9 315.5L268.1 312.1L265.3 310L263.1 307.9L212.8 273.8L158.4 237.8L129.9 217.1L114.5 206.6L106.7 196.8L103.3 175.3L117.3 159.9L136.1 161.2L140.9 162.5L159.9 177.2L200.6 208.7L253.7 247.8L261.5 254.3L264.6 252.1L265 250.5L261.5 244.7L232.6 192.5L201.8 139.4L188.1 117.4L184.5 104.2C183.2 98.8 182.3 94.2 182.3 88.7L198.2 67.1L207 64.3L228.2 67.1L237.1 74.9L250.3 105.1L271.7 152.6L304.9 217.2L314.6 236.4L319.8 254.2L321.7 259.6L325.1 259.6L325.1 256.5L327.8 220.1L332.8 175.4L337.7 117.9L339.4 101.7L347.4 82.3L363.3 71.8L375.7 77.7L385.9 92.4L384.5 101.9L378.4 141.4L366.5 203.3L358.7 244.8L363.2 244.8L368.4 239.6L389.4 211.8L424.6 167.7L440.1 150.2L458.2 130.9L469.8 121.7L491.8 121.7L508 145.8L500.7 170.7L478 199.4L459.2 223.8L432.2 260.1L415.4 289.1L417 291.4L421 291L481.9 278L514.8 272.1L554.1 265.4L571.9 273.7L573.8 282.1L566.8 299.3L524.8 309.7L475.6 319.5L402.3 336.8L401.4 337.5L402.4 338.8L435.4 341.9L449.5 342.7L484.1 342.7L548.5 347.5L565.3 358.6L575.4 372.2L573.7 382.6L547.8 395.8C532.3 392.1 493.4 382.9 431.2 368.1L403.2 361.1L399.3 361.1L399.3 363.4L422.6 386.2L465.3 424.8L518.8 474.6L521.5 486.9L514.6 496.6L507.3 495.6L460.3 460.2L442.2 444.3L401.1 409.7L398.4 409.7L398.4 413.3L407.9 427.2L457.9 502.4L460.5 525.4L456.9 532.9L443.9 537.4L429.7 534.8L400.4 493.7L370.2 447.4L345.8 405.9L342.8 407.6L328.4 562.4L321.7 570.3L306.2 576.2L293.2 566.4L286.3 550.5L293.2 519L301.5 477.9L308.2 445.2L314.3 404.6L317.9 391.1L317.7 390.2L314.7 390.6L284.1 432.6L237.6 495.5L200.8 534.9L192 538.4L176.7 530.5L178.1 516.4L186.6 503.8L237.5 439L268.2 398.8L288 375.6L287.9 372.2L286.7 372.2L151.4 460L127.3 463.1L116.9 453.4L118.2 437.5L123.1 432.3L163.8 404.3L163.7 404.4L163.7 404.5z" /></svg>),
  Google: (<svg width={24} height={24} viewBox="0 0 67 67" fill="currentColor" aria-hidden="true"><path d="M33.2 10.75c-.74 12.07-10.61 21.73-22.95 22.46v.08c12.34.73 22.21 10.39 22.96 22.46h.08c.75-12.07 10.62-21.73 22.96-22.46v-.08c-12.34-.73-22.21-10.39-22.96-22.46z" /></svg>),
  Grok: (<svg width={24} height={24} viewBox="0 0 67 67" fill="currentColor" aria-hidden="true"><path d="m27.94 39.4 15.74-11.6c.77-.57 1.87-.35 2.24.54A12.88 12.88 0 0 1 29.04 45.2l-5.35 2.47c7.67 5.23 16.99 3.94 22.8-1.88a17.5 17.5 0 0 0 4.72-16.55l.01.01c-1.94-8.32.48-11.64 5.43-18.45l.35-.48-6.51 6.5v-.02zM24.69 42.21c-5.51-5.25-4.56-13.37.14-18.05a13.2 13.2 0 0 1 14.14-2.8l5.33-2.46a17.75 17.75 0 0 0-22.85 1.9A17.8 17.8 0 0 0 17.58 40c2.02 4.88-1.28 8.34-4.61 11.83-1.18 1.24-2.37 2.48-3.32 3.79z" /></svg>),
};


// R57 H: client logo marquee rebuilt to live's Swiper behaviour.
// Pitch: 50vw below 640 (187.5px at 375, slidesPerView 2), 33.333vw
// at 640-767 (spv 3), 28.571vw at 768-1279 (spv 3.5), 23.438vw at
// 1280-1599 (93.75% wrapper / spv 4), 18.75vw at 1600+ (spv 5).
// Slide count matches live per width: 15 logos + clones each side
// (2 below 640 = 19 total, 4 at 640-1599 = 23, 5 at 1600+ = 25),
// order last-N / all 15 / first-N. Speed law: one pitch per 8s
// cycle with a segment pause (7.2s move + 0.8s pause, avg
// pitch/8 = 45px/s at 1536, 23.4px/s at 375). Dragging moves a
// continuous offset taken modulo the 15-logo loop, so there is no
// wrap jump; autoplay resumes from the dragged position. Edge
// blur/fade overlays copy live's .blur--left/--right (only >=1280).
// Logos are eager (not lazy) so they always paint; fill is #010202
// in the SVG assets. alt="" + aria-hidden clones match live's
// inline-SVG accessible-name equivalent.
function LogoMarquee() {
  const [clones, setClones] = useState(5);
  const trackRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ activeMs: 0, lastT: 0, dragOffset: 0, dragging: false, startX: 0, startOffset: 0, clones: 5 });
  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth;
      const n = w < 640 ? 2 : w < 1600 ? 4 : 5;
      stateRef.current.clones = n;
      setClones(n);
    };
    onResize();
    window.addEventListener("resize", onResize);
    let raf = 0;
    const tick = (t: number) => {
      const st = stateRef.current;
      const track = trackRef.current;
      if (st.lastT && !st.dragging) st.activeMs += Math.min(t - st.lastT, 100);
      st.lastT = t;
      if (track && track.firstElementChild) {
        const pitch = (track.firstElementChild as HTMLElement).getBoundingClientRect().width;
        if (pitch > 0) {
          const seg = Math.floor(st.activeMs / 8000);
          const frac = Math.min((st.activeMs % 8000) / 7200, 1);
          const pos = (seg + frac) * pitch + st.dragOffset;
          const total = pitch * 15;
          const wrapped = ((pos % total) + total) % total;
          track.style.transform = `translateX(${-(pitch * st.clones + wrapped)}px)`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);
  const slides = [
    ...CLIENT_LOGOS.slice(-clones).map((src) => ({ src, clone: true })),
    ...CLIENT_LOGOS.map((src) => ({ src, clone: false })),
    ...CLIENT_LOGOS.slice(0, clones).map((src) => ({ src, clone: true })),
  ];
  return (
    <div
      className="logo-marquee home-logo-marquee"
      onPointerDown={(e) => {
        const st = stateRef.current;
        st.dragging = true;
        st.startX = e.clientX;
        st.startOffset = st.dragOffset;
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const st = stateRef.current;
        if (st.dragging) st.dragOffset = st.startOffset + (st.startX - e.clientX);
      }}
      onPointerUp={() => { stateRef.current.dragging = false; }}
      onPointerCancel={() => { stateRef.current.dragging = false; }}
    >
      <style>{`
        .home-logo-marquee { position: relative; padding: 0; margin: 0 auto -20px; width: 100%; height: 80px; cursor: grab; touch-action: pan-y; }
        .home-logo-marquee:active { cursor: grabbing; }
        .home-logo-marquee .logo-marquee-track { gap: 0; align-items: stretch; animation: none; will-change: transform; }
        .home-logo-slide { flex: 0 0 50vw; display: flex; align-items: center; justify-content: center; padding: 20px 8px; box-sizing: border-box; }
        .home-logo-slide img { width: 128px; height: 40px; object-fit: contain; display: block; }
        .home-logo-marquee .blur { display: none; height: 100%; pointer-events: none; position: absolute; top: 0; width: 240px; z-index: 20; }
        .home-logo-marquee .blur--right { right: -40px; }
        .home-logo-marquee .blur--left { left: -40px; transform: rotate(180deg); }
        @media (min-width: 640px) { .home-logo-slide { flex-basis: 33.333vw; } }
        @media (min-width: 768px) { .home-logo-slide { flex-basis: 28.571vw; } }
        @media (min-width: 1024px) {
          .home-logo-marquee { height: 96px; }
          .home-logo-slide { padding: 20px 16px; }
          .home-logo-slide img { width: 144px; height: 56px; }
        }
        @media (min-width: 1280px) {
          .home-logo-marquee { width: 93.75%; }
          .home-logo-slide { flex-basis: 23.438vw; }
          .home-logo-marquee .blur { display: block; }
          .home-logo-marquee .blur div { position: absolute; top: 0; right: 0; bottom: 0; left: 0; z-index: var(--index); -webkit-mask: linear-gradient(90deg, transparent calc(var(--index) * 20%), #000 calc((var(--index) + 1) * 20%), #000 calc((var(--index) + 2) * 20%), transparent calc((var(--index) + 3) * 20%)); mask: linear-gradient(90deg, transparent calc(var(--index) * 20%), #000 calc((var(--index) + 1) * 20%), #000 calc((var(--index) + 2) * 20%), transparent calc((var(--index) + 3) * 20%)); -webkit-backdrop-filter: blur(calc(var(--index, 0) * 2px)); backdrop-filter: blur(calc(var(--index, 0) * 2px)); }
        }
        @media (min-width: 1600px) { .home-logo-slide { flex-basis: 18.75vw; } }
      `}</style>
      <div className="blur blur--left" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (<div key={i} style={{ "--index": i } as CSSProperties} />))}
      </div>
      <div className="blur blur--right" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (<div key={i} style={{ "--index": i } as CSSProperties} />))}
      </div>
      <div className="logo-marquee-track" ref={trackRef}>
        {slides.map((slide, i) => (
          <div key={`${slide.src}-${i}`} className="home-logo-slide" aria-hidden={slide.clone || undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.src} alt="" loading="eager" draggable={false} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [andyOpen, setAndyOpen] = useState(false);
  const [expertiseAndyOpen, setExpertiseAndyOpen] = useState(false);
  const [testimonialOpen, setTestimonialOpen] = useState(false);
  const blogTrackRef = useRef<HTMLDivElement>(null);
  // R54 F1c: live's Prev is disabled (opacity 0.3) at rest and enabled
  // after Next. Tracked from the track's own scroll position.
  const [blogAtStart, setBlogAtStart] = useState(true);
  const [blogAtEnd, setBlogAtEnd] = useState(false);
  // R56 L: the round-10 first-frame gate (video transparent until
  // currentTime > 0.9s, beige poster frame behind it) is removed —
  // live has no poster and no gate: flat #f5f5f5 while buffering, then
  // the video's own beige intro frames, exactly as live shows them.

  // Round 22 (Worker E — hero cycling): programmatic playback kick. The
  // <video> has muted+autoplay attributes and React does set the muted
  // property (verified in the render: muted=true, defaultMuted=true), so
  // autoplay itself is allowed — but the browser's own autoplay attempt
  // happens at parse time, before hydration, and if that attempt raced
  // the slow moov-at-end fetch it could be left paused at t=0 with
  // nothing retrying it. Belt and braces: force muted on the element and
  // call play() on mount, again when the video can play, and once more
  // after 2s if it is still paused. All attempts are no-ops once the
  // video is playing; a rejected promise is swallowed. The hero has no
  // pause control, so nothing here can fight the user.
  // R57 H: React hydration strips the pre-paint data-os attribute
  // from <html> (not in JSX); re-set it post-hydration so the scoop
  // OS switch persists. The inline script in layout.tsx covers
  // first paint, this covers everything after.
  useEffect(() => {
    try {
      const ua = navigator.userAgent || "";
      const plat =
        (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ||
        navigator.platform ||
        "";
      const win = /windows/i.test(plat) || /win32|win64|windows/i.test(ua);
      document.documentElement.setAttribute("data-os", win ? "windows" : "other");
    } catch {
      /* detection unavailable: non-Windows offset applies */
    }
  }, []);

  const heroVideoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = heroVideoRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    const kick = () => {
      if (v.paused) {
        const p = v.play();
        if (p) p.catch(() => {});
      }
    };
    kick();
    v.addEventListener("canplay", kick);
    const t = setTimeout(kick, 2000);
    return () => {
      v.removeEventListener("canplay", kick);
      clearTimeout(t);
    };
  }, []);

  // (The #showreel hash + "Watch our Showreel" open behaviour lives in
  // SiteNav, which owns the single always-mounted showreel modal.)

  // R56 AI fix — mouse parallax on the 6 strip photos (worker B: the
  // replica photos never moved; on live all 6 move with the cursor).
  // Measured live (1920x1000, settled): the cursor offset from the
  // viewport centre maps to a photo offset of (cursor px from centre)
  // x 0.01 left AND right / down, x 0.0075 up — worker R re-measured
  // the full curve live (x 60..1860): offset is exactly
  // 0.01 x (cursor x - centre) on both sides (-9.0 at x60, -7.6 at
  // x200, -4.8 at x480, +4.8 at x1440, +9.0 at x1860). Worker B's
  // -6.47 left reading was the outlier; the 8.17 left gain is gone.
  // i.e. at the probe points (200,500) -7.60px, (1720,500) +7.60px,
  // (960,120) -2.85px, (960,880) +3.80px, exact return to 0 at centre.
  // Even-index photos (HR 204 / 189 / 34) follow the cursor offset,
  // odd-index photos (HR 202 / 45 / 231) move opposite. Easing is fast
  // (~97% in 150ms, settled by 300ms): exponential smoothing with
  // tau 45ms. The offset is written to the CSS `translate` property of
  // each <img>, so computed `transform` stays `none` on the photos —
  // as on live, which moves the photo position, not a transform. No
  // scroll-in animation exists on either site, so none is added.
  const aiOverlayRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const overlay = aiOverlayRef.current;
    if (!overlay) return;
    const inner = overlay.closest(".photo-strip-inner");
    if (!inner) return;
    const imgs = Array.from(inner.querySelectorAll<HTMLElement>(".photo-strip-img"));
    if (imgs.length === 0) return;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let cx = 0;
    let cy = 0;
    let lastX = 0;
    let lastY = 0;
    let lastT = 0;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const tick = (t: number) => {
      // Real frame dt (clamped): the loop must converge on time even
      // when the browser throttles rAF (headless / background tab) —
      // a fixed 16.7ms step stalls for seconds at ~5fps.
      const dt = lastT ? Math.min(t - lastT, 100) : 16.7;
      lastT = t;
      // R57 J: live's law is a fixed gain on the pixel distance from
      // the viewport centre at EVERY width — dx = ±0.01*(mouseX-W/2),
      // dy = ±0.01*(mouseY-H/2), sign alternating per photo (F supp4:
      // 1536 left60 -7.08/q1 -3.84/q3 +3.84/right +7.08; 375 ±1.27;
      // dy +2.8 at +280px). The old fixed-amplitude normalisation
      // (9.6px at the edge) was 25% too strong at 1536 and ~5x at 375;
      // it only coincided with live at 1920.
      const tx = 0.01 * (mx - window.innerWidth / 2);
      const ty = 0.01 * (my - window.innerHeight / 2);
      // tau 45ms: ~96% of the way in 150ms, settled by 300ms (live).
      const k = 1 - Math.exp(-dt / 45);
      cx += (tx - cx) * k;
      cy += (ty - cy) * k;
      if (Math.abs(tx - cx) < 0.005) cx = tx;
      if (Math.abs(ty - cy) < 0.005) cy = ty;
      if (Math.abs(cx - lastX) >= 0.005 || Math.abs(cy - lastY) >= 0.005) {
        for (let i = 0; i < imgs.length; i++) {
          const dir = i % 2 === 0 ? 1 : -1;
          imgs[i].style.translate = `${(dir * cx).toFixed(2)}px ${(dir * cy).toFixed(2)}px`;
        }
        lastX = cx;
        lastY = cy;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const featured = HOME_WORK_SLUGS.map(
    (slug) => WORK_PROJECTS.find((p) => p.slug === slug)!
  );
  const [gary, sketch, nth, ymu] = featured;

  // R54 F1c: live's Next moves exactly ONE slide (528px at 1920), not
  // 0.8x viewport (~2.5 cards). R56: the card element is now the slide
  // itself (496px card + 16px padding each side = 528px pitch at 1920;
  // 464.4 + 32 = 496.4 at 1536), track gap 0, so step = card width.
  const scrollBlog = (dir: number) => {
    const el = blogTrackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".blog-slide");
    const step = card ? card.getBoundingClientRect().width : 528;
    // R57 J: step between live's snap positions (multiples of the
    // pitch, clamped to maxScroll), not a blind ±pitch scrollBy.
    // From the end clamp at 1920 (scrollLeft 1848, pitch 528) a
    // scrollBy(-528) lands at 1320 and mandatory snap pulled it to
    // 1056 — a 792px jump skipping live's 1584 stop (card x -968).
    // Live prev-from-end: -1232 -> -968 -> -440 -> 88 -> 616.
    const max = el.scrollWidth - el.clientWidth;
    const cur = el.scrollLeft;
    let target: number;
    if (dir > 0) {
      target = Math.min(max, (Math.floor(cur / step + 0.01) + 1) * step);
    } else {
      target = Math.max(0, (Math.ceil(cur / step - 0.01) - 1) * step);
      // From the end clamp the previous stop is the last pitch
      // multiple below max, which the formula above already gives
      // (1848 -> ceil(3.5-0.01)-1 = 3 -> 1584). Guard float dust:
      if (cur >= max - 1 && target >= max) target = Math.floor((max - 1) / step) * step;
    }
    el.scrollTo({ left: target, behavior: "smooth" });
  };

  return (
    <>
      {/* Round 21 (item 13 changed the header to a FIXED overlay, so
          round 20's +19px patch no longer applies): the live hero
          wrapper is `pt-20 | lg:pt-32 | xl:pt-40` (80/128/160px) with
          `pb-10 | lg:pb-16` (40/64px) below the video, and with the
          header out of flow the replica hero needs the same padding —
          80px base, 128px at >=1024px, 160px at >=1280px — so the hero
          video sits at y=160 at 1440x900 as on live (live-measured
          2026-12-09, 1920x1000: video y=160, h=882, bottom=1042;
          hero pb=64px, section bottom=1106). The "Hear from Andy"
          pill is NOT fixed by the padding alone: live's pill is a
          `sticky bottom-6 self-end` item in an absolute h-full
          container beside the video, so at scroll 0 it sticks 24px
          above the viewport bottom (live y=908 at 1920x1000) while
          the replica's absolute pill sat at y=950 — 42px lower.
          The .hero-pill-wrap rules below reproduce live's mechanism
          (see the hero markup). One trap: globals.css sets
          `html, body { overflow-x: hidden }`, and `overflow-x:hidden`
          on BODY traps `position:sticky` in Chrome — the pill stayed
          at its natural y=950 instead of sticking to y=908 (verified
          live in the local render: toggling either html or body to
          overflow-x:visible moves the pill to y=908). So this page
          also overrides `body{overflow-x:visible}`; `html` keeps
          overflow-x:hidden, so the viewport still clips horizontal
          overflow exactly as before (no horizontal scrollbar).
          The live testimonial image is 60vh tall (540px at a 900px
          viewport; 40vh at md), not 16:9. */}
      {/* Round 25 (Worker B — hero H1 first-ink x, check 24 item 3):
          live's hero card sits 16px LEFT of the replica's at every
          desktop width, and its eyebrow dot sits 24px RIGHT of the
          replica's — so a pixel scan of the hero read the replica's
          first ink at x=336 (the eyebrow dot, at the card edge) vs
          live's x=357 (the H1 "A", live's dot being at 360). Root cause
          (fresh live home.html, 2026-12-09): live's hero-copy is
          `absolute ... px-2 | lg:px-3 | xl:px-4 ... | lg:left-20 |
          xl:left-40` inside the OUTER container (px-2 | sm:px-6 |
          xl:px-12 | 2xl:px-20 | 3xl:px-40 | 4xl:px-60 — 160px at
          1920px), so live's card x = 160+160 = 320 and its content
          edge = 320+16 = 336, while the replica's .container already
          folds the inner 16px into its own padding (176px at 1920px)
          AND keeps the full left:160px — card x = 176+160 = 336,
          content edge 336 with no left padding. The H1 ink already
          matched (356 both, local Range measurement) because the two
          16px errors cancelled for the H1 — but the eyebrow dot and
          the card edge did not. Fix (page <style> overrides, same
          pattern as the section padding above): hero-copy left is
          live's left MINUS the inner padding the replica's .container
          already carries (68px at lg, 144px at xl+), and hero-copy
          gains live's own left padding (12px lg, 16px xl+), so card
          x = 320, content edge = 336 and H1 ink stays 356 at 1920px
          (208/224/244 at 1280px, 104/116/136 at 1024px — live's
          verbatim values at every desktop breakpoint). The eyebrow
          gains live's inner px-6 (24px at lg+, the `px-3 | lg:px-6`
          on live's eyebrow wrapper), so the dot lands at 360 and
          "Hiya" at 374, as on live. Eyebrow top padding 4px -> 0
          (bottom 4px -> 8px, block height unchanged so the H1 does
          not move): live's eyebrow has no top padding (only mt-px),
          and the replica's 4px put its first-ink y at 170 vs live's
          165. Below lg the layout is the replica's in-flow mobile
          hero, untouched. */}
      <style
        dangerouslySetInnerHTML={{
          __html:
            "section.hero#showreel{padding-top:80px;padding-bottom:40px}@media (min-width:1024px){section.hero#showreel{padding-top:128px;padding-bottom:64px}}@media (min-width:1280px){section.hero#showreel{padding-top:160px}}body{overflow-x:visible}.hero-pill-wrap{position:absolute;top:0;right:0;height:100%;display:flex;z-index:20;padding:16px;pointer-events:none}@media (min-width:1024px){.hero-pill-wrap{padding:24px}}.testimonial-img{height:60vh}@media (min-width:768px) and (max-width:1023px){.testimonial-img{height:40vh}}@media (min-width:1024px){.hero-copy{left:68px;padding:0 12px 0 12px}.hero-eyebrow{padding:0 24px}}@media (min-width:1280px){.hero-copy{left:160px;padding:0;background:transparent;border-radius:0}.hero h1{padding-top:53px;padding-bottom:1px}.hero-actions{margin-bottom:-12px}}",
        }}
      />
      {/* R56 P (responsive fix): home-scoped responsive overrides.
          Container: live's content edge is 16px at 375; a globals
          max-width:600px rule padded .container to 20px, pushing
          hero/statement/work/services/testimonial/sharing content
          to x20/w335 instead of x16/w343.
          Hero below 1280: live's copy is absolute over the video
          (video y80 at 375/768) as three white pieces — eyebrow,
          per-line H1 fragments (inline + clone + #goo, same as the
          >=1280 card), actions — with no "Meet the team" below lg.
          The replica stacked copy above the video. Cloned H1
          padding is font-compensated like the desktop card
          (59/7 at 36px, 56/4 at 60px vs live's 64/12) and line
          spans shift up 0.125em, as at >=1280.
          Section spacing: testimonial image sits flush under the
          services panel on live (no 96px top padding); blog has no
          top padding (ticker pb supplies the gap) and pb 80/128;
          the photo strip carries no top padding and pb 80/96/128,
          inner height uncapped (70vh = 716.8 at 768, was capped
          640). */}
      <style>{`
        @media (max-width: 639px) {
          section.hero#showreel .container, .statement .container, #work .container,
          .testimonial .container, .sharing .container,
          #services .expertise-inner .container { padding-left: 16px; padding-right: 16px; }
        }
        @media (max-width: 1023px) {
          #showreel .hero-panel-wrap { display: block; }
          #showreel .hero-copy { position: absolute; top: 0; left: -12px; width: fit-content; max-width: none; padding: 0 0 32px; background: transparent; border-radius: 0; }
          #showreel .hero-eyebrow { display: flex; width: fit-content; height: 37px; box-sizing: border-box; align-items: flex-start; font-size: 14px; line-height: 21px; margin: 0; padding: 2.5px 12px 0; }
          #showreel .hero-eyebrow .dot { margin-top: 7.5px; }
          #showreel .hero-h1-wrap { position: relative; line-height: 1; }
          #showreel.hero h1 { display: inline; box-decoration-break: clone; -webkit-box-decoration-break: clone; filter: url(#goo); padding-top: 59px; padding-bottom: 7px; }
          #showreel.hero h1 .h1-line { display: inline; position: relative; top: -0.125em; }
          #showreel.hero h1 br { display: inline; }
          #showreel .hero-actions { position: relative; margin-top: 10px; padding: 4px 12px 12px; gap: 0; border-radius: 0 0 12px 12px; align-items: center; }
          #showreel .hero-meet-group { display: none; }
          /* R57 H: side block/scoops below lg (live w-20 h-40 block,
             scoops at copy-relative -77/-35, top 159) and the actions
             scoops (right scoop top +3, bottom scoop lg:hidden). */
          #showreel .hero-side-block { display: block; position: absolute; left: -68px; top: 0; width: 80px; height: 160px; background: var(--surface); }
          #showreel .hero-side-scoop { display: block; position: absolute; top: 159px; width: 40px; height: 40px; fill: var(--surface); pointer-events: none; }
          #showreel .hero-side-scoop-l { left: -77px; }
          #showreel .hero-side-scoop-r { left: -35px; }
          #showreel .hero-h1-scoop, #showreel .hero-actions-scoop, #showreel .hero-actions-bottom-scoop { display: block; position: absolute; width: 40px; height: 40px; fill: var(--surface); pointer-events: none; }
          /* R57 H: live H1 scoop is w-9 h-9 (36px) below lg. */
          #showreel .hero-h1-scoop { width: 36px; height: 36px; top: -3px; right: 1px; transform: translate(100%, -36px); }
          #showreel .hero-actions-scoop { top: 3px; right: 1px; transform: translateX(100%); }
          #showreel .hero-actions-bottom-scoop { left: 11px; bottom: 1px; transform: translateY(100%); }
          /* R57 H: View pill was +5.5px wide at 375/768; same
             font-compensated padding as desktop (17.23px). */
          #showreel .hero-actions .gooey-pill { padding: 8px 17.23px; }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          #showreel.hero h1 { padding-top: 56px; padding-bottom: 4px; }
        }
        @media (min-width: 1024px) and (max-width: 1279px) {
          #showreel .hero-copy { background: transparent; border-radius: 0; padding-bottom: 32px; }
          #showreel .hero-eyebrow { height: 37px; box-sizing: border-box; margin: 0; padding: 1px 24px 0; }
          #showreel .hero-h1-wrap { position: relative; line-height: 1; }
          #showreel.hero h1 { display: inline; box-decoration-break: clone; -webkit-box-decoration-break: clone; filter: url(#goo); padding-top: 56px; padding-bottom: 4px; }
          #showreel.hero h1 .h1-line { display: inline; position: relative; top: -0.125em; }
          #showreel.hero h1 br { display: inline; }
          #showreel .hero-actions { position: relative; padding: 12px 30.46px 20px 20px; gap: 28px; border-radius: 0 0 16px 16px; align-items: center; }
          #showreel .hero-actions .gooey-pill { font-size: 16px; font-weight: 400; padding: 8px 17.23px; }
          #showreel .hero-actions .gooey-chip { width: 36px; height: 36px; }
          #showreel .hero-actions .text-link { font-weight: 400; line-height: 24px; display: inline-flex; align-items: center; white-space: nowrap; padding: 4px 8px 4px 0; }
          #showreel .hero-meet-group { display: inline-flex; align-items: center; }
          /* R57 H: side block/scoops at lg (live block 176x160 at
             copy-relative -156, scoops -69/-27 top 159). */
          #showreel .hero-side-block { display: block; position: absolute; left: -156px; top: 0; width: 176px; height: 160px; background: var(--surface); }
          #showreel .hero-side-scoop { display: block; position: absolute; top: 159px; width: 40px; height: 40px; fill: var(--surface); pointer-events: none; }
          #showreel .hero-side-scoop-l { left: -69px; }
          #showreel .hero-side-scoop-r { left: -27px; }
          #showreel .hero-h1-scoop, #showreel .hero-actions-scoop { display: block; position: absolute; width: 40px; height: 40px; fill: var(--surface); pointer-events: none; }
          #showreel .hero-h1-scoop { top: 1px; right: 1px; transform: translate(100%, -40px); }
          /* R57 H: live OS switch at lg: non-Windows lg:top-4 -mt-px
             = +15, Windows lg:top-3 -mt-px = +11. */
          #showreel .hero-actions-scoop { top: 15px; right: 1px; transform: translateX(100%); }
          html[data-os="windows"] #showreel .hero-actions-scoop { top: 11px; }
        }
        section.testimonial { padding-top: 0; padding-bottom: 80px; }
        @media (min-width: 1024px) { section.testimonial { padding-bottom: 96px; } }
        @media (min-width: 1450px) { section.testimonial { padding-bottom: 128px; } }
        #blog { padding-top: 0; padding-bottom: 80px; }
        @media (min-width: 1024px) { #blog { padding-bottom: 128px; } }
        .photo-strip { padding-top: 0; padding-bottom: 80px; }
        .photo-strip-inner { max-height: none; }
        @media (min-width: 1024px) { .photo-strip { padding-bottom: 96px; } }
        @media (min-width: 1450px) { .photo-strip { padding-bottom: 128px; } }
      `}</style>
      {/* ---------- HERO "HEAR FROM ANDY" MODAL ---------- */}
      {/* Live homepage modal 430895 (dispatched by the hero "Hear from
          Andy" pill): Vimeo 822986690. Vimeo titles that video "MadeByShape
          Airbnb Workation" — it opens on the aerial shot of the Whalley
          Airbnb house, which is what the live pill opens (round 13:
          verified against fresh live HTML + Vimeo oEmbed titles +
          thumbnails). The Stoneletters testimonial video is 743096229 and
          opens from the testimonial feature block below — NOT from this
          pill. Always mounted (hidden until opened) so its iframe is in
          the built HTML, as on the live homepage. Round 17: the modal
          sat right after its trigger section — on live all four
          homepage modals come before the AI section (home.html modal
          430895 ~line 895, AI section ~line 3379); rendering the three
          page modals after the AI section put their iframes in the AI
          section's region. Round 47 (item 5, fresh live home.html
          2026-12-10): live's modal iframe (90901) sits BEFORE its
          trigger pill ("Hear from Andy" 96647) and before the H1
          (99362), so the modal moved to before the hero section —
          iframe + controls before the trigger in the AX order, as on
          live. Same component, only DOM order changed. */}
      <VimeoModal videoId="822986690" variant="andy" onClose={() => setAndyOpen(false)} visible={andyOpen} />
      {/* ---------- HERO ---------- */}
      <section className="hero" id="showreel">
        <div className="container">
          <div className="hero-panel-wrap">
            {/* R56 L (sweep fix): live's behind-video layer is flat
                #f5f5f5 (bg-gray-100 on the rounded overflow-hidden
                wrapper, no poster on the <video>) — the replica's
                beige poster frame painted as the container background
                was visible for the whole buffering period and does not
                exist on live (R56 worker E). The wrapper's own
                background (var(--panel) = #f5f5f5 in globals.css) is
                now the only layer behind the video, as on live. */}
            <div className="hero-panel-video">
              {/* Live hero video markup: plain autoplay/muted/loop video
                  with two <source> children (portrait ≤1023px, desktop
                  ≥1024px), no controls — exactly as live. The live hero
                  <video> has NO Play/Pause or Mute buttons (round 13:
                  the replica's inline hero buttons were removed — the
                  live homepage's 4 Play/Pause + 4 Mute sets all live
                  inside its four Vimeo modals). preload="auto"
                  (the live loading="lazy" attribute is not emittable by
                  React; preload="none" stalls autoplay and leaves the hero
                  stuck on its first frame). R56 L: no poster attribute
                  and no opacity gate — live's <video> has neither, so
                  while it buffers the flat #f5f5f5 wrapper shows, and
                  once playing its own beige intro frames show exactly
                  as on live (the old poster + 0.9s fade-in gate made
                  the loading hero a beige poster frame live never
                  shows). */}
              <video
                ref={heroVideoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              >
                <source src={SHOWREEL_MOBILE} type="video/mp4" media="(max-width: 1023px)" />
                <source src={SHOWREEL_DESKTOP} type="video/mp4" media="(min-width: 1024px)" />
              </video>
            </div>
            {/* Live hero pill (round 21, live-measured 2026-12-09,
                1920x1000): the pill is NOT inside the video panel on
                live — it is a `sticky bottom-6 self-end` item in an
                absolute h-full container beside the video, so at
                scroll 0 it sticks 24px above the viewport bottom
                (live pill y=908, bottom=976) and settles 24px above
                the video bottom once scrolled (y=950, bottom=1018).
                The replica's old absolute pill inside the panel sat
                at y=950 at scroll 0 — 42px lower than live. This
                wrapper (.hero-pill-wrap, see the page <style>) is
                the same mechanism: absolute, h-full of the panel
                wrap, pill sticky bottom:24px, self-end. Visuals
                unchanged: 256x68, two lines — "Hear from Andy" /
                "Co-Founder of Shape" (16px, second line font-light
                grey) — white rounded-full pill, 56px photo circle
                with the white play triangle overlaid, padding
                6px 32px 6px 6px. On live it dispatches modal 430895
                (Vimeo 822986690, "MadeByShape Airbnb Workation");
                an <a href="#"> LINK (r16/home.html), not a button. */}
            <div className="hero-pill-wrap">
              <a
                href="#"
                className="hero-showreel-btn andy-pill"
                onClick={(e) => {
                  e.preventDefault();
                  setAndyOpen(true);
                }}
                style={{
                  position: "sticky",
                  bottom: 24,
                  alignSelf: "flex-end",
                  pointerEvents: "auto",
                  display: "inline-flex",
                  alignItems: "center",
                  borderRadius: 999,
                  padding: "6px 32px 6px 6px",
                  /* R57 H: live pr-8 (32px); fixed 255.5px width
                     absorbs the wider replica text so the pill
                     box/x stay exact. */
                  width: 255.5,
                  boxSizing: "border-box",
                  background: "#ffffff",
                  fontSize: 16,
                  fontWeight: 400,
                  lineHeight: 1.25,
                  letterSpacing: "-0.025em",
                  boxShadow: "none",
                  textDecoration: "none",
                  // R56 buttons fix: measured live travel of the photo
                  // circle on hover (globals.css .andy-pill:hover).
                  "--andy-slide": "186.3px",
                } as CSSProperties}
              >
                <span
                  className="andy-circle"
                  style={{
                    position: "relative",
                    width: 56,
                    height: 56,
                    marginRight: 12,
                    borderRadius: "50%",
                    overflow: "hidden",
                    flexShrink: 0,
                    background: "#010202",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 384 512" fill="#ffffff" aria-hidden="true" style={{ position: "relative", zIndex: 1 }}>
                    <path d="M384 256L0 32v448l384-224z" />
                  </svg>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <picture>
                    <source type="image/webp" srcSet={`${ANDY_PHOTO} 200w`} sizes="100vw" />
                    <img src={ANDY_PHOTO} srcSet={`${ANDY_PHOTO} 200w`} sizes="100vw" alt="Shape April 2022 HR 186" width={200} height={200} loading="lazy" style={{ position: "absolute", inset: 0, zIndex: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                  </picture>
                </span>
                <span className="andy-text" style={{ display: "flex", flexDirection: "column", lineHeight: 1.25, whiteSpace: "nowrap", flexShrink: 0 }}>
                  <span>Hear from Andy</span>
                  <span style={{ fontWeight: 300, color: "rgb(52, 53, 53)" }}>Co-Founder of Shape</span>
                </span>
              </a>
            </div>

            {/* R55 Worker D (hero card rebuild): live's hero card is NOT
                one white block — it is three white pieces (eyebrow row,
                H1 with per-line white fragments, actions row) plus the
                white side block over the video's top-left corner and the
                concave scoop SVGs at the piece corners. The old single
                .hero-copy white block + its replica-only notch-br tab are
                gone (live's HTML contains zero `notch` strings). The H1
                keeps its exact text position (x336 y197); its white now
                paints per line via display:inline +
                box-decoration-break:clone + the #goo filter below (live's
                own mechanism, fresh live home.html 2026-12-11). The
                pieces only apply at >=1280px (globals.css); below that
                the card keeps its previous stacked-block shape. */}
            <div className="hero-copy">
              <div className="hero-side-block" aria-hidden="true" />
              <svg className="hero-side-scoop hero-side-scoop-l" viewBox="0 0 100 100" aria-hidden="true">
                <path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" />
              </svg>
              <svg className="hero-side-scoop hero-side-scoop-r" viewBox="0 0 100 100" aria-hidden="true">
                <path d="M98.1 0h1.9v51.9h-1.9c0-27.6-22.4-50-50-50V0h50z" />
              </svg>
              {/* R54 F1b: relative + z-index so the eyebrow stays visible
                  over the H1's white pt-16 area below (the H1 box now
                  starts at y133, overlapping the eyebrow). */}
              <div className="hero-eyebrow" style={{ position: "relative", zIndex: 2 }}>
                <span className="dot" />
                Hiya, we’re Shape <span className="wave">👋</span>
              </div>
              {/* R55 Worker D: the H1 wrapper carries live's top-right
                  scoop (the white crescent at the H1 box's top-right
                  corner) and the #goo filter defs. The H1 itself is
                  display:inline with box-decoration-break:clone (see
                  globals.css): each line fragment paints its own white
                  box, so the card's right edge steps in per line exactly
                  as on live (1004.8 / 980 / 883 at 1920). No trailing
                  &nbsp; after the lines (live has &nbsp;&nbsp;, but the
                  replica's wider Space Grotesk lines land within ~1px
                  of live's fragment edges without them). */}
              <div className="hero-h1-wrap">
                <svg className="hero-h1-scoop" viewBox="0 0 100 100" aria-hidden="true">
                  <path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" />
                </svg>
                <h1>
                  {/* R55 Worker D: live's H1 line spans carry
                      position:relative with DESCENDING z-indexes
                      (2 / 1 / 0) — without them, each line's white
                      fragment background paints over the PREVIOUS
                      line's text where the fragments overlap
                      (box-decoration-break:clone clones the pt/pb to
                      every fragment), and the goo filter then erases
                      the covered text: lines 1–2 came out nearly
                      blank. The z-indexes lift every line's text
                      above all three fragment backgrounds, exactly
                      as on live. */}
                  <span className="h1-line" style={{ position: "relative", zIndex: 2 }}>A web design and<span style={{ fontSize: 0 }}>{"\u00a0\u00a0"}</span></span>
                  <br />
                  <span className="h1-line" style={{ position: "relative", zIndex: 1 }}>branding agency<span style={{ fontSize: 0 }}>{"\u00a0\u00a0"}</span></span>
                  <br />
                  <span className="h1-line" style={{ position: "relative", zIndex: 0 }}>in Manchester<span style={{ fontSize: 0 }}>{"\u00a0\u00a0"}</span></span>
                </h1>
                <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
                  <defs>
                    <filter id="goo" colorInterpolationFilters="sRGB">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
                      <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />
                      <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                    </filter>
                  </defs>
                </svg>
              </div>
              <div className="hero-actions">
                <GooeyButton href="/work/" dark>
                  View our work
                </GooeyButton>
                {/* R55 Worker D: live's "Meet the team" is a text-only
                    link (110.2px) with the arrow as a separate element
                    after it — the replica's old link carried the arrow
                    inside, 129.9px wide. The group below reproduces
                    live's structure (link + arrow, no gap). */}
                <span className="hero-meet-group meet-group">
                  <a href="/meet-the-team/" className="text-link">
                    Meet the team
                  </a>
                  <MeetArrowPair style={{ marginTop: 2 }} />
                </span>
                <svg className="hero-actions-scoop" viewBox="0 0 100 100" aria-hidden="true">
                  <path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" />
                </svg>
                {/* R57 H: live bottom scoop below lg only (lg:hidden). */}
                <svg className="hero-actions-bottom-scoop" viewBox="0 0 100 100" aria-hidden="true">
                  <path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* ---------- STATEMENT ---------- */}
      <section className="statement">
        <div className="container">
          <div className="statement-grid">
            <div className="statement-label">
              <span className="dot" /> Who are we?
            </div>
            {/* Live "Who are we?" heading (round 15/20): an h2 whose copy
                carries inline links — "web design" (/web-design/) and
                "branding agency" (/branding/), both target=_blank with
                rel="noreferrer noopener" as live — followed by the
                "About Shape" lime pill AND the "Meet the Team" text link
                (live: /meet-the-team/, link style with arrow). Round 20:
                the spaces around the links are plain JSX text (no
                {" "} fragments) so the emitted HTML carries them as
                part of the text nodes — exactly as live's
                "<p>An independent <a>web design</a> and <a>branding
                agency</a> in Manchester ..." — instead of isolated
                space nodes bracketed by <!-- --> comments. */}
            <div>
              <h2 className="statement-text">
                An independent <a href="/web-design/" target="_blank" rel="noreferrer noopener">web design</a> and <a href="/branding/" target="_blank" rel="noreferrer noopener">branding agency</a> in Manchester set up in 2010 who care, build relationships, have industry experience, and win awards.
              </h2>
              <div className="statement-actions">
                <GooeyButton href="/about/">About Shape</GooeyButton>
                <span className="statement-meet-group meet-group">
                  <a href="/meet-the-team/" className="text-link">
                    Meet the Team
                  </a>
                  <MeetArrowPair style={{ marginTop: 2 }} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CLIENT LOGO MARQUEE ---------- */}
      {/* Round 20: plain <div>, not a <section aria-label="Our clients">
          — a labelled <section> is an implicit region landmark, and the
          live site wraps its logo marquee in no region at all (plain
          div, no aria-label). */}
      {/* R56 L (sweep fix): live's marquee is a Swiper (js-carousel-28)
          inside an xl:w-15/16 mx-auto wrapper: 15 logos, loop
          duplicates 5 before + 5 after = 25 slides, each slide
          outer-width/5 wide (360px at 1920) with px-4 padding, the
          logo centred in a py-5 cell at lg:w-36 lg:h-14 (144x56),
          band 96px tall, mt-16 / -mb-5. The replica had 30 bare
          <img>s at natural widths, gap 64, in a 112px band sitting
          78px too low. Below: the same 25-slide sequence (last 5,
          all 15, first 5) in fixed-pitch slides, animated from
          -5 pitches to -20 pitches so the loop is seamless, at
          live's measured speed (see report). The statement section's
          64px bottom padding already supplies live's mt-16, so the
          marquee itself has no top margin. Logos stay <img> (live
          inlines the SVGs; the rendered 144x56 contain-fit box is
          identical). Home-scoped classes only — .logo-marquee is
          shared with /about/ and /web-design/. */}
      <LogoMarquee />

      {/* ---------- WORK ---------- */}
      <section id="work">
        <div className="container">
          {/* R54 G1: live's work section is NOT a carousel — it is a
              flex-wrap pair of columns (fresh live probe 2026-12-10,
              1920): LEFT column (x160 w800, md:mt-20) holds Gary, Sketch,
              then the desktop "Like what you see?" tile; RIGHT column
              (x960 w800) holds the "Take a look at our projects" heading
              (1136,1728.4) 448x144, 2 lines at 72px, then Nth, YMU, then
              the mobile tile twin. The replica therefore uses the same
              two-column stacks inside .work-grid, so the tile sits in the
              left column's flow instead of forcing a 3rd grid row.
              Size/weight (72px/400) come from F2's #work .work-title rule
              in globals.css. The "carousel" reading in the old comment
              below was wrong: live has no work Swiper (only the logo
              marquee and the blog are Swipers). The heading is kept as
              ONE instance (live duplicates it: a hidden lg:hidden twin
              for mobile); the Like tile is kept as TWO instances exactly
              as live (desktop after Sketch, mobile after YMU). */}
          <style>{`
            .like-tile-wrap { display: none; }
            /* R56 P (responsive): live duplicates the work heading —
               a full-width header row above both columns below lg
               (label 14/300 lh21, gap 12, title 36@375 / 40@768,
               mb-6), hidden at lg where the right-column head shows.
               The replica had only the right-column head, so the
               title sat between cards at 375 and in the right cell
               at 768. */
            #work { padding-top: 80px; }
            .work-head-mobile { width: 100%; padding: 0 8px; margin-bottom: 24px; }
            .work-head-mobile .work-head { margin-bottom: 0; gap: 12px; }
            .work-head-mobile .section-label { font-size: 14px; font-weight: 300; line-height: 21px; padding-top: 0; margin-bottom: 0; }
            .work-head-mobile .work-title { max-width: 384px; }
            /* R57 I: Like-tile badge rendered widths (live). */
            .like-badge { width: 149.31px; height: 39.94px; aspect-ratio: 400 / 107; }
            @media (min-width: 768px) { .like-badge { width: 161.45px; height: 43.19px; } }
            @media (min-width: 1280px) { .like-badge { width: 193.8px; height: 51.83px; } }
            .work-col-right .work-head { display: none; }
            @media (min-width: 1024px) {
              #work { padding-top: 96px; }
              .like-tile-wrap { display: block; }
              .like-tile-wrap-mobile { display: none; }
              .work-head-mobile { display: none; }
              /* Heading inside the right column, as on live: label
                 16/300 lh24 + 20px gap puts the H2 44px below the
                 column top; head mb-20 (80px) before Nth. Live's
                 head is centred in the column at min(448px,
                 column-80px) — x564/w384@1024, x712/w448@1280,
                 x1136@1920 — replacing the old 1800-only margin
                 formula. Title size is the globals stepped scale
                 (48@1024, 72@1450), so the 1800 pin is gone. */
              .work-col-right .work-head { display: grid; grid-template-columns: 1fr; gap: 20px; margin-bottom: 80px; width: min(448px, calc(100% - 80px)); margin-left: auto; margin-right: auto; }
              .work-col-right .section-label { font-size: 16px; font-weight: 300; line-height: 24px; padding-top: 0; margin-bottom: 0; }
            }
          `}</style>
          <div className="work-grid">
            {/* R56 P: live's below-lg heading twin, full width above
                both columns (hidden at lg; see style above). */}
            <div className="work-head-mobile">
              <div className="work-head">
                <span className="section-label">
                  <span className="dot" /> Our Work
                </span>
                <h2 className="work-title">Take a look at our projects</h2>
              </div>
            </div>
            {/* LEFT column — live's md:w-8/16 md:mt-20 column: Gary,
                Sketch, then the desktop "Like what you see?" tile. The
                work-grid-first margin-top:80px (globals) is live's
                md:mt-20 on this column, not on the Gary card. */}
            <div className="work-grid-item work-grid-first work-col-left">
              <WorkCard project={gary} />
              <WorkCard project={sketch} />
              {/* Live "Like what you see?" tile, desktop instance
                  (fresh live home HTML 2026-12-10: "Like what <br/> you
                  see?" in a `w-full hidden | lg:flex` div after Sketch
                  — F3's "not found" was the <br/> splitting the string,
                  so a contiguous search missed it; the tile DOES exist
                  on live, 48/400 H2 at (463.1,3362.8) 193.8x96 with the
                  Google badge at (463.1,3526.8) 193.8x51.8). Centred
                  column — heading, "Contact us" lime pill, Google
                  reviews badge linking to the live Google Maps place
                  page. NOT a lime box and NOT a single link wrapping
                  the whole tile. Padding 0 + margin-bottom 40 match
                  live's tile footprint (content + mb-10); the old 40px
                  padding + 80px card margin made it 673px tall. R56
                  (worker E): live's tile box is 204.3 tall with the
                  badge overflowing 12px below it (badge y = button
                  bottom + 12, box bottom = badge bottom - 12), so the
                  badge link carries marginBottom -12; the Contact-us
                  button is scoped to live's 16px/400, 36px pill in
                  globals.css (.like-tile .gooey-pill). */}
              <div className="like-tile-wrap">
                <div
                  className="work-card like-tile"
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 0, marginBottom: 40, width: "100%" }}
                >
                  <h2
                    className="like-h2"
                    style={{ fontWeight: 400, letterSpacing: "-0.025em", lineHeight: 1, margin: "0 0 20px" }}
                  >
                    Like what <br /> you see?
                  </h2>
                  <GooeyButton href="/contact/">Contact us</GooeyButton>
                  <a
                    href={GOOGLE_MAPS_PLACE}
                    target="_blank"
                    rel="noreferrer noopener"
                    style={{ display: "block", marginTop: 12, marginBottom: -11.55 }}
                  >
                    {/* R57 I: live badge is a picture with a single
                        400w candidate, sizes 100vw (natural reads
                        viewport-sized), and its rendered width
                        follows the tile content: 149.31 below md
                        (button width), 161.45 at md/lg (heading
                        width), 193.8 at xl. Widths in the work
                        <style> (.like-badge). */}
                    <picture>
                      <source type="image/webp" srcSet={`${GOOGLE_REVIEWS_BADGE} 400w`} sizes="100vw" />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className="like-badge"
                        src={GOOGLE_REVIEWS_BADGE}
                        srcSet={`${GOOGLE_REVIEWS_BADGE} 400w`}
                        sizes="100vw"
                        alt="Google reviews badge"
                        width={400}
                        height={107}
                        loading="lazy"
                        style={{ display: "block" }}
                      />
                    </picture>
                  </a>
                </div>
              </div>
            </div>
            {/* RIGHT column — live's md:w-8/16 column: the work heading,
                Nth, YMU, then the mobile "Like what you see?" tile
                (live's `w-full | lg:hidden` twin after YMU). */}
            <div className="work-grid-item work-col-right">
              <div className="work-head work-head-top">
                <span className="section-label">
                  <span className="dot" /> Our Work
                </span>
                <h2 className="work-title">Take a look at our projects</h2>
              </div>
              <WorkCard project={nth} />
              <WorkCard project={ymu} />
              <div className="like-tile-wrap-mobile">
                <div
                  className="work-card like-tile"
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 0, marginBottom: 40, width: "100%" }}
                >
                  <h2
                    className="like-h2"
                    style={{ fontWeight: 400, letterSpacing: "-0.025em", lineHeight: 1, margin: "0 0 20px" }}
                  >
                    Like what <br /> you see?
                  </h2>
                  <GooeyButton href="/contact/">Contact us</GooeyButton>
                  <a
                    href={GOOGLE_MAPS_PLACE}
                    target="_blank"
                    rel="noreferrer noopener"
                    style={{ display: "block", marginTop: 12, marginBottom: -11.55 }}
                  >
                    {/* R57 I: live badge is a picture with a single
                        400w candidate, sizes 100vw (natural reads
                        viewport-sized), and its rendered width
                        follows the tile content: 149.31 below md
                        (button width), 161.45 at md/lg (heading
                        width), 193.8 at xl. Widths in the work
                        <style> (.like-badge). */}
                    <picture>
                      <source type="image/webp" srcSet={`${GOOGLE_REVIEWS_BADGE} 400w`} sizes="100vw" />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className="like-badge"
                        src={GOOGLE_REVIEWS_BADGE}
                        srcSet={`${GOOGLE_REVIEWS_BADGE} 400w`}
                        sizes="100vw"
                        alt="Google reviews badge"
                        width={400}
                        height={107}
                        loading="lazy"
                        style={{ display: "block" }}
                      />
                    </picture>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- EXPERTISE "HEAR FROM ANDY" MODAL ---------- */}
      {/* Live homepage modal 430950 (dispatched by the sticky "Hear from
          Andy" pill beside the expertise list): Vimeo 822986690, the
          second instance of that video on the live homepage. Always
          mounted, like the other modals — so the built homepage carries
          four modal iframes (showreel, hero, expertise, testimonial) and
          4× "Play/Pause video" + 4× "Mute/Unmute video", all inside
          modals, exactly as on live. Round 17: the modal sat right after
          its trigger section, before the AI section (see the hero modal
          note above). Round 47 (item 5, fresh live home.html
          2026-12-10): live's modal iframe (240125) sits BEFORE its
          trigger pill ("Hear from Andy" 249250), so the modal moved to
          before the expertise section — iframe + controls before the
          trigger in the AX order, as on live. */}
      <VimeoModal videoId="822986690" variant="andy" onClose={() => setExpertiseAndyOpen(false)} visible={expertiseAndyOpen} />
      {/* ---------- BLACK EXPERTISE / SERVICES ---------- */}
      <section id="services" className="expertise">
        <div className="container">
          <div className="expertise-inner">
            <div className="container">
              <div className="expertise-head">
                <div className="expertise-label">
                  <span className="dot" /> Our Expertise
                </div>
                {/* Live expertise head: heading + intro + "See all services"
                    only — no video. The replica's inline Vimeo iframe here
                    (743096229, the Stoneletters testimonial, with native
                    controls) is removed in round 13: on live that video
                    opens from the testimonial feature block below (full-area
                    link, modal 426302), and the expertise section's own
                    video trigger is the sticky "Hear from Andy" pill beside
                    the service list (modal 430950 → 822986690). */}
                <div className="expertise-intro">
                  <h2>How we take your business to the next level</h2>
                  <div>
                    <p>
                      We are a digital marketing agency with expertise, and
                      we’re on a mission to help you take the next step in
                      your business.
                    </p>
                    <GooeyButton href="/services/">See all services</GooeyButton>
                  </div>
                </div>
              </div>

              <div className="svc-flex" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start" }}>
                {/* Live: sticky "Hear from Andy / Co-founder of Shape" pill
                    in the left column beside the service list — a white pill
                    with Andy's photo, opening modal 430950 (Vimeo
                    822986690, the second instance of that video on the live
                    homepage). Sticky to the viewport bottom while the list
                    scrolls, exactly as live. */}
                <div className="svc-left-col" style={{ alignSelf: "stretch", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                  {/* Live: sticky "Hear from Andy" pill is an <a href="#"
                      LINK (r16/home.html, modal 430950), not a button. */}
                  <a
                    href="#"
                    className="andy-pill"
                    onClick={(e) => {
                      e.preventDefault();
                      setExpertiseAndyOpen(true);
                    }}
                    style={{
                      position: "sticky",
                      bottom: 24,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      background: "#ffffff",
                      color: "#010202",
                      border: 0,
                      borderRadius: 999,
                      // R56 buttons fix: live pill is 252.13x68 with
                      // 16px/400 + 16px/300 text (the replica's
                      // 15px/600 + 14px text made it 246.1 wide);
                      // padding-right tuned from live's 32px so the
                      // wider Space Grotesk text lands on live's width
                      // (same compensation as the hero pill). R57 I:
                      // live pr-8 (32px) + fixed 252.13px width.
                      padding: "6px 32px 6px 6px",
                      width: 252.13,
                      boxSizing: "border-box",
                      fontSize: 16,
                      fontWeight: 400,
                      lineHeight: 1.25,
                      letterSpacing: "-0.025em",
                      cursor: "pointer",
                      textAlign: "left",
                      textDecoration: "none",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
                      alignSelf: "flex-start",
                      "--andy-slide": "182.92px",
                    } as CSSProperties}
                  >
                    <span
                      className="andy-circle"
                      style={{
                        position: "relative",
                        width: 56,
                        height: 56,
                        borderRadius: "50%",
                        overflow: "hidden",
                        flexShrink: 0,
                        background: "#010202",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg width="12" height="12" viewBox="0 0 384 512" fill="#ffffff" aria-hidden="true" style={{ position: "relative", zIndex: 1 }}>
                        <path d="M384 256L0 32v448l384-224z" />
                      </svg>
                      {/* R57 I: live alt + picture/srcset (200w,
                          sizes 100vw), as the hero pill. */}
                      <picture>
                        <source type="image/webp" srcSet={`${ANDY_PHOTO} 200w`} sizes="100vw" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={ANDY_PHOTO} srcSet={`${ANDY_PHOTO} 200w`} sizes="100vw" alt="Shape April 2022 HR 186" width={200} height={200} loading="lazy" style={{ position: "absolute", inset: 0, zIndex: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                      </picture>
                    </span>
                    <span className="andy-text" style={{ display: "flex", flexDirection: "column", lineHeight: 1.25, whiteSpace: "nowrap", flexShrink: 0 }}>
                      <span>Hear from Andy</span>
                      <span style={{ fontWeight: 300, color: "rgb(52, 53, 53)" }}>Co-founder of Shape</span>
                    </span>
                  </a>
                </div>
                <div className="svc-right-col" style={{ minWidth: 0 }}>
                  {/* Live service rows (round 15): each service is a full-
                      width image LINK — a hover-expanding thumbnail (80px
                      on mobile, 144px at md, hidden until hover at lg)
                      beside a huge title (8vw / 7vw lg / 6vw 4xl), rows
                      separated by a bottom border, NO description text.
                      The old text-headed card grid (.expertise-list) is
                      gone. Thumbnail behaviour lives in the <style> below
                      because globals.css is not editable from this file. */}
                  <style>{`
                    /* R56 residual (worker R): live rows are 208 tall
                       (24+160+24) with a 1px separator BETWEEN rows
                       (pitch 209, no border on the row itself); the
                       replica's border-bottom made each row 209.
                       Shadow paints the divider in the 1px margin. */
                    /* R57 I: live row hover (lg+): hovered row
                       opacity 1, siblings 0.3, 0.9s house easing;
                       thumb width 0.7s house, thumb fade 0.9s house.
                       Verified live at 1024 (dim+thumb+name shift;
                       lime cursor circle itself is xl-only). */
                    .svc-row { border-bottom: 0; box-shadow: 0 1px 0 var(--divider-dark); margin-bottom: 1px; transition: opacity 0.9s cubic-bezier(0.135, 0.9, 0.15, 1); }
                    @media (min-width: 1024px) {
                      .svc-right-col:hover .svc-row, .svc-right-col:focus-within .svc-row { opacity: 0.3; }
                      .svc-right-col .svc-row:hover, .svc-right-col .svc-row:focus-visible { opacity: 1; }
                    }
                    .svc-thumb { width: 80px; height: 64px; flex-shrink: 0; border-radius: 12px; overflow: hidden; position: relative; transition: width 0.7s cubic-bezier(0.135, 0.9, 0.15, 1); }
                    .svc-thumb img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
                    @media (min-width: 768px) { .svc-thumb { width: 144px; height: 112px; } }
                    @media (min-width: 1024px) {
                      .svc-thumb { width: 0; border-radius: 16px; }
                      .svc-thumb img { opacity: 0; transition: opacity 0.9s cubic-bezier(0.135, 0.9, 0.15, 1); }
                    }
                    @media (min-width: 1024px) {
                      .svc-row:hover .svc-thumb, .svc-row:focus-visible .svc-thumb { width: 144px; }
                      .svc-row:hover .svc-thumb img, .svc-row:focus-visible .svc-thumb img { opacity: 1; }
                    }
                    /* R56 L: live's thumb is 160px tall from 1800px up
                       (row h208 = 24+160+24 at 1800/1860/1900/1920),
                       not only at 1920 — rows were 188.6/185.7 tall
                       at 1900/1860. Title line-height is live's
                       leading-tighter 1.15 (154.6px box at 134.4px
                       font), not 1.05. */
                    @media (min-width: 1800px) { .svc-thumb { height: 160px; } }
                    /* R57 I: live name wrapper is translate-x-6 below
                       lg, 0 at lg+, lg group-hover translate-x-6;
                       transition transform 0.9s house with 0.1s delay.
                       Row gap is 0 (the 24px is this transform only) —
                       the old flex gap 24 added a second +24 inset at
                       rest and on hover at every width. */
                    .svc-name { display: block; font-size: 8vw; line-height: 1.15; letter-spacing: -0.025em; font-weight: 400; color: #ffffff; transform: translateX(24px); transition: transform 0.9s cubic-bezier(0.135, 0.9, 0.15, 1) 0.1s; }
                    @media (min-width: 1024px) {
                      .svc-name { font-size: 7vw; transform: none; }
                    }
                    @media (min-width: 1024px) {
                      .svc-row:hover .svc-name, .svc-row:focus-visible .svc-name { transform: translateX(24px); }
                    }
                    @media (min-width: 1920px) { .svc-name { font-size: 7vw; } }
                    /* R56 L (sweep fix): live's services panel is
                       FULL-BLEED (x0, width = viewport, dark edge to
                       edge at every width) — the replica's panel was
                       inset by the outer .container (1568 wide at
                       1920, white margins both sides). Removing the
                       outer container's padding makes .expertise-inner
                       full-bleed; the inner .container still lands
                       content on live's edge (176 at 1920, 96 at 1680).
                       Live's right column is lg:w-11/16 of the outer
                       content box, so the label/pill column is 5/16 of
                       it: (100vw - 2*outerPadding) * 5/16, with outer
                       padding 160/80/48/24 across the 1800/1450/1280/
                       1024 ranges. That lands H2 + rows on live's x at
                       every width (676/669.8/657.3/638.5/571 at 1920/
                       1900/1860/1800/1680) instead of only at 1920 —
                       the old fixed 500px label column + -176px
                       breakouts drifted +6.2/+18.7px at 1900/1860. */
                    #services > .container { padding-left: 0; padding-right: 0; }
                    /* R56 L: live intro paragraph is 18px/300 lh28
                       (16px below xl), margin-bottom 20, and the label
                       is 16px/300 lh24 — the replica's 17px/29.75px
                       paragraph + 24px margin made the head 154px
                       tall vs live's 140px (panel +14px). */
                    /* R57 I: live para/label are Oldschool (Space
                       Grotesk stack), -0.4px tracking. */
                    #services .expertise-intro p { font-family: var(--font-display), "Space Grotesk", Inter, sans-serif; font-size: 16px; line-height: 28px; letter-spacing: -0.4px; margin-bottom: 20px; }
                    #services .expertise-label { font-family: var(--font-display), "Space Grotesk", Inter, sans-serif; font-weight: 300; line-height: 24px; letter-spacing: -0.4px; }
                    /* R56 P: below lg live's label is 14/300 lh21 and
                       the H2 sits 30.5px below the label top (21 + ~9.5
                       gap); intro rows gap 20 (H2 mb-5). Head was
                       304/260 tall vs live 288/244 at 375/768. */
                    @media (max-width: 1023px) {
                      #services .expertise-head { gap: 9.5px; }
                      /* Live label text sits 1.5px below the panel
                         padding edge below lg. */
                      #services .expertise-label { font-size: 14px; line-height: 21px; padding-top: 1.5px; }
                      #services .expertise-intro { gap: 20px; }
                      /* R57 I: live below lg the rows come first
                         (order-1) and the Andy pill after them
                         (48px below the last row); the replica put
                         the pill column first, pushing rows ~100px
                         down (gap after See-all ~140 vs live 40) and
                         shortening the panel. Stack in live order. */
                      #services .svc-flex { flex-direction: column; gap: 48px; }
                      #services .svc-right-col { order: 1; flex: none; width: 100%; }
                      #services .svc-left-col { order: 2; flex: none; }
                    }
                    /* R57 I: live para column is 434px wide at 768. */
                    @media (min-width: 768px) and (max-width: 1023px) {
                      #services .expertise-intro > div { max-width: 434px; }
                    }
                    @media (min-width: 1280px) {
                      #services .expertise-intro p { font-size: 18px; }
                    }
                    .svc-flex { gap: 32px; }
                    .svc-left-col { flex: 0 0 280px; }
                    .svc-right-col { flex: 1 1 480px; }
                    @media (min-width: 1024px) {
                      #services .expertise-head { margin-left: 0; margin-right: 0; gap: 0; grid-template-columns: calc((100vw - 48px) * 0.3125) 1fr; }
                      /* R57 I: live at 1024 intro is h2 353.44 +
                         24 gap + para 269.56 (para = 27.625% of the
                         976 outer content box). */
                      #services .expertise-intro { grid-template-columns: 1fr calc((100vw - 48px) * 0.27625); gap: 24px; }
                      .svc-flex { gap: 0; }
                      .svc-left-col { flex-basis: calc((100vw - 48px) * 0.3125 - 12px); }
                      .svc-right-col { padding-left: 12px; }
                    }
                    @media (min-width: 1280px) {
                      #services .expertise-head { grid-template-columns: calc((100vw - 96px) * 0.3125) 1fr; }
                      #services .expertise-intro { grid-template-columns: 1fr calc((100vw - 96px) * 0.2578125 - 32px); }
                      .svc-left-col { flex-basis: calc((100vw - 96px) * 0.3125 - 16px); }
                      .svc-right-col { padding-left: 16px; }
                    }
                    @media (min-width: 1450px) {
                      #services .expertise-head { grid-template-columns: calc((100vw - 160px) * 0.3125) 1fr; }
                      #services .expertise-intro { grid-template-columns: 1fr calc((100vw - 160px) * 0.2578125 - 32px); }
                      .svc-left-col { flex-basis: calc((100vw - 160px) * 0.3125 - 16px); }
                    }
                    @media (min-width: 1800px) {
                      #services .expertise-head { grid-template-columns: calc((100vw - 320px) * 0.3125) 1fr; }
                      #services .expertise-intro { grid-template-columns: 1fr calc((100vw - 320px) * 0.2578125 - 32px); }
                      .svc-left-col { flex-basis: calc((100vw - 320px) * 0.3125 - 16px); }
                    }
                  `}</style>
                  {SERVICES.map((s) => (
                    <a
                      key={s.title}
                      href={s.href}
                      className="expertise-row svc-row js-cursor-trigger-drag"
                      style={{ display: "flex", alignItems: "center", gap: 0, textDecoration: "none" }}
                    >
                      <span className="svc-thumb">
                        {/* R57 I: live thumb is a picture with a
                            single 400w candidate, sizes 100vw. */}
                        <picture>
                          <source type="image/webp" srcSet={`${s.image} 400w`} sizes="100vw" />
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={s.image} srcSet={`${s.image} 400w`} sizes="100vw" alt={SERVICE_ALTS[s.title] ?? s.title} loading="lazy" />
                        </picture>
                      </span>
                      <span className="svc-name">{s.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* ---------- TESTIMONIAL VIDEO MODAL ---------- */}
      {/* Live homepage modal 426302 (dispatched by the testimonial feature
          block's full-area link and its "Play video" pill): Vimeo
          743096229, the Stoneletters testimonial video (Vimeo title
          "Stoneletters Testimonial.mp4", dark-blue STONELETTERS title
          card). Always mounted. The YMU card has NO pill and NO modal on
          live — it is a plain inline video (see WorkCard). Round 17:
          the modal sat right after its trigger section, before the AI
          section (see the hero modal note above). Round 47 (item 5,
          fresh live home.html 2026-12-10): live's modal iframe (262344)
          sits BEFORE the testimonial block's "Play video" links (266439,
          276400), so the modal moved to before the testimonial section
          — iframe + controls before the "Play video" links in the AX
          order, as on live. The full-area link inside the block was
          also moved before the image (live: link 266439, image 269492).
          Same components, only DOM order changed. */}
      <VimeoModal videoId="743096229" variant="testimonial" onClose={() => setTestimonialOpen(false)} visible={testimonialOpen} />
      {/* ---------- TESTIMONIAL FEATURE BLOCK ---------- */}
      {/* Live homepage: the Stoneletters testimonial is a full-width
          feature block, NOT a side-by-side card. A full-area link covers
          the whole image and opens modal 426302 (Vimeo 743096229 — Vimeo
          title "Stoneletters Testimonial.mp4", the dark-blue STONELETTERS
          title card), with a lime play circle bottom-left, the quote
          overlaid top-left on white, and Hannah's author chip top-left
          under the quote (round 20: live geometry — the chip is NOT
          bottom-right). A lime "Play video" pill in a white tab at the
          image's bottom-right opens the same modal (hidden below lg on
          live, where the full-area link is the affordance; R54 F1b moved
          it inside the image to match live). Round 13 replaces the old side-by-side layout +
          "▶ Play video" button, which wrongly opened 822986690 (the
          workation video). */}
      <section className="testimonial" style={{ position: "relative" }}>
        {/* R56 (worker G): live's overlay play circle scales 64->70.4
            (scale 1.1) on hover of the full-area link, xl only,
            transition transform 0.9s cubic-bezier(0.135,0.9,0.15,1)
            (measured computed style on live). */}
        <style>{`
          @media (min-width: 1280px) { .testimonial a:hover .testi-play-circle { transform: scale(1.1); } }
          /* R56 P (responsive): live quote scale 24 / 32@768 /
             40@1024 / 48@1450 / 60@2100, box heights 92/112/144/168,
             box offset +16/+40/+52 from image top and +8/+24/+40
             from image left, first-line pad 56 (96 lg), chip
             60px tall below lg (36px photo) / 80px at lg (48px),
             overlapping the quote box by 7/9/13px. Desktop values
             (>=1450) are the previous inline geometry unchanged;
             wrapper padding + cloned fragment padding scale with
             font size (12.5/6.5 at 48px). */
          .testi-col { top: 4px; left: 8px; width: max-content; max-width: calc(100% - 16px) !important; }
          /* R57 J: play circle live geometry — 56x56 at +24/+24 below
             md (x40 at 375), 64x64 at +24 at md, 64x64 at +40 at lg+
             (replica was 64x64 at +40 everywhere). Icon 12px below
             md, 16px at md+. */
          .testi-play-link { padding: 24px; }
          .testi-play-circle { width: 56px; height: 56px; }
          .testi-play-circle svg { width: 12px; height: 12px; }
          @media (min-width: 768px) {
            .testi-play-circle { width: 64px; height: 64px; }
            .testi-play-circle svg { width: 16px; height: 16px; }
          }
          @media (min-width: 1024px) { .testi-play-link { padding: 40px; } }
          /* R57 J: author chip live geometry — 196.34x60 below lg,
             243.33x80 at lg+ (replica 234.5x61.5 / 258.5x80). Name
             16/20 ls-0.4, role 12/15 below lg and 14/17.5 at lg+
             (replica role was 14/17.5 everywhere, no tracking).
             Letter-spacing is font-compensated (-0.62px) so the
             wider Inter role text lands on live's container width
             (128.34 / 151.33) inside the fixed chip. */
          .testi-chip { width: 196.34px; height: 60px; }
          .testi-chip-name { font-size: 16px; line-height: 20px; letter-spacing: -0.62px; }
          .testi-chip-role { font-size: 12px; line-height: 15px; letter-spacing: -0.62px; }
          @media (min-width: 1024px) {
            .testi-chip { width: 243.33px; height: 80px; }
            .testi-chip-role { font-size: 14px; line-height: 17.5px; }
          }
          /* R57 J: quote column width font-compensated to live's
             measured box (316.08 / 417.42@768 / 526.78@1024 /
             628.14@1450; replica was 631.8 at desktop). The gooey
             fragment ink/padding is unchanged; only the column box
             stops at live's width. */
          .testi-quote-wrap { width: 316.08px; }
          @media (min-width: 768px) { .testi-quote-wrap { width: 417.42px; } }
          @media (min-width: 1024px) { .testi-quote-wrap { width: 526.78px; } }
          @media (min-width: 1450px) { .testi-quote-wrap { width: 628.14px; } }
          .testi-quote-icon { top: 20px; left: 12px; width: 20px; height: 20px; }
          .testi-quote-wrap { height: 92px; padding-top: 6.25px; font-size: 24px; line-height: 24px; }
          .testi-quote-frag { padding: 3.25px 0; }
          .testi-line-1 { padding-left: 56px; padding-right: 12px; }
          /* R57 J: live lines are forced <br> lines; Space Grotesk ink is wider, so nowrap keeps each fragment on one line (overflowing the compensated wrap width to live\u2019s fragment edge) instead of wrapping "ever" at 375. */
          .testi-line-1, .testi-line-2, .testi-line-3 { white-space: nowrap; }
          .testi-line-2, .testi-line-3 { padding-left: 12px; padding-right: 12px; }
          .testi-chip { gap: 8px; padding: 12px; margin-top: -7px; }
          .testi-chip-photo { width: 36px; height: 36px; flex-shrink: 0; }
          /* R59: live scoop top is chipTop+12 at lg+ (measured
             1536/1877/1920 Windows: scoop y = goo bottom - 1).
             R58's 16 left a 3.5px photo sliver between the quote
             fragment's painted bottom (chipTop+12.5) and the scoop.
             Base 8px, Windows <768 6px (R58 measurements). */
          .testi-chip-scoop { top: 8px; }
          @media (max-width: 767px) {
            html[data-os="windows"] .testi-chip-scoop { top: 6px; }
          }
          @media (min-width: 768px) {
            .testi-col { top: 28px; left: 24px; }
            .testi-quote-icon { top: 20px; left: 12px; width: 20px; height: 20px; }
            .testi-quote-wrap { height: 112px; padding-top: 8.3px; font-size: 32px; line-height: 32px; }
            .testi-quote-frag { padding: 4.3px 0; }
            .testi-chip { margin-top: -9px; }
          }
          @media (min-width: 1024px) {
            .testi-col { top: 40px; left: 40px; }
            .testi-quote-icon { top: 24px; left: 24px; width: 32px; height: 32px; }
            .testi-quote-wrap { height: 144px; padding-top: 10.4px; font-size: 40px; line-height: 40px; }
            .testi-quote-frag { padding: 5.4px 0; }
            .testi-line-1 { padding-left: 96px; padding-right: 20px; }
            .testi-line-2, .testi-line-3 { padding-left: 20px; padding-right: 20px; }
            .testi-chip { gap: 12px; padding: 16px; margin-top: -13px; }
            .testi-chip-photo { width: 48px; height: 48px; }
            .testi-chip-scoop { top: 12px; }
          }
          @media (min-width: 1450px) {
            .testi-quote-wrap { height: 168px; padding-top: 12.5px; font-size: 48px; line-height: 48px; }
            .testi-quote-frag { padding: 6.5px 0; }
          }
          @media (min-width: 2100px) {
            .testi-quote-wrap { font-size: 60px; line-height: 60px; }
          }
        `}</style>
        {/* R59: live's black backdrop is full-width (absolute
            -top-12 left-0 w-full h-80, radius 24 24 0 0) inside the
            relative full-width wrapper, so black paints both side
            margins down to imageTop+272. The old backdrop was
            container-width and hidden behind the image, leaving
            white margins below the preceding black section. */}
        <div aria-hidden="true" style={{ position: "absolute", top: -48, left: 0, width: "100%", height: 320, background: "#010202", borderRadius: "24px 24px 0 0" }} />
        <div className="container">
          <div style={{ position: "relative" }}>
            <div className="testimonial-img" style={{ position: "relative", borderRadius: 24, overflow: "hidden", background: "var(--panel)" }}>
              {/* Full-area link opening modal 426302 (Vimeo 743096229).
                  Live (r16/home.html): a bare <a href="#"> with a sr-only
                  "Play video" div inside — no aria-label. */}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setTestimonialOpen(true);
                }}
                className="testi-play-link"
                style={{ position: "absolute", inset: 0, zIndex: 20, display: "flex", alignItems: "flex-end", justifyContent: "flex-start" }}
              >
                <span className="sr-only">Play video</span>
                {/* R55 worker E (item 9): live's play circle is 64×64 at
                    +40/+40 from the image corner (was 56px at +24/+24);
                    the link's padding sets it relative to the image. */}
                <span className="testi-play-circle" style={{ flexShrink: 0, borderRadius: 999, background: "var(--lime)", color: "#010202", display: "flex", alignItems: "center", justifyContent: "center", transition: "transform 0.9s cubic-bezier(0.135, 0.9, 0.15, 1)" }}>
                  <svg width="16" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                    <path d="M384 256L0 32v448l384-224z" />
                  </svg>
                </span>
              </a>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={STONELETTERS_SRC} srcSet={STONELETTERS_SRCSET} sizes="100vw" alt="Stoneletters testimonial large image" loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />

              {/* Quote + author chip, top-left column on white (round 20,
                  live geometry 2026-12-09, 1440x900: the column sits
                  24px down / 40px in from the image's top-left corner
                  (R54 F1b: live quote y-offset from image top is +52, so
                  top is 24px, not 40px); the author
                  chip hangs directly under the quote, and "Hannah
                  Wessel" is VISIBLE TEXT above "Co-Founder,
                  Stoneletters" — exactly where live shows it. Live chip:
                  48px rounded photo, 16px name, 14px font-light grey
                  role, 16px padding, 12px gap. The old bottom-right
                  chip (56px circle photo, 15px name) did not match
                  live, where the name sits top-left under the quote. */}
              {/* R55 worker E (items 7, 10, 11): live geometry — the column
                  sits 40px down / 40px in from the image's top-left
                  corner (was top 24); the quote icon is 32×32, absolutely
                  positioned +24/+24 inside the column (was 50×28
                  straddling the column's top-left corner); the quote box
                  is 12px vertical padding only (was 8px 20px), with each
                  line carrying its own left padding exactly like live's
                  line spans (L1 96px so the text starts clear of the
                  icon, L2/L3 20px) — box height 168, width ~631 vs
                  live's 628 (residual is Space Grotesk metrics on L2);
                  the chip overlaps the quote by 13px (was 1px) so the
                  photo sits at +223 from the image top, as live. */}
              <div className="testi-col" style={{ position: "absolute", zIndex: 20, pointerEvents: "none", display: "flex", flexDirection: "column", alignItems: "flex-start", maxWidth: "min(700px, 88%)" }}>
                <svg className="testi-quote-icon" width="32" height="32" viewBox="0 0 17 11" fill="currentColor" aria-hidden="true" style={{ position: "absolute", zIndex: 2, color: "#010202" }}>
                  <path d="M0 6.646C0 3.107 2.531 1.002 4.11.032c.2-.123.416.133.262.312A8.202 8.202 0 002.92 2.777 4.023 4.023 0 110 6.647zm8.955 0c0-3.539 2.531-5.644 4.11-6.613.2-.123.416.132.263.31a8.202 8.202 0 00-1.454 2.434 4.023 4.023 0 11-2.92 3.87z" />
                </svg>
                {/* R56 (worker D re-measure): live's quote box is NOT a
                    rectangle - it is a gooey per-line stepped shape
                    (each line its own white fragment, concave scoops
                    on the right edge between lines), built the same
                    way as the hero H1 card: display:inline +
                    box-decoration-break:clone + filter url(#goo)
                    (defs in the hero above; SourceGraphic atop goo
                    keeps the glyphs sharp). Fixed 48px font (live),
                    not the old clamp(20px,2.5vw,48px) that shrank to
                    42px at 1680px. Cloned vertical padding is 6.5px,
                    not live's 12px: Space Grotesk's inline box is
                    ~59px at 48px font vs live's 48px, so 6.5+6.5
                    lands the fragments (and the first line's top,
                    flush with the quote icon) where live's do - the
                    same compensation as the hero H1's 53/1 padding.
                    Line spans carry 20px right padding like live, so
                    each fragment's right edge sits 20px past the
                    glyphs. The wrapper div keeps the box geometry
                    (marginTop 12, height 168) for the chip overlap. */}
                <div className="testi-quote-wrap" style={{ color: "#010202", marginTop: 12, boxSizing: "border-box", letterSpacing: "-0.034em", fontWeight: 400 }}>
                  <span className="testi-quote-frag" style={{ display: "inline", background: "#ffffff", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", filter: "url(#goo)" }}>
                    <span className="testi-line-1" style={{ position: "relative", zIndex: 2 }}>Shape created</span>
                    <br />
                    <span className="testi-line-2" style={{ position: "relative", zIndex: 1 }}>something better than I ever</span>
                    <br />
                    <span className="testi-line-3" style={{ position: "relative", zIndex: 0 }}>could have imagined</span>
                  </span>
                </div>
                {/* Author chip, attached under the quote. */}
                {/* R56: chip top flush with the quote box bottom
                    (paddingTop 3 + no overlap keeps the photo at
                    +223 from the image top, as live) with a concave
                    scoop at its top-right corner where it steps in
                    from the quote's third line, like live. */}
                <div className="testi-chip" style={{ position: "relative", display: "flex", alignItems: "flex-end", background: "#ffffff", color: "#010202", borderRadius: "0 0 12px 12px", pointerEvents: "none", boxSizing: "border-box" }}>
                  <svg className="testi-chip-scoop" viewBox="0 0 100 100" aria-hidden="true" style={{ position: "absolute", right: -31, width: 32, height: 32, fill: "#ffffff", pointerEvents: "none" }}>
                    <path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" />
                  </svg>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="testi-chip-photo" src={HANNAH_PHOTO} srcSet={HANNAH_SRCSET} sizes="100vw" alt="Hannah Wessel Profile image" loading="lazy" style={{ borderRadius: 0, objectFit: "cover" }} />
                  <span className="testi-chip-text" style={{ display: "flex", flexDirection: "column", whiteSpace: "nowrap" }}>
                    <span className="testi-chip-name">Hannah Wessel</span>
                    <span className="testi-chip-role" style={{ fontWeight: 300, color: "#343535" }}>Co-Founder, Stoneletters</span>
                  </span>
                </div>
              </div>
            </div>
            {/* R59: live's bottom-right white tab is a sibling of the
                overflow-hidden image container (absolute bottom-0
                right-0, pl-4 pt-4, rounded-tl-24, z-30), NOT inside
                it — so its two 48px corner scoops and the gooey
                pills' filter expansion paint past the image's
                bottom/right edges instead of being clipped square. */}
            <div className="testi-actions-bar" style={{ position: "absolute", bottom: 0, right: 0, zIndex: 30, display: "flex", gap: 24, alignItems: "center", background: "#ffffff", padding: "16px 0 0 16px", borderTopLeftRadius: 24 }}>
              <svg className="testi-bar-scoop-bl" viewBox="0 0 100 100" aria-hidden="true" style={{ position: "absolute", left: -47, bottom: -1, width: 48, height: 48, fill: "#ffffff", transform: "rotate(180deg)", pointerEvents: "none" }}>
                <path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" />
              </svg>
              <svg className="testi-bar-scoop-tr" viewBox="0 0 100 100" aria-hidden="true" style={{ position: "absolute", right: -1, top: -47, width: 48, height: 48, fill: "#ffffff", transform: "rotate(180deg)", pointerEvents: "none" }}>
                <path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" />
              </svg>
                {/* Live "Play video" pill (GooeyButton style, lime pill +
                    play-triangle chip) opening modal 426302 — hidden below lg on
                    live. Live it is an <a href=""> LINK (r16/home.html),
                    not a button — the testimonial carries two "Play video"
                    links (this pill + the full-area link above). */}
                {/* R56 buttons fix: group wrapper like GooeyButton —
                    chip slides +12px, no rotate (globals.css). */}
                <span className="gooey-btn-group">
                  <a
                    href=""
                    className="gooey-btn hide-below-lg testi-pill"
                    onClick={(e) => {
                      e.preventDefault();
                      setTestimonialOpen(true);
                    }}
                  >
                    <span className="gooey-pill">Play video</span>
                    <span className="gooey-chip">
                      {/* R56 worker T: live's chip icon is the play
                          triangle (12x12 svg, glyph 9x10.5 centred in
                          the 36px chip, rgb(1,2,2)), NOT the diagonal
                          arrow the other gooey buttons use. */}
                      <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                        <path d="M384 256L0 32v448l384-224z" />
                      </svg>
                    </span>
                  </a>
                </span>
                {/* R55 worker E (item 8): wrapper scopes the black-pill
                    override (globals.css) to this instance only — the
                    hero "View our work" GooeyButton is untouched. */}
              <span className="testi-view-more">
                <GooeyButton href="/testimonials/">View more testimonials</GooeyButton>
              </span>
            </div>
          </div>
        </div>
      </section>



      {/* ---------- SHARING THE LOVE ---------- */}
      {/* R54 F1c: live is two columns — H2 left (x176–980, w804),
          paragraphs right (x1076 w628). At 1800–2099px the flex row is
          804 + 96 gap + 628 = 1528 inside the 1568 container, landing
          both columns on live's x (scoped like F1b's services breakout:
          the 176px container padding only holds in that range). Below
          1800px it stacks as before. H2 48px/400 and paragraphs 18px/300
          lh 28 come from F2's home-scoped globals override
          (.testimonial + .sharing h2/p) — not duplicated here. */}
      <section className="sharing">
        {/* R54 fix-first (coordinator): this <style> block MUST live inside
            the sharing section — placed between the sections it broke F2's
            .testimonial + .sharing adjacency selectors, so the H2/paragraph
            overrides never matched and sharing rendered 56px/700. */}
        <style>{`
          /* R56 L (sweep fix): live's columns are fractions of the
             outer container's content box, not fixed pixels — left
             lg:w-9/16, right lg:w-7/16, each px-4 at xl, head inner
             lg:pr-16, body inner xl:pr-10 (measured live 1920/1900/
             1860/1800/1680: H2 w 804/792.8/770.3/736.5/759, paras
             x 1076/1064.8/1042.3/1008.5/951 w 628/619.3/601.8/575.5/
             593). The old fixed 804+96+628 only matched at 1920 and
             drifted +11.2/+33.7px at 1900/1860. The replica .container
             already folds live's inner 16px into its padding, so the
             row breaks out by -16px to live's outer content box and
             the columns carry the inner padding themselves:
             head 9/16 with 16px left / 80px right (16+64), body 7/16
             with 16px left / 56px right (16+40). H2 is a fixed 48px
             at xl on live (the globals clamp(32px,2.5vw,48px) only
             reaches 48px at 1920); margin-bottom 12px (mb-3), and
             paragraphs margin-bottom 24px (mb-6), as live. */
          @media (min-width: 1024px) {
            .sharing-cols { display: flex; align-items: flex-start; margin: 0 -12px; }
            .sharing-head-col { flex: 0 0 56.25%; min-width: 0; padding: 0 76px 0 12px; box-sizing: border-box; }
            .sharing-body-col { flex: 0 0 43.75%; min-width: 0; padding: 0 12px; box-sizing: border-box; }
            .sharing .sharing-head-col h2 { margin-bottom: 12px; }
            .sharing .sharing-body-col p { margin-bottom: 24px; }
          }
          /* R56 L: live's label is xl:absolute xl:top-2 xl:left-4
             inside the head column and the H2 carries xl:indent-48,
             so label and H2 share the column top (label y+8, H2
             first line indented 192px past it) — the replica stacked
             the label above the H2, pushing it 47px below the
             paragraphs. Label is 16px/300 lh24. Section padding is
             live's pb-20 | lg:pb-24 | 2xl:pb-32 with no top padding
             (was 48px top / 96px bottom). */
          .sharing { padding-top: 0; padding-bottom: 80px; }
          /* R56 P: label 14/300 lh21 below lg (16/24 at lg+), H2
             margin-bottom 12 at every width (was 32 below lg). */
          .sharing .section-label { font-size: 14px; font-weight: 300; line-height: 21px; margin-bottom: 12px; }
          .sharing .sharing-head-col h2 { margin-bottom: 12px; }
          @media (min-width: 1024px) {
            .sharing .section-label { font-size: 16px; line-height: 24px; }
          }
          @media (min-width: 1024px) {
            .sharing { padding-bottom: 96px; }
          }
          @media (min-width: 1280px) {
            .sharing-cols { margin: 0 -16px; }
            .sharing-head-col { padding: 0 80px 0 16px; position: relative; }
            .sharing-body-col { padding: 0 56px 0 16px; }
            .sharing .sharing-head-col h2 { font-size: 48px; text-indent: 192px; }
            .sharing .section-label { position: absolute; top: 8px; left: 16px; margin-bottom: 0; }
          }
          @media (min-width: 1450px) {
            .sharing { padding-bottom: 128px; }
          }
          /* R56 residual (worker R): live's inline links are grey pills
             (bg rgb(245,245,245), padding 2px 4px, radius 6px,
             underline, weight 300, near-black, 0.5s transition, lime
             on xl hover) — the replica's were bare bold underlined
             text with no background. R57 I: vertical padding is
             live's 2px (the old 0.5px compensation predated the
             paragraph font-stack/size fix; pill font-size follows
             the paragraph — 16px below xl, 18px at xl+). */
          .sharing .sharing-body-col p a { background: #f5f5f5; padding: 2px 4px; border-radius: 6px; font-weight: 300; color: #010202; text-decoration: underline; text-underline-offset: auto; transition: background-color 0.5s cubic-bezier(0.135, 0.9, 0.15, 1); }
          @media (min-width: 1280px) { .sharing .sharing-body-col p a:hover { background: var(--lime); } }
        `}</style>
        <div className="container">
          <div className="sharing-cols">
            <div className="sharing-head-col">
              <span className="section-label">
                <span className="dot" /> Sharing the love
              </span>
              <h2>
                A web design agency in Manchester that cares about you and your
                brand, no matter the size or what industry your business is in.
              </h2>
            </div>
            <div className="sharing-body-col">
              <p>
                Born in 2010, MadeByShape is an Award-Winning Web Design Agency
                based in Manchester specialising in{" "}
                <a href="/web-design/">Web Design</a>,{" "}
                <a href="/branding/">Branding</a>,{" "}
                <a href="/ecommerce/">eCommerce</a>, Digital Marketing and{" "}
                <a href="/search-engine-optimisation/">Organic SEO</a>.
              </p>
              <p>
                Our content management system of choice is{" "}
                <a href="/craft-cms/">Craft CMS</a> rather than WordPress, allowing
                you to manage your website pages, content and SEO easily. We're
                proud to be a verified Craft CMS and{" "}
                <a href="/craft-commerce/">Craft Commerce</a> professional partner.
                And we build <a href="/shopify/">Shopify</a> projects every week, a
                super intuitive eCommerce platform for clients to take their
                business to the next level.
              </p>
              <p>
                So, if you need a professional Manchester Web Design Agency to
                support you with your branding or website design,{" "}
                <a href="/contact/">get in touch</a> with us today.
              </p>
              {/* Live (r19/home.html): a second "About Shape" gooey pill
                  follows the "Sharing the love" paragraphs ("...with us today."
                  → "About Shape", href https://madebyshape.co.uk/about/) —
                  the replica had only the statement section's pill. */}
              <div style={{ marginTop: 32 }}>
                <GooeyButton href="/about/">About Shape</GooeyButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- "LET'S WORK TOGETHER" TICKER ---------- */}
      {/* R43: live homepage order is ticker → blog → photo strip → AI
          → footer (fresh live home HTML 2026-12-10: ticker links
          @287122, Blog H2 @289300; settled render at 1920x1000:
          ticker y=6452, first blog card y=7022). The ticker sits
          BEFORE the Blog heading in live's DOM and renders above
          the blog cards. R54 F1c: the homepage now uses the shared
          WorkTogetherMarquee — F3 rewrote it in round 54 to plain
          <div>s (no <section>, no aria-label, exactly like live) with
          live's two drag rows, so the old "do not reintroduce the
          component here" note (it rendered a labelled <section>) is
          stale. Live: two rows x 3 items, 192px/400 lh 220.8, band
          569.6, static at rest, drag-carousel. */}
      <WorkTogetherMarquee />


      {/* ---------- BLOG ---------- */}
      {/* R56 blog fix (worker C measurements + fresh live home HTML):
          live's blog row is a pl-only wrapper (pl-2 | sm:pl-6 |
          xl:pl-12 | 2xl:pl-20 | 3xl:pl-40 | 4xl:pl-60, bleed to the
          right edge) with head lg:w-4/16 (px-2 | lg:px-3 | xl:px-4,
          flex-col justify-between, so the arrows sit at the BOTTOM of
          the row, level with the tallest card) and carousel
          lg:w-12/16; slides are px-2 | lg:px-3 | xl:px-4 with
          slidesPerView 2.2 at 1536 (pitch 496.4, card 464.4) and 2.5
          at 1920 (pitch 528, card 496, 32px gutter). The old replica
          only went side-by-side at 1800-2099px with 528px gapless
          cards inside the padded container, so at 1536 (the user's
          viewport) it stacked with no text column beside the cards.
          All rules below are #blog-scoped; card text/media values are
          live's (media 496x278.4 mb-5+mb-3=32, read row font-light
          text-sm/lg:text-base mb-1 with 6px dot, title xl:text-1xl
          27.6px/400 leading-tighter pr-8/lg:pr-16 mb-5, excerpt
          font-light lg:text-md 18/27 line-clamp-2, photo scale-110
          with xl:group-hover:-translate-y-2.5). */}
      <style>{`
        #blog .container { padding-left: 8px; padding-right: 0; }
        @media (min-width: 640px) { #blog .container { padding-left: 24px; } }
        @media (min-width: 1280px) { #blog .container { padding-left: 48px; } }
        @media (min-width: 1450px) { #blog .container { padding-left: 80px; } }
        @media (min-width: 1800px) { #blog .container { padding-left: 160px; } }
        @media (min-width: 2100px) { #blog .container { padding-left: 240px; } }
        #blog .blog-cols { display: flex; flex-wrap: wrap; }
        #blog .blog-head-col { width: 100%; padding: 0 8px; margin-bottom: 40px; display: flex; flex-direction: row; align-items: flex-end; justify-content: space-between; }
        @media (min-width: 768px) { #blog .blog-head-col { padding-right: 24px; } }
        #blog .blog-head-top { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
        #blog .work-head { display: block; margin-bottom: 0; line-height: 1; }
        #blog .section-label { font-size: 14px; font-weight: 300; line-height: 1.5; padding-top: 0; margin-bottom: 0; }
        #blog .work-title { font-size: 32px; line-height: 1; letter-spacing: -0.025em; font-weight: 400; max-width: 320px; margin: 0; text-wrap: balance; }
        @media (min-width: 768px) { #blog .work-title { font-size: 40px; } }
        /* R57 J: live H2 line structure per breakpoint (measured):
           768-1023 two lines "The latest from / our design studio"
           (320x80; replica wrapped to 3, 320x120), 1024-1279 three
           lines "The latest / from our / design studio" (238x120;
           replica 226x160), 1280-1439 natural 4 lines both, 1440-1799
           three lines, 1800+ two lines (existing rule below). Space
           Grotesk is wider, so the live breaks are forced with block
           spans (ink may use the head padding, as at 1800+). */
        @media (min-width: 768px) and (max-width: 1023px) {
          #blog .work-title .blog-h2-line { display: block; white-space: nowrap; }
        }
        @media (min-width: 1024px) and (max-width: 1279px) {
          #blog .work-title .blog-h2-a, #blog .work-title .blog-h2-d { display: block; white-space: nowrap; }
        }
        @media (min-width: 1440px) and (max-width: 1799px) {
          #blog .work-title .blog-h2-a, #blog .work-title .blog-h2-d { display: block; white-space: nowrap; }
        }
        #blog .gooey-pill { font-size: 16px; font-weight: 400; line-height: 1.25; letter-spacing: -0.025em; padding: 8px 14.8px 8px 20px; }
        #blog .gooey-chip { width: 36px; height: 36px; margin-left: -4px; }
        #blog .blog-controls { display: flex; gap: 8px; }
        #blog .blog-grid { display: flex; align-items: flex-start; overflow-x: auto; gap: 0; width: 100%; scroll-snap-type: x mandatory; scrollbar-width: none; }
        #blog .blog-grid::-webkit-scrollbar { display: none; }
        /* R56 P: live slide pitch is container/1.2 base, /1.7 at md,
           /2.2 at lg (card 289.8@375, 421.6@768, 316.9@1024). */
        /* R56 residual (worker R): live's slide is a padded wrapper
           div (x8 w305.8 at 375) around the card anchor (x16
           w289.8); the replica's anchor WAS the slide (x8 w305.8,
           media inset by its padding). Same visuals, but the anchor
           box now matches live at every width. */
        #blog .blog-slide { flex: 0 0 calc(100% / 1.2); padding: 0 8px; scroll-snap-align: start; box-sizing: border-box; }
        #blog .blog-card { display: flex; flex-direction: column; }
        @media (min-width: 768px) { #blog .blog-slide { flex-basis: calc(100% / 1.7); } }
        #blog .blog-card-media { aspect-ratio: 496 / 278.4; margin-bottom: 32px; }
        /* R57 J: live's card photo CSS box is card-width-1px, offset +1px
           (measured 463.36x260.62 at x461 in a 464.36 card at 1536;
           494.99 at x617 in 496 at 1920), object-fit:fill, height from
           its 16/9 natural aspect — so the scale(1.1) rect is 509.7
           wide, not the replica's 510.8 (+1.1px). */
        #blog .blog-card-photo { transform: scale(1.1); transition: transform 0.3s; width: calc(100% - 1px); margin-left: 1px; height: auto; aspect-ratio: 16 / 9; object-fit: fill; }
        #blog .blog-card-read { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 300; line-height: 1.5; color: #010202; margin-bottom: 4px; }
        #blog .blog-card-title { display: block; font-size: 20px; line-height: 1.15; letter-spacing: -0.025em; font-weight: 400; padding-right: 32px; margin: 0 0 20px; }
        @media (min-width: 768px) { #blog .blog-card-title { font-size: 24px; } } /* R57 J: live 24px at 768 AND 1024 (was 23, card heights -2.3) */
        #blog .blog-card p { font-size: 16px; line-height: 24px; letter-spacing: -0.4px; font-weight: 300; color: #010202; margin: 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; } /* R57 J: live excerpt 16/24 below lg (was 18/27, cards +6), 18/27 at lg+ below */
        @media (min-width: 1024px) {
          #blog .blog-head-col { flex: 0 0 25%; width: auto; min-width: 0; padding: 0 12px; margin-bottom: 0; flex-direction: column; align-items: flex-start; justify-content: space-between; }
          #blog .blog-head-top { gap: 20px; }
          #blog .section-label { font-size: 16px; }
          #blog .work-title { max-width: 384px; }
          #blog .blog-grid { flex: 0 0 75%; width: auto; min-width: 0; } /* R57 J: without min-width:0 the nowrap H2 + carousel min-content wrapped the grid below the head col at 1024 (+292px) */
          #blog .blog-slide { flex-basis: calc(100% / 2.2); padding: 0 12px; }
          #blog .blog-card-read { font-size: 16px; }
          #blog .blog-card p { font-size: 18px; line-height: 27px; }
          #blog .blog-card-title { padding-right: 48px; } /* live lg:pr-16=64; Space Grotesk is ~18px wider on the Culture title (441.9 vs live 424), so pr-48 keeps it on live's single line */
        }
        @media (min-width: 1280px) {
          #blog .blog-head-col { padding: 0 16px; }
          #blog .work-title { font-size: 48px; }
          #blog .blog-slide { flex-basis: calc(100% / 2.2); padding: 0 16px; }
          #blog .blog-card-title { font-size: 27.6px; }
          #blog .blog-card:hover .blog-card-photo { transform: translateY(-10px) scale(1.1); }
        }
        @media (min-width: 1800px) {
          #blog .blog-slide { flex-basis: calc(100% / 2.5); }
          #blog .work-title .blog-h2-line { display: block; white-space: nowrap; }
        }
        @media (min-width: 2100px) {
          #blog .blog-head-col { flex-basis: 18.75%; }
          #blog .blog-grid { flex-basis: 81.25%; }
          #blog .work-title { font-size: 60px; }
          #blog .blog-card-title { font-size: 32px; }
        }
      `}</style>
      <section id="blog">
        <div className="container">
          <div className="blog-cols">
            <div className="blog-head-col">
          <div className="blog-head-top">
          <div className="work-head">
            <span className="section-label">
              <span className="dot" /> Blog
            </span>
          </div>
            <h2 className="work-title">
              {/* R56: live wraps "The latest from / our design studio"
                  (2 lines, h96) at 1920 in the 384px column; Space
                  Grotesk is wider than live's Oldschool Grotesk and
                  wrapped to 3 lines, so at >=1800px the two live lines
                  are forced (nowrap spans, ink may use the head
                  padding). Below that the natural wrap matches live
                  (3 lines at 1536). */}
              <span className="blog-h2-line"><span className="blog-h2-a">The latest</span>{" "}<span className="blog-h2-b">from</span></span>{" "}
              <span className="blog-h2-line"><span className="blog-h2-c">our</span>{" "}<span className="blog-h2-d">design studio</span></span>
            </h2>
          {/* Live blog order (r18/home.html): heading → "View the blog"
              → Previous/Next controls → cards. "View the blog" sits
              BEFORE the controls on live (offset 290522, before Previous
              292045 / Next 292670), not after the cards. */}
          <div>
            <GooeyButton href="/web-design-blog/">View the blog</GooeyButton>
          </div>
          </div>
          <div className="blog-controls">
            <a href="#" className="carousel-nav-btn" onClick={(e) => { e.preventDefault(); scrollBlog(-1); }} aria-disabled={blogAtStart} style={{ opacity: blogAtStart ? 0.3 : 1 }}>
              <span className="sr-only">Previous Slide</span>
              <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                <path d="M25.4 278.6L2.7 256l22.6-22.6 144-144L192 66.7l45.2 45.3-22.6 22.6-89.4 89.4H448v64H125.3l89.4 89.4 22.5 22.6-45.2 45.3-22.6-22.6-144-144z" />
              </svg>
            </a>
            <a href="#" className="carousel-nav-btn" onClick={(e) => { e.preventDefault(); scrollBlog(1); }} aria-disabled={blogAtEnd} style={{ opacity: blogAtEnd ? 0.3 : 1 }}>
              <span className="sr-only">Next Slide</span>
              <svg width="14" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                <path d="M422.6 278.6l22.7-22.6-22.6-22.6-144-144L256 66.7 210.8 112l22.6 22.6 89.4 89.4H0v64h322.7l-89.4 89.4-22.5 22.6 45.2 45.3 22.6-22.6 144-144z" />
              </svg>
            </a>
          </div>
          </div>
          <div
            ref={blogTrackRef}
            className="blog-grid"
            onScroll={(e) => { const el = e.currentTarget; setBlogAtStart(el.scrollLeft <= 0); setBlogAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 1); }}
          >
            {HOME_BLOG_POSTS.map((post, i) => (
              <div key={post.slug} className="blog-slide">
              <a
                href={`/web-design-blog/${post.slug}/`}
                className="blog-card js-cursor-trigger-drag"
              >
                <div className="blog-card-media">
                  {/* Live card order (home.html): the AUTHOR image comes
                      BEFORE the article image in DOM order (author notch
                      first, article photo second). The notch is absolutely
                      positioned, so the swap changes no visuals. */}
                  {post.authorImg && (
                    <span className="blog-card-avatar-notch">
                      {/* R56: live's notch has concave white fillets
                          (48px at lg) above-left and below-right of the
                          tab; decorative, aria-hidden. */}
                      <svg aria-hidden="true" viewBox="0 0 100 100" style={{ width: 48, height: 48, position: "absolute", top: 1, left: 0, transform: "translateY(-100%) rotate(180deg)", fill: "#fff" }}><path d="M98.1 0h1.9v51.9h-1.9c0-27.6-22.4-50-50-50V0h50z" /></svg>
                      <svg aria-hidden="true" viewBox="0 0 100 100" style={{ width: 48, height: 48, position: "absolute", bottom: -1, right: 1, transform: "translateX(100%) rotate(180deg)", fill: "#fff" }}><path d="M98.1 0h1.9v51.9h-1.9c0-27.6-22.4-50-50-50V0h50z" /></svg>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {/* Live alt for the 6th card's author avatar
                          (why-i-chose-to-work-for-a-small-design-agency,
                          Ella-MadeByShape.jpg) is "Ellaprofikle" —
                          verified in ~/workspace/r18/live-home.html.
                          blogAvatarAlt() returns "Ella Made By Shape"
                          for this card, which is the replica's old (wrong)
                          value; the override swaps the two live alts into
                          their correct places (see the article img below). */}
                      <picture style={{ display: "contents" }}>
                        <source srcSet={HOME_BLOG_IMAGES[post.slug]?.authorWebp} sizes="100vw" type="image/webp" />
                        <img className="blog-card-avatar" src={HOME_BLOG_IMAGES[post.slug]?.authorSrc ?? post.authorImg} srcSet={HOME_BLOG_IMAGES[post.slug]?.authorAuto} sizes="100vw" alt={i === 5 ? "Ellaprofikle" : blogAvatarAlt(post.author, post.authorImg)} loading="lazy" />
                      </picture>
                    </span>
                  )}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {/* Live alt for the 6th card's article image
                      (why-i-chose-to-work-for-a-small-design-agency,
                      Shape-Cards-011.jpg) is "Mike and Tom share a joke
                      during a game of cards" — verified in
                      ~/workspace/r18/live-home.html. The alt map returns
                      "Ellaprofikle" for this slug, which is the AUTHOR
                      avatar's live alt (see above) — the two live alts
                      were swapped in the replica; the i === 5 overrides
                      put each back where live has it. (i === 2: "The team
                      go through some new website witreframes" — WITH
                      live's "witreframes" typo; i === 3: "3d printer S on
                      a desk beside some plants" — both verified against
                      live HTML in rounds 15/17. The alt map in
                      data/blog-post-meta.ts is not edited here; the
                      overrides live on the card itself.) */}
                  <picture style={{ display: "contents" }}>
                    <source srcSet={HOME_BLOG_IMAGES[post.slug]?.photoWebp} sizes="100vw" type="image/webp" />
                    <img className="blog-card-photo" src={HOME_BLOG_IMAGES[post.slug]?.photoSrc ?? post.image} srcSet={HOME_BLOG_IMAGES[post.slug]?.photoAuto} sizes="100vw" alt={i === 5 ? "Mike and Tom share a joke during a game of cards" : i === 2 ? "The team go through some new website witreframes" : i === 3 ? "3d printer S on a desk beside some plants" : blogImageAlt(post.slug, post.image)} loading="eager" />
                  </picture>
                </div>
                <div className="blog-card-body">
                  {post.readTime && <div className="blog-card-read"><span className="blog-card-dot" />{post.readTime}</div>}
                  {/* Live card titles are plain text inside the link, not a
                      heading — R56: live xl:text-1xl 27.6px/400 (see the
                      #blog .blog-card-title rules above). */}
                  <span className="blog-card-title">{post.title}</span>
                  <p>{post.excerpt}</p>
                </div>
              </a>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* ---------- PHOTO STRIP + AI (ONE BAND) ---------- */}
      {/* R54 F1c: live folds the AI content INTO the 728px strip band
          (6 HR images absolute + AI eyebrow/H1/pills centred over them)
          — the replica stacked a separate 493.2px .ai-section below the
          strip. PhotoStrip already takes an overlay (round 53, /about/
          pattern): the AI block renders as the last child of
          .photo-strip-inner, centred over the photos, so DOM/AX order is
          photos → eyebrow → H1 → links, as on live. The overlay keeps
          the .ai-section class so the H1 keeps its passing 96px/400
          centred globals styling; only the band-positioning rules below
          are new (mirroring /about/'s .photo-strip-ai container rules —
          NOT its 16px eyebrow / lime pill styles, which are /about/-only;
          home's eyebrow and bordered pills already PASS). The strip's
          own 48px/80px section padding stays: inner 600 + 128 = 728,
          live's band height. */}
      <style>{`
        .photo-strip-ai { position: relative; z-index: 1; width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; gap: 24px; }
        .photo-strip-ai.ai-section { padding: 0; }
        /* R54 fix-first (coordinator): same page-level overrides /about/
           already carries (page.tsx:766-767) — live's HR-204 sits at
           left -40px (globals says -10px) and HR-189 at left 33.3333%
           (globals says 33%, -6.4px). This <style> renders only on the
           home page, so other pages' strips are untouched. */
        .photo-strip-img-0 { top: 66.6667%; left: -40px; }
        .photo-strip-img-2 { left: 33.3333%; }
        /* R56 AI fix — overlay text/buttons, live's values (fresh live
           home HTML, ~/workspace/r18/live-home.html; same pattern
           /about/ already carries): text column gap 20px (space-y-5),
           overlay gap 24px (space-y-6), H1 margin 0 (the H1->buttons
           gap is the 24px overlay gap, not the shared 32px); eyebrow
           16px/300, -0.4px, near-black with the 6px dot before the
           text (live: inline-flex, space-x-2, w-1.5 h-1.5 dot,
           bg-gray-600 = the same near-black as the text); pills
           16px/400 lime (bg-primary-600), 24px provider icon, padding
           6px 20px 6px 12px, gap 6px, no border; hover goes dark
           (live xl:hover:bg-gray-600 xl:hover:text-white). Below lg:
           eyebrow 14px (text-sm), text gap 12px (space-y-3), buttons
           gap 12px (gap-3), icon 20px (w-5). */
        .photo-strip-ai h1 { margin-bottom: 0; }
        .photo-strip-ai-text { display: flex; flex-direction: column; align-items: center; gap: 20px; }
        .photo-strip-ai .ai-eyebrow { display: inline-flex; align-items: center; gap: 8px; font-size: 16px; line-height: 24px; letter-spacing: -0.4px; font-weight: 300; color: var(--text); margin-bottom: 0; }
        .photo-strip-ai .ai-eyebrow-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--text); flex: none; }
        .photo-strip-ai .ai-buttons { gap: 8px; padding: 0 40px; }
        .photo-strip-ai .ai-buttons a { display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 16px; font-weight: 400; line-height: 24px; padding: 6px 20px 6px 12px; border: 0; border-radius: 9999px; background: var(--lime); color: #010202; transition: background-color 0.4s, color 0.4s; }
        .photo-strip-ai .ai-buttons a:hover { background: var(--text); color: #fff; }
        .photo-strip-ai .ai-buttons svg { flex: none; }
        @media (max-width: 1023px) {
          .photo-strip-ai .ai-eyebrow { font-size: 14px; line-height: 20px; }
          .photo-strip-ai-text { gap: 12px; }
          .photo-strip-ai .ai-buttons { gap: 12px; }
          /* R56 residual (worker R): live pills below lg are 14px/21px
             text (h35 = 6+23+6), not 16/24 (h38). */
          .photo-strip-ai .ai-buttons a { font-size: 14px; line-height: 21px; }
          .photo-strip-ai .ai-buttons a svg { width: 20px; height: 20px; }
        }
      `}</style>
      {/* R54 G3: live's strip band is full-bleed (1920 wide) — the
          replica's images sat inside the 1568 container. /about/ already
          passes fullBleed and matches live's strip x exactly; home does
          the same now. fullBleed drops only the .container wrapper:
          band height stays 728 and the AI overlay stays centred. */}
      <PhotoStrip
        fullBleed
        overlay={
          <div className="photo-strip-ai ai-section" ref={aiOverlayRef}>
            <div className="photo-strip-ai-text">
              <span className="ai-eyebrow"><span className="ai-eyebrow-dot" aria-hidden="true" />Don't believe the hype?</span>
              <h1>See what AI has<br /> to say about us</h1>
            </div>
            <div className="ai-buttons">
              {AI_LINKS.map((l) => (
                <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer">
                  {AI_ICONS[l.name]}
                  <span style={{ marginTop: 2 }}>{l.name}</span>
                </a>
              ))}
            </div>
            {/* Live (r18/home.html): the AI section carries ONLY the four AI
                pills (OpenAI, Claude, Google, Grok) — there is NO social
                row here. The homepage's only five "MadeByShape" social
                links are the footer panel's left-edge column (SiteFooter).
                The <AiSocialLinks /> copy that used to render here doubled
                the page total to 10; it is removed in round 18. */}
          </div>
        }
      />


    </>
  );
}
