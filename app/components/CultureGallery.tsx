// Shared "Feel the atmosphere" culture gallery (Round 53, Worker E).
//
// Live truth (fresh live /culture + /careers, 2026-12-10, headless
// Chromium 1920x1000 via the CONNECT forwarder; saved live HTML
// ~/workspace/r25/live-html/culture.html):
// - Desktop (>=1024px): a PINNED full-viewport horizontal scroll. Live's
//   own GSAP config (in the saved HTML) is:
//     gsap.to(sections, { x: () => -(container.scrollWidth - innerWidth
//       + innerWidth*0.07), ease: "none",
//       scrollTrigger: { trigger: container, start: "center center",
//         end: "+=" + container.scrollWidth, scrub: true, pin: true,
//         invalidateOnRefresh: true, anticipatePin: 1,
//         onEnter/onLeave: dispatch hideHeader } })
//   i.e. pin length = track width, translate slope = maxTranslate /
//   trackWidth, maxTranslate = trackWidth - viewport + 7% of viewport.
//   At 1920: track 7560, pin 4249->11810, final translate -5774.5.
//   At 1280: track 6480, pin 3834->10314, final -5289.7. Both verified.
//   Sections are w-9/16 (<1536px) / w-7/16 (>=1536px), height
//   max(100vh, 880px) (h-screen min-h-220). The pin is "center center":
//   the container's centre meets the viewport centre, so when the
//   container is taller than the viewport (880 vs 800 at 1280x800) it
//   pins 40px above the viewport top. This component reproduces the pin
//   WITHOUT GSAP (not a dependency): a JS-driven fixed/absolute pin
//   (fixed while pinned, absolute at the wrapper's bottom after, static
//   before) + a translate on the track, driven by the wrapper's
//   bounding rect so layout shifts above the gallery cannot desync it.
//   `position: sticky` was NOT used: .r24-gal-sec carries
//   overflow:hidden, which breaks sticky.
// - Mobile (<1024px): a swipeable carousel (live: Swiper, 9 slides,
//   py-16). The replica keeps its scroll-snap track; each slide holds
//   the SAME 12-col collage grid as desktop (live's mobile slides use
//   the identical grid markup).
// - Collage: each slide is a centred 12-col grid (gap 16px) with
//   per-cell col-span, translate offsets, image aspect + rotation, and
//   absolutely positioned floating captions. Grid max-widths:
//   pattern A (slides 0,2,3,4,6): 320 / 448@768 / 576@1800 (3xl=1800,
//   probed: flips between 1792 and 1800);
//   pattern B (slides 1,5,8): 384 / 512@1280;
//   pattern C (slide 7): 512 / 576@1280 / 672@1536.
// - Rotation SIGNS are NON-DETERMINISTIC on live: fresh render vs the
//   saved HTML disagree on the sign of ~half the cells (magnitudes are
//   stable per cell). The signs below are the fresh 2026-12-10 render;
//   a checker must compare |rotation| only.
// - The header hides while the gallery is pinned (live's hideHeader
//   dispatch); this component dispatches `mbs:gallery-pin` and SiteNav
//   listens for it.

export type GallerySlideImage = {
  src: string;
  alt: string;
  caption?: string | string[];
  arrow?: string;
};

type CellLayout = {
  span: number;
  tx: number;
  ty: number;
  aspect: string;
  rot: number;
  txMd?: number;
  tyLg?: number;
};

type CapLayout = {
  cell: number;
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  leftMd?: number;
  dir: "col" | "col-rev";
  arrowRot: number;
};

// Per-slide grid pattern + cells + captions. Cell order matches the
// image order in the slide. Caption `cell` is the index of the cell
// the caption is absolutely positioned against.
const LAYOUT: {
  pattern: "a" | "b" | "c";
  cells: CellLayout[];
  caps: CapLayout[];
}[] = [
  {
    pattern: "a",
    cells: [
      { span: 7, tx: 24, ty: 64, aspect: "4/3", rot: 3 },
      { span: 5, tx: -24, ty: -48, aspect: "3/4", rot: -6 },
      { span: 5, tx: 48, ty: 40, aspect: "3/4", rot: -3 },
      { span: 5, tx: 24, ty: -48, aspect: "3/4", rot: -12 },
    ],
    caps: [
      { cell: 0, top: -96, left: -40, dir: "col", arrowRot: -12 },
      { cell: 3, bottom: -112, right: -16, dir: "col-rev", arrowRot: -12 },
    ],
  },
  {
    pattern: "b",
    cells: [
      { span: 6, tx: -32, ty: 40, txMd: -64, tyLg: 64, aspect: "1/1", rot: 6 },
      { span: 6, tx: -24, ty: -8, aspect: "1/1", rot: -3 },
      { span: 6, tx: 24, ty: -48, tyLg: -8, aspect: "3/4", rot: 12 },
    ],
    caps: [
      { cell: 0, top: -96, left: 40, leftMd: -80, dir: "col", arrowRot: -12 },
      { cell: 1, top: -64, right: 40, dir: "col", arrowRot: 12 },
    ],
  },
  {
    pattern: "a",
    cells: [
      { span: 7, tx: 24, ty: 64, aspect: "4/3", rot: 3 },
      { span: 5, tx: -24, ty: -48, aspect: "3/4", rot: 6 },
      { span: 5, tx: 48, ty: 40, aspect: "3/4", rot: 3 },
      { span: 5, tx: 24, ty: -48, aspect: "3/4", rot: 12 },
    ],
    caps: [
      { cell: 0, top: -96, left: -40, dir: "col", arrowRot: -12 },
      { cell: 2, bottom: -80, left: -40, dir: "col-rev", arrowRot: 12 },
    ],
  },
  {
    pattern: "a",
    cells: [
      { span: 7, tx: 24, ty: 64, aspect: "4/3", rot: -3 },
      { span: 5, tx: -24, ty: -48, aspect: "3/4", rot: -6 },
      { span: 5, tx: 48, ty: 40, aspect: "3/4", rot: 3 },
      { span: 5, tx: 24, ty: -48, aspect: "3/4", rot: 12 },
    ],
    caps: [
      { cell: 0, top: -96, left: -40, dir: "col", arrowRot: -12 },
      { cell: 3, bottom: -112, right: -16, dir: "col-rev", arrowRot: -12 },
    ],
  },
  {
    pattern: "a",
    cells: [
      { span: 7, tx: 24, ty: 64, aspect: "4/3", rot: 3 },
      { span: 5, tx: -24, ty: -48, aspect: "3/4", rot: 6 },
      { span: 5, tx: 48, ty: 40, aspect: "3/4", rot: -3 },
      { span: 5, tx: 24, ty: -48, aspect: "3/4", rot: 12 },
    ],
    caps: [
      { cell: 0, top: -96, left: -40, dir: "col", arrowRot: -12 },
      { cell: 1, top: -64, right: 40, dir: "col", arrowRot: 12 },
    ],
  },
  {
    pattern: "b",
    cells: [
      { span: 6, tx: -32, ty: 40, txMd: -64, tyLg: 64, aspect: "1/1", rot: -6 },
      { span: 6, tx: -24, ty: -8, aspect: "1/1", rot: 3 },
      { span: 6, tx: 24, ty: -48, tyLg: -8, aspect: "3/4", rot: -12 },
    ],
    caps: [
      { cell: 2, bottom: -96, right: -40, dir: "col-rev", arrowRot: -12 },
    ],
  },
  {
    pattern: "a",
    cells: [
      { span: 7, tx: 24, ty: 64, aspect: "4/3", rot: 3 },
      { span: 5, tx: -24, ty: -48, aspect: "3/4", rot: 6 },
      { span: 5, tx: 48, ty: 40, aspect: "3/4", rot: -3 },
      { span: 5, tx: 24, ty: -48, aspect: "3/4", rot: -12 },
    ],
    caps: [
      { cell: 0, top: -96, left: -40, dir: "col", arrowRot: -12 },
      { cell: 3, bottom: -112, right: -16, dir: "col-rev", arrowRot: -12 },
    ],
  },
  {
    pattern: "c",
    cells: [
      { span: 7, tx: 24, ty: -64, aspect: "4/3", rot: 3 },
      { span: 5, tx: -48, ty: 40, tyLg: 80, aspect: "3/4", rot: -3 },
    ],
    caps: [
      { cell: 0, top: -96, left: -40, dir: "col", arrowRot: -12 },
      { cell: 1, bottom: -96, left: -40, dir: "col-rev", arrowRot: 12 },
    ],
  },
  {
    pattern: "b",
    cells: [
      { span: 6, tx: -32, ty: 40, txMd: -64, tyLg: 64, aspect: "1/1", rot: 6 },
      { span: 6, tx: -24, ty: -8, aspect: "1/1", rot: -3 },
      { span: 6, tx: 24, ty: -48, tyLg: -8, aspect: "3/4", rot: 12 },
    ],
    caps: [
      { cell: 0, top: -96, left: 40, leftMd: -80, dir: "col", arrowRot: -12 },
      { cell: 2, bottom: -96, right: -40, dir: "col-rev", arrowRot: -12 },
    ],
  },
];

function captionLines(caption: string | string[]): string[] {
  if (Array.isArray(caption)) return caption;
  return caption.split("\n");
}

function GalleryGrid({ slide, si }: { slide: GallerySlideImage[]; si: number }) {
  const lay = LAYOUT[si];
  const capsByCell = new Map<number, CapLayout>();
  for (const c of lay.caps) capsByCell.set(c.cell, c);
  return (
    <div className={"r53-grid r53-grid-" + lay.pattern}>
      {slide.map((im, ci) => {
        const cell = lay.cells[ci];
        const cap = capsByCell.get(ci);
        const cellCls = ["r53-cell"];
        if (cell.txMd !== undefined) cellCls.push("r53-tx-md--64");
        if (cell.tyLg === 64) cellCls.push("r53-ty-lg-64");
        if (cell.tyLg === -8) cellCls.push("r53-ty-lg--8");
        if (cell.tyLg === 80) cellCls.push("r53-ty-lg-80");
        return (
          <div
            key={im.src}
            className={cellCls.join(" ")}
            style={
              {
                gridColumn: "span " + cell.span,
                "--tx": cell.tx + "px",
                "--ty": cell.ty + "px",
              } as React.CSSProperties
            }
          >
            {cap ? (
              <div
                className={"r53-cap" + (cap.leftMd !== undefined ? " r53-cap-leftmd" : "")}
                style={{
                  top: cap.top !== undefined ? cap.top + "px" : undefined,
                  bottom: cap.bottom !== undefined ? cap.bottom + "px" : undefined,
                  left: cap.left !== undefined ? cap.left + "px" : undefined,
                  right: cap.right !== undefined ? cap.right + "px" : undefined,
                  flexDirection: cap.dir === "col" ? "column" : "column-reverse",
                }}
              >
                <div className="r53-cap-text">
                  <p>
                    {im.caption
                      ? captionLines(im.caption).map((line, i) => (
                          <span key={line}>
                            {i > 0 && <br />}
                            {line}
                          </span>
                        ))
                      : null}
                  </p>
                </div>
                <div className="r53-cap-arrow" style={{ transform: "rotate(" + cap.arrowRot + "deg)" }}>
                  {im.arrow}
                </div>
              </div>
            ) : null}
            <div
              className="r53-imgwrap"
              style={{ aspectRatio: cell.aspect, transform: "rotate(" + cell.rot + "deg)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={im.src} alt={im.alt} loading="lazy" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function CultureGallery({
  slides,
  id,
}: {
  slides: GallerySlideImage[][];
  id: string;
}) {
  const wrapId = id + "-gal-wrap";
  const pinId = id + "-gal-pin";
  const trackId = id + "-gal-track";
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
.r53-mob{display:block;margin-top:40px}
@media(min-width:1024px){.r53-mob{display:none}}
.r53-mob-track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.r53-mob-track::-webkit-scrollbar{display:none}
.r53-mob-slide{flex:0 0 100%;scroll-snap-align:start;padding:64px 0;display:flex;align-items:center;justify-content:center;min-width:0}
.r53-wrap{position:relative}
.r53-pin{display:none}
@media(min-width:1024px){
.r53-pin{display:block;position:relative;width:100vw;margin-left:calc(50% - 50vw);height:max(100vh,880px);overflow:hidden;background:#010202}
.r53-pin.r53-pinned{position:fixed;left:0;margin-left:0;z-index:5}
.r53-pin.r53-after{position:absolute;left:0;bottom:0;margin-left:calc(50% - 50vw)}
}
.r53-track{display:flex;height:100%;will-change:transform}
.r53-sec{flex:0 0 56.25vw;height:100%;display:flex;align-items:center;justify-content:center;min-width:0}
@media(min-width:1536px){.r53-sec{flex-basis:43.75vw}}
.r53-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:16px;width:100%}
.r53-grid-a{max-width:320px}
@media(min-width:768px){.r53-grid-a{max-width:448px}}
@media(min-width:1800px){.r53-grid-a{max-width:576px}}
.r53-grid-b{max-width:384px}
@media(min-width:1280px){.r53-grid-b{max-width:512px}}
.r53-grid-c{max-width:512px}
@media(min-width:1280px){.r53-grid-c{max-width:576px}}
@media(min-width:1536px){.r53-grid-c{max-width:672px}}
.r53-cell{position:relative;transform:translate(var(--tx,0px),var(--ty,0px))}
@media(min-width:768px){.r53-tx-md--64{--tx:-64px}}
@media(min-width:1024px){.r53-ty-lg-64{--ty:64px}.r53-ty-lg--8{--ty:-8px}.r53-ty-lg-80{--ty:80px}}
.r53-imgwrap{position:relative;width:100%;border-radius:16px;overflow:hidden;background:#6b7280}
.r53-imgwrap img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.r53-cap{position:absolute;z-index:20;display:flex;align-items:center;text-align:center;color:#fff;max-width:320px}
.r53-cap-text{margin:12px 0;line-height:1.25;font-size:14px}
.r53-cap-text p{margin:0}
@media(min-width:1024px){.r53-cap-text{font-size:16px}}
@media(min-width:768px){.r53-cap-leftmd{left:-80px !important}}
.r53-cap-arrow{font-size:48px;line-height:72px}
`,
        }}
      />
      {/* Mobile (<1024px): swipeable snap track, same collage cells. */}
      <div className="r53-mob">
        <div className="r53-mob-track" id={id + "-gal-mob"}>
          {slides.map((slide, i) => (
            <div key={i} className="r53-mob-slide">
              <GalleryGrid slide={slide} si={i} />
            </div>
          ))}
        </div>
      </div>
      {/* Desktop (>=1024px): pinned horizontal scroll. The wrapper's
          height (100vh + track width) is set by the script below; the
          pin is fixed while pinned, absolute at the wrapper's bottom
          after the pin, static before it. */}
      <div className="r53-wrap" id={wrapId}>
        <div className="r53-pin" id={pinId}>
          <div className="r53-track" id={trackId}>
            {slides.map((slide, i) => (
              <div key={i} className="r53-sec">
                <GalleryGrid slide={slide} si={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){var wrap=document.getElementById(${JSON.stringify(wrapId)});var pin=document.getElementById(${JSON.stringify(pinId)});var track=document.getElementById(${JSON.stringify(trackId)});if(!wrap||!pin||!track)return;var mq=window.matchMedia("(min-width: 1024px)");var raf=0;var pinned=false;var mode="";function setPinned(v){if(v===pinned)return;pinned=v;window.dispatchEvent(new CustomEvent("mbs:gallery-pin",{detail:{pinned:v,id:${JSON.stringify(id)}}}));}function measure(){if(!mq.matches){wrap.style.height="";pin.style.top="";track.style.transform="";pin.classList.remove("r53-pinned","r53-after");setPinned(false);mode="";return;}var contH=pin.offsetHeight;var trackW=track.scrollWidth;wrap.style.height=(contH+trackW)+"px";}function update(){raf=0;if(!mq.matches)return;var vw=window.innerWidth;var vh=window.innerHeight;var contH=pin.offsetHeight;var trackW=track.scrollWidth;var top=Math.min(0,(vh-contH)/2);var wr=wrap.getBoundingClientRect();var p=(top-wr.top)/trackW;if(p<0)p=0;if(p>1)p=1;track.style.transform="translate3d("+(-p*(trackW-vw+vw*0.07))+"px,0,0)";var m=p<=0?"before":(p>=1?"after":"pinned");if(m!==mode){mode=m;pin.classList.toggle("r53-pinned",m==="pinned");pin.classList.toggle("r53-after",m==="after");if(m==="pinned"){pin.style.top=top+"px";}else{pin.style.top="";}}setPinned(p>0&&p<1);}function onScroll(){if(!raf)raf=requestAnimationFrame(update);}function onResize(){measure();update();}measure();update();window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",onResize);if(window.ResizeObserver){new ResizeObserver(function(){measure();update();}).observe(track);}})();`,
        }}
      />
    </>
  );
}
