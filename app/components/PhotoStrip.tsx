// The 6-photo "scattered images" strip from the live site: six studio photos
// (Shape April 2022 HR 204/202/189/45/34/231) scattered at different sizes
// and positions across a tall section, exactly as on the live homepage,
// blog index, about, team, sectors, privacy, work-filter and case pages.
import type { ReactNode } from "react";
import { PHOTO_STRIP_6 } from "../data/team";

// Alt text exactly as on the live site: the image filename without the
// extension ("Shape April 2022 HR 204", etc.), in the same order as
// PHOTO_STRIP_6.
const PHOTO_STRIP_ALTS = [
  "Shape April 2022 HR 204",
  "Shape April 2022 HR 202",
  "Shape April 2022 HR 189",
  "Shape April 2022 HR 45",
  "Shape April 2022 HR 34",
  "Shape April 2022 HR 231",
];

// R57 J: live's responsive image markup verbatim (fresh live home probe
// 2026-12-11): each photo is a <picture> with a webp <source> (400w/800w)
// and an auto-format img srcset (400w/800w), sizes="100vw" on both. With
// sizes=100vw the CDN returns a viewport-sized image (natural 374px at
// 375, 1536px at 1536, 1920px at 1920 on live); the old bare w=400 src
// stayed 400px natural at every width. Signed URLs copied verbatim.
const PHOTO_STRIP_WEBP_SRCSETS = [
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-204.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011711&s=91407c70e950560795c76d21d0a0c1bc 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-204.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011711&s=f588870212814b56036fd08f48c8add9 800w",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-202.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143474&s=6287da9827b1456800f83ab0af89d419 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-202.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143474&s=c7a2b68d6b7aeadc119a5b4ac1196175 800w",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-189.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143461&s=b388995734b9c3dc3eb7a85c1ae836af 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-189.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143461&s=c1a922d24d1182b2e5b005e95b4e0e05 800w",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-45.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011948&s=01f1a1363e579fe5a60a4880176712f7 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-45.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011948&s=9d544b478718791cefe3b0177763285e 800w",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-34.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143425&s=eb9064e7c492b57edae97bf204c20027 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-34.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143425&s=94fb9d724d65a4a55a396e9ad8c9e47e 800w",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-231.jpg?w=400&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143372&s=802e7c480c2cd22bec35271e02d4c91b 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-231.jpg?w=800&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143372&s=18bee1cc26f74f97ccf58a1e749c8e64 800w",
];

const PHOTO_STRIP_AUTO_SRCSETS = [
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-204.jpg?w=400&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011711&s=fc510fec2d4d800fbf082a8ee5a1d0b8 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-204.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011711&s=4a314f6b3594310d8fcd169e4750bb65 800w",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-202.jpg?w=400&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143474&s=ff26b085c2610ed0cb3a45de7e630761 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-202.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143474&s=3d5b8f4d22f584dd299c0ee98d958761 800w",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-189.jpg?w=400&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143461&s=399038012aa0ac69b274c0711620e118 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-189.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143461&s=9774f0cee408348d1b3a8eaaa9c2942d 800w",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-45.jpg?w=400&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011948&s=41277a2cdab6f85cc3fdbf771b5ef04d 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-45.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1706011948&s=4efb015a7fb9098c703d102b6b726a78 800w",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-34.jpg?w=400&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143425&s=bdd51149e453be8b1b723cc007918c2b 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-34.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143425&s=8e6c8bf3e0b331167f0bdbbcc1cdc16c 800w",
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-231.jpg?w=400&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143372&s=c14e879f1518268ba16f405d16009960 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Meeting-Room/Shape-April-2022-HR-231.jpg?w=800&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143372&s=edce5161548600a7e9fd4c970e28e4ff 800w",
];

export default function PhotoStrip({
  fullBleed = false,
  overlay,
}: {
  // Round 53 (/about/ only): live's strip band is NOT inside a container
  // — it spans the full viewport, with the photos positioned against the
  // 1920px edge. fullBleed drops the .container wrapper so the band
  // (and the photos) sit exactly where live puts them. Other pages
  // keep the default container behaviour.
  fullBleed?: boolean;
  // Round 53 (/about/ only): content overlaid inside the band, rendered
  // as the LAST child of .photo-strip-inner (after the 6 photos) — live
  // folds the AI eyebrow/H1/links into the band exactly this way, so
  // DOM/AX order is photos → overlay content, as on live.
  overlay?: ReactNode;
}) {
  const inner = (
    <div className="photo-strip-inner">
      {PHOTO_STRIP_6.map((src, i) => (
        // The positioning/aspect classes stay on the <img> itself (the
        // home parallax writes `translate` to .photo-strip-img), so the
        // <picture> wrapper is display:contents via globals.css and the
        // img keeps its absolute box exactly as before.
        <picture key={i} className="photo-strip-picture">
          <source srcSet={PHOTO_STRIP_WEBP_SRCSETS[i]} sizes="100vw" type="image/webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            srcSet={PHOTO_STRIP_AUTO_SRCSETS[i]}
            sizes="100vw"
            alt={PHOTO_STRIP_ALTS[i] ?? ""}
            loading="eager"
            className={`photo-strip-img photo-strip-img-${i}`}
          />
        </picture>
      ))}
      {overlay ?? null}
    </div>
  );
  return (
    <section className="photo-strip">
      {fullBleed ? inner : <div className="container">{inner}</div>}
    </section>
  );
}
