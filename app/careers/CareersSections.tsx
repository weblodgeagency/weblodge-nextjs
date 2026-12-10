// Shared /careers + /careers/<slug>/ sections (R24-C, item 6c): the
// team panel, atmosphere gallery, team carousel, Meet the Boss,
// footer and the page-local style/script are copied verbatim from
// app/careers/page.tsx (fresh live /careers HTML, round 23) — the
// live job pages carry the same sections as /careers. (R33: the
// atmosphere gallery is a SINGLE set — the R24-C "x2" misread live's
// two breakpoint variants; see AtmosphereGallery below. R31: the team
// carousel is NOT x2 — live's Swiper loop gives 17 on /careers and
// 14 on job pages; see TeamCarouselSection and app/careers/page.tsx.)
import GooeyButton from "../components/GooeyButton";
import PhotoStrip from "../components/PhotoStrip";
import { TeamCard } from "../meet-the-team/page";
import {
  TEAM_QUOTES,
  TEAM_PROFILES,
  TEAM_VIDEOS,
  TEAM_STILLS,
  GALLERY,
  TEAM_CAROUSEL,
  ANDY_IMG,
  LINKEDIN_PATH,
  AI_LINKS,
} from "../data/careers";

const ARROW_PATH =
  "M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z";

function GooeyPill({
  href,
  children,
  chevronDown,
  external,
}: {
  href: string;
  children: React.ReactNode;
  chevronDown?: boolean;
  external?: boolean;
}) {
  return (
    <span style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        style={{ display: "inline-flex", position: "relative", filter: "url(#car-gooey-filter)", textDecoration: "none" }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", background: "var(--lime)", color: "var(--text)", fontSize: 16, fontWeight: 700, lineHeight: 1.25, padding: "8px 20px", borderRadius: 999, whiteSpace: "nowrap", overflow: "hidden" }}>{children}</span>
        <span aria-hidden="true" style={{ background: "var(--lime)", flexShrink: 0, overflow: "hidden", display: "inline-flex", alignItems: "center", justifyContent: "center", marginLeft: -4, borderRadius: 999, width: 36, height: 36 }} />
      </a>
      <span aria-hidden="true" style={{ position: "absolute", top: 0, right: 0, width: 36, height: 36, display: "inline-flex", alignItems: "center", justifyContent: "center", zIndex: 20 }}>
        <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" style={chevronDown ? { transform: "rotate(90deg)" } : undefined}>
          <path d={ARROW_PATH} />
        </svg>
      </span>
    </span>
  );
}

// Page-local rules (same <style> pattern as /careers and /culture).
export function CareersStyles() {
  return (
    <>
            <style dangerouslySetInnerHTML={{ __html: `
      /* Page-local rules (globals.css is owned by another worker this round;
         same <style> pattern as /culture). Team-panel / video / gallery rules
         are the live /culture ones — the careers sections share them. */
      .r8-team-hover-stack{display:none}@media(min-width:1280px){.r8-team-hover-stack{display:flex}}.r8-team-card:hover .r8-team-hover-stack img{animation:none!important;opacity:1!important}
      .car-hero{text-align:center}
      .car-hero h1{justify-content:center}
      /* R40-B: live's scale for this H2 (fresh live /careers/ HTML +
         live CSS: text-2-5xl | md:text-3xl | lg:text-4xl | 2xl:text-6xl |
         4xl:text-7xl, max-w-xl | md:max-w-md | xl:max-w-3xl, tracking-tight,
         text-balance; live breakpoints 2xl=1450, 4xl=2100). The old
         60px/900px at >=1536px rendered one line at 1920; live renders
         72px in 768px, balanced to "Embrace life at / MadeByShape.". */
      .car-hero-h2{font-size:36px;line-height:1;letter-spacing:-.025em;font-weight:700;margin:0 auto;max-width:576px;text-wrap:balance}
      @media(min-width:768px){.car-hero-h2{font-size:30px;max-width:448px}}
      @media(min-width:1024px){.car-hero-h2{font-size:36px}}
      @media(min-width:1280px){.car-hero-h2{max-width:768px}}
      @media(min-width:1450px){.car-hero-h2{font-size:72px}}
      @media(min-width:2100px){.car-hero-h2{font-size:80px}}
      .car-hero-collage{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-top:48px;padding-bottom:8px}
      .car-hero-collage::-webkit-scrollbar{display:none}
      .car-hero-collage img{flex:0 0 auto;width:320px;height:240px;object-fit:cover;border-radius:16px;scroll-snap-align:start}
      @media(min-width:1280px){.car-hero-collage img{height:320px;border-radius:24px}}
      .r17-team-panel{background:var(--lime);color:#010202;border-radius:24px;padding:24px}
      @media(min-width:1024px){.r17-team-panel{padding:48px;border-radius:32px}}
      .r17-team-panel h2{color:#010202}
      .r17-thumbs{display:flex;gap:6px;margin-bottom:32px;flex-wrap:wrap}
      .r17-thumb{display:inline-flex;width:44px;height:44px;border-radius:12px;overflow:hidden;padding:0;border:2px solid transparent;background:none;cursor:pointer;flex-shrink:0;text-decoration:none}
      @media(min-width:1024px){.r17-thumb{width:56px;height:56px}}
      .r17-thumb img{width:100%;height:100%;object-fit:cover;display:block}
      .r17-thumb-active{border-color:#010202}
      .r17-team-quote{font-size:clamp(22px,2.6vw,40px);line-height:1.15;letter-spacing:-.02em;font-weight:700;margin:0 0 16px}
      .r18-quotes{overflow:hidden}
      .r18-quotes-track{display:flex;transition:transform .5s ease;cursor:pointer} /* R32: cursor:pointer — live marks the job-page quotes track [clickable]; the empty listener is wired in CareersScript below. */
      .r18-quote-slide{flex:0 0 100%;min-width:0}
      .r18-vid-thumb{position:absolute;inset:0;z-index:20;transition:opacity 1s}
      .r18-vid-thumb img{width:100%;height:100%;object-fit:cover;display:block}
      .r18-vid-play{position:absolute;inset:0;z-index:30;display:flex;align-items:flex-end;justify-content:flex-end;padding:12px;transition:opacity .3s}
      .r18-vid-play-circle{width:56px;height:56px;border-radius:50%;background:var(--lime);color:#010202;display:flex;align-items:center;justify-content:center;flex-shrink:0}
      @media(min-width:768px){.r18-vid-play-circle{width:64px;height:64px}}
      .r18-vid-pause{position:absolute;inset:0;z-index:30;opacity:0;pointer-events:none}
      .r18-vid-timer{position:absolute;bottom:24px;left:12px;z-index:40;color:#fff;font-size:14px;line-height:1.2;opacity:0;pointer-events:none;transition:opacity .3s}
      @media(min-width:1024px){.r18-vid-timer{bottom:32px;left:16px}}
      .r18-vid-cell.r18-playing .r18-vid-timer{opacity:1;pointer-events:auto}
      .r18-vid-cell.r18-playing .r18-vid-thumb{opacity:0;pointer-events:none}
      .r18-vid-cell.r18-playing .r18-vid-play{opacity:0;pointer-events:none}
      .r18-vid-cell.r18-playing .r18-vid-pause{opacity:1;pointer-events:auto}
      .r17-team-who{font-weight:700}
      .r17-team-role{color:rgba(1,2,2,.6)}
      .r17-video-row{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-top:32px;padding-bottom:8px}
      .r17-video-row::-webkit-scrollbar{display:none}
      .r17-video-cell{position:relative;flex:0 0 min(300px,78%);scroll-snap-align:start;aspect-ratio:3/4;border-radius:24px;overflow:hidden;background:#010202}
      @media(min-width:768px){.r17-video-cell{aspect-ratio:9/16}}
      .r17-video-cell video,.r17-video-cell img{width:100%;height:100%;object-fit:cover;display:block}
      .r17-dark{background:#010202;color:#fff;border-radius:24px;padding:64px 0}
      @media(min-width:1024px){.r17-dark{border-radius:32px}}
      .r17-dark h2{color:#fff}
      .r17-dark .section-sub{color:rgba(255,255,255,.75)}
      .r17-track{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:8px}
      .r17-track::-webkit-scrollbar{display:none}
      .r17-track>*{flex:0 0 min(400px,84%);scroll-snap-align:start}
      .r17-gal-slide{flex:0 0 100%;scroll-snap-align:start}
      .r17-gal-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
      .r17-gal-cell img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;border-radius:16px}
      .r17-gal-cap{display:block;color:#fff;font-size:15px;text-align:center}
      .r17-gal-cap-up{margin:0 0 8px}
      .r17-gal-cap-down{margin:8px 0 0}
      .r17-gal-arrow{display:block;font-size:36px;line-height:1.2}
      .r18-sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
      .car-job{display:flex;align-items:center;gap:16px;flex-wrap:wrap;background:var(--panel);border-radius:24px;padding:20px;text-decoration:none;color:var(--text)}
      @media(min-width:1024px){.car-job{padding:24px 40px;border-radius:32px;flex-wrap:nowrap}}
      .car-job-pill{display:inline-block;border-radius:999px;padding:2px 8px;font-size:14px;background:#4b5563;color:#fff;flex-shrink:0}
      .car-job-pill-open{background:var(--lime);color:var(--text)}
      .car-job-title{font-size:18px;flex:1 1 auto}
      .car-job-type{font-weight:300;flex-shrink:0}
      .car-job-arrow{width:40px;height:40px;border-radius:50%;background:#4b5563;color:#fff;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}
      /* Round 39 (item 5): "Meet the Boss" is a GRID, not a flex row —
      the DOM order must be image, heading, Follow link (as on live)
      while the visual order stays heading left, name + Follow pill
      middle, image right. Grid areas place the three DOM-ordered
      children visually; the 1fr spacer column absorbs the free space
      exactly like the old space-between row. Desktop follow↔image gap
      is 24px (the old inner-group gap): the 32px column gap minus the
      image's -8px left margin. Mobile stacks the heading over the
      follow + image row (24px gap), as the old column + inline-flex
      group did. The heading carries justify-self:center so that on
      mobile — where its cell spans both columns — it shrink-to-fits
      and centres exactly like the old centred flex item (on desktop
      its auto column is already content-width, so this is a no-op). */
      .car-notyou{background:var(--panel);border-radius:24px;padding:20px;display:grid;grid-template-areas:"heading heading" "follow image";grid-template-columns:auto auto;column-gap:24px;row-gap:32px;justify-content:center;align-items:center}
      @media(min-width:768px){.car-notyou{padding:32px;border-radius:32px;grid-template-areas:"heading . follow image";grid-template-columns:auto 1fr auto auto;column-gap:32px;row-gap:0;justify-content:stretch}}
      .car-notyou-img{width:112px;height:112px;border-radius:16px;overflow:hidden;flex-shrink:0}
      @media(min-width:768px){.car-notyou-img{margin-left:-8px}}
      @media(min-width:1024px){.car-notyou-img{width:176px;height:176px;border-radius:24px}}
      .car-notyou-img img{width:100%;height:100%;object-fit:cover;display:block}
      .car-benefit-grid{display:flex;flex-wrap:wrap;margin:0 -8px -48px}
      .car-benefit{flex:0 0 100%;padding:0 8px}
      @media(min-width:768px){.car-benefit{flex-basis:50%}}
      @media(min-width:1024px){.car-benefit{flex-basis:33.333%}}
      .car-benefit-inner{display:flex;flex-direction:column;align-items:flex-start;border-bottom:1px solid #d1d5db;padding-bottom:32px;margin-bottom:32px}
      @media(min-width:1024px){.car-benefit-inner{padding-bottom:48px;margin-bottom:48px}}
      .car-benefit-icon{width:40px;height:40px;border-radius:12px;background:var(--lime);color:#010202;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;margin-bottom:12px}
      @media(min-width:2100px){.car-benefit-icon{width:48px;height:48px}}
      .car-benefit h2{color:#fff;font-size:20px;line-height:1.2;letter-spacing:-.02em;font-weight:700;margin:0 0 24px}
      @media(min-width:1280px){.car-benefit h2{font-size:24px}}
      .car-benefit p{color:rgba(255,255,255,.75);margin:0}
      .car-team-track{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:8px}
      .car-team-track::-webkit-scrollbar{display:none}
      .car-team-track>*{flex:0 0 min(320px,80%);scroll-snap-align:start}
      /* R25 item 10: live job-page hero — full-bleed photo 60vh | lg 70vh,
         top gradient, dark pill in the bottom-right white notch box. */
      .car-job-hero{position:relative;overflow:hidden;display:flex;align-items:flex-end;background:#f5f5f5;height:60vh;padding:0}
      /* (padding:0 — the global section rule is 96px 0, which would
         lift the in-flow title block 96px off the hero bottom; live's
         hero div has no padding, title margin-box flush at 70vh.) */
      @media(min-width:1024px){.car-job-hero{height:70vh}}
      .car-job-hero-grad{position:absolute;top:0;left:0;width:100%;height:240px;opacity:.8;z-index:20;background:linear-gradient(to bottom,#010202,transparent);pointer-events:none}
      .car-job-hero-img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;z-index:10}
      .car-job-hero-cta{position:absolute;bottom:0;right:0;z-index:20;padding:16px 32px 0 16px;background:#fff;border-top-left-radius:16px}
      @media(min-width:1024px){.car-job-hero-cta{border-top-left-radius:24px}}
      .car-job-hero-notch{position:absolute;bottom:-1px;left:1px;width:40px;height:40px;transform:translateX(-100%) rotate(180deg);color:#fff}
      @media(min-width:1024px){.car-job-hero-notch{width:48px;height:48px}}
      /* Pills + gooey H2 below the hero. */
      .car-job-titlewrap{position:relative;z-index:30;margin-bottom:64px}
      .car-job-titlebox{display:flex;flex-direction:column;align-items:flex-start;max-width:576px;margin:24px 8px}
      @media(min-width:1024px){.car-job-titlebox{margin:40px}}
      .car-job-pills{position:relative;z-index:10;margin-bottom:8px}
      @media(min-width:1024px){.car-job-pills{margin-bottom:14px}}
      .car-job-pills-tab{position:absolute;bottom:0;left:0;z-index:20;width:12px;height:28px;background:#fff;transform:translateY(50%)}
      .car-job-pills-inner{display:inline-flex;align-items:center;gap:8px;padding:4px 16px 0;background:#fff;border-radius:12px 12px 0 0;position:relative}
      @media(min-width:1024px){.car-job-pills-inner{gap:12px;padding-top:8px}}
      .car-job-pills-notch{position:absolute;bottom:2px;right:0;width:24px;height:24px;transform:translateX(100%) rotate(180deg);color:#fff}
      .car-job-pill-item{color:#010202;font-size:14px;font-weight:300;line-height:1.5;white-space:nowrap}
      @media(min-width:1024px){.car-job-pill-item{font-size:16px}}
      .car-job-pill-dot{width:6px;height:6px;border-radius:50%;background:#010202;flex-shrink:0}
      .car-job-pill-dot-loc,.car-job-pill-loc{display:none}
      @media(min-width:1024px){.car-job-pill-dot-loc,.car-job-pill-loc{display:inline-flex}}
      .car-job-h2{margin:0;display:inline;background:#fff;padding:8px 0;box-decoration-break:clone;-webkit-box-decoration-break:clone;font-size:27.6px;line-height:1;letter-spacing:-.02em;font-weight:700;color:#010202;filter:url(#car-goo-filter)}/* R46 Worker C (item 13): was url(#car-gooey-filter) — its feBlend undid the rounding; live's #goo has no feBlend. */
      @media(min-width:768px){.car-job-h2{font-size:32px}}
      @media(min-width:1024px){.car-job-h2{font-size:48px;padding:12px 0}}
      @media(min-width:1450px){.car-job-h2{font-size:60px}}
      @media(min-width:2100px){.car-job-h2{font-size:72px}}
      .car-job-h2-line{display:inline;position:relative;padding-left:12px;white-space:nowrap}
      @media(min-width:1024px){.car-job-h2-line{padding-left:20px}}
      /* Two-column rich text: sticky sidebar + content. */
      .car-job-body{padding:80px 0}
      @media(min-width:1024px){.car-job-body{padding:96px 0}}
      @media(min-width:1450px){.car-job-body{padding:128px 0}}
      @media(min-width:2100px){.car-job-body{padding:160px 0}}
      .car-job-layout{display:flex;flex-direction:column;align-items:flex-start}
      @media(min-width:1024px){.car-job-layout{flex-direction:row;align-items:stretch;gap:24px}}
      @media(min-width:1280px){.car-job-layout{gap:32px}}
      .car-job-side{width:100%;padding:0 8px;margin-bottom:40px}
      @media(min-width:1024px){.car-job-side{flex:0 1 384px;padding:0 12px;margin-bottom:0}}
      @media(min-width:1280px){.car-job-side{padding:0 16px}}
      @media(min-width:2100px){.car-job-side{flex-basis:512px}}
      .car-job-sticky{position:sticky;top:112px;display:flex;flex-direction:column;gap:20px}
      .car-job-content{width:100%;min-width:0;padding:0 8px}
      @media(min-width:1024px){.car-job-content{flex:0 1 62.5%;padding:0 12px}}
      @media(min-width:1280px){.car-job-content{padding:0 16px}}
      @media(min-width:2100px){.car-job-content{flex-basis:56.25%}}
      .car-job-join{position:relative;display:none;width:100%;margin-top:16px;overflow:hidden;border-radius:16px;background:var(--lime)}
      @media(min-width:1024px){.car-job-join{display:flex;flex-wrap:wrap}}
      .car-job-join-img{position:relative;width:96px;flex-shrink:0}
      .car-job-join-img img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;display:block}
      .car-job-join-text{flex:1;display:inline-flex;flex-wrap:wrap;align-items:center;padding:24px;min-width:0}
      .car-job-join-eyebrow{font-weight:300;font-size:14px;margin-bottom:8px;width:100%}
      .car-job-join-h{margin:0 0 20px;font-size:20px;line-height:1;letter-spacing:-.02em;font-weight:700;color:#010202;width:100%}
      @media(min-width:1280px){.car-job-join-h{font-size:32px}}
      @media(min-width:2100px){.car-job-join-h{font-size:40px}}
      /* Round 39 (check 38, item 2): the "Join us!" card close link —
      live's absolute top-0 right-0 w-10 h-10 flex-centered X (w-3
      h-3), first child of the card. No text, no accessible name. */
      .car-job-join-close{position:absolute;top:0;right:0;width:40px;height:40px;display:flex;align-items:center;justify-content:center;color:inherit;z-index:1}
      .car-job-join-close svg{width:12px;height:12px}
      .car-job-toc{width:100%;border-radius:16px;background:var(--panel);overflow:hidden}
      .car-job-toc-label{font-size:14px;font-weight:300;color:#676767;margin:20px 0 12px;padding:0 20px}
      .car-job-toc-list{padding:0 20px 20px}
      .car-job-toc-list ul{list-style:none;margin:0;padding:0}
      .car-job-toc-item{position:relative;line-height:1.25;margin-bottom:4px;padding:2px 0;transition:transform .5s}
      .car-job-toc-item.car-job-toc-shift{transform:translateX(12px)}
      .car-job-toc-bar{position:absolute;top:0;left:-32px;width:4px;height:100%;background:#010202}
      .car-job-toc-link{color:var(--text);text-decoration:none}
      @media(min-width:1280px){.car-job-toc-link:hover{text-decoration:underline}}
      .car-job-toc-link.car-job-toc-active{text-decoration:underline}
      .car-job-tocwrap{display:flex;flex-direction:column;margin-top:-40px}
      @media(min-width:1024px){.car-job-tocwrap{margin-top:-80px}}
      .car-job-block{margin-top:40px}
      @media(min-width:1024px){.car-job-block{margin-top:80px}}
      .car-job-intro-h{margin:0 0 12px;font-size:32px;line-height:1.15;letter-spacing:-.02em;font-weight:700;color:#010202}
      @media(min-width:2100px){.car-job-intro-h{font-size:40px}}
      .car-job-sec-h{margin:0 0 40px;font-size:24px;line-height:1.15;letter-spacing:-.02em;font-weight:700;color:#010202;text-wrap:balance}
      @media(min-width:768px){.car-job-sec-h{font-size:36px}}
      @media(min-width:1280px){.car-job-sec-h{font-size:40px}}
      @media(min-width:2100px){.car-job-sec-h{font-size:48px}}
      .car-job-p{font-size:16px;line-height:28px;font-weight:300;color:#010202;margin:0 0 24px;max-width:720px}
      @media(min-width:1280px){.car-job-p{font-size:18px}}
      /* R32 (Worker C): inline rich-text links in job copy — live's
         link style (Content Writer: SEO, Craft CMS, "what she's
         learnt…"): underline + grey-50 pill background, rounded-md,
         lime background on hover at xl (live: underline, bg-gray-50,
         xl:hover:bg-primary-600, target _blank). */
      .car-job-p a{color:inherit;text-decoration:underline;text-underline-offset:2px;background:#f9fafb;border-radius:6px;padding:2px 4px;transition:background-color .5s}
      @media(min-width:1280px){.car-job-p a:hover{background:var(--lime)}}
      .car-job-toc-anchor{position:relative;padding-top:112px;margin-top:-112px}
      /* R26 item 10c: inline description images — live's rounded image
         block (rounded-2xl | lg:rounded-3xl, 66.5625% aspect, lazy). */
      .car-job-inline-img{position:relative;overflow:hidden;border-radius:16px;background:#f5f5f5;aspect-ratio:2000/1333}
      @media(min-width:1024px){.car-job-inline-img{border-radius:24px}}
      .car-job-inline-img>img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;display:block}
      /* R26 item 10c: "Our Studio in Manchester" block — image with
         white corner cutouts (top-left + bottom-right, with the live
         quarter-circle notch svgs) and the lime caption card overlaid
         bottom-left on desktop, stacked below the image on mobile. */
      .car-job-studio{margin-top:40px;margin-bottom:40px}
      @media(min-width:1024px){.car-job-studio{margin-top:80px;margin-bottom:80px}}
      .car-job-studio-imgwrap{position:relative;overflow:hidden;border-radius:16px;background:#f5f5f5;aspect-ratio:2000/1333}
      @media(min-width:1024px){.car-job-studio-imgwrap{border-radius:24px}}
      .car-job-studio-imgwrap>img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;display:block}
      .car-job-studio-corner{position:absolute;z-index:20;width:80px;height:56px;background:#fff;color:#fff}
      @media(min-width:1024px){.car-job-studio-corner{width:128px;height:80px}}
      .car-job-studio-corner-tl{top:0;left:0;border-bottom-right-radius:16px}
      @media(min-width:1024px){.car-job-studio-corner-tl{border-bottom-right-radius:24px}}
      .car-job-studio-corner-br{bottom:0;right:0;border-top-left-radius:16px}
      @media(min-width:1024px){.car-job-studio-corner-br{border-top-left-radius:24px}}
      .car-job-studio-notch{position:absolute;width:40px;height:40px}
      @media(min-width:1024px){.car-job-studio-notch{width:48px;height:48px}}
      .car-job-studio-notch-bl{bottom:-1px;left:-1px;transform:translateY(100%)}
      .car-job-studio-notch-tr{top:-1px;right:1px;transform:translateX(100%)}
      .car-job-studio-notch-tl{top:1px;right:-1px;transform:translateY(-100%) rotate(180deg)}
      .car-job-studio-notch-br{bottom:-1px;left:1px;transform:translateX(-100%) rotate(180deg)}
      .car-job-studio-cap{position:absolute;bottom:0;left:0;z-index:30;display:none;width:100%;padding:20px 144px 20px 20px}
      @media(min-width:1024px){.car-job-studio-cap{display:block}}
      .car-job-studio-capm{margin-top:20px}
      @media(min-width:1024px){.car-job-studio-capm{display:none}}
      .car-job-studio-card{width:100%;max-width:576px;background:var(--lime);border-radius:16px;padding:24px 40px 24px 24px}
      .car-job-studio-h{font-size:20px;line-height:1.25;letter-spacing:-.02em;font-weight:700;color:#010202;margin:0 0 8px;text-wrap:balance}
      @media(min-width:1280px){.car-job-studio-h{font-size:24px}}
      @media(min-width:2100px){.car-job-studio-h{font-size:32px}}
      .car-job-studio-row{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between}
      @media(min-width:1024px){.car-job-studio-row{flex-direction:row;align-items:center}}
      .car-job-studio-addr{display:inline-flex;gap:12px;padding-right:32px;max-width:320px}
      .car-job-studio-pin{width:12px;height:16px;flex-shrink:0;margin-top:4px}
      .car-job-studio-addr-p{font-size:16px;line-height:28px;font-weight:300;color:#010202;margin:0 0 24px}
      @media(min-width:1280px){.car-job-studio-addr-p{font-size:18px}}
      .car-job-studio-btn{flex-shrink:0;width:100%;margin-top:12px}
      @media(min-width:1024px){.car-job-studio-btn{width:auto;margin-top:0}}
      /* R26 item 10c: sticky Share rail — live's third flex child of
         the row (hidden below lg). R26 item 10a note: .car-job-side /
         .car-job-content are now shrinkable (flex 0 1 …) so the rail
         fits below ~1750px, as on live (live's columns shrink too). */
      .car-job-share{display:none}
      @media(min-width:1024px){.car-job-share{display:block;flex-shrink:0;padding:0 12px}}
      @media(min-width:1280px){.car-job-share{padding:0 16px}}
      .car-job-share-sticky{position:sticky;top:112px}
      .car-job-share-label{font-size:14px;font-weight:300;color:#676767;margin-bottom:8px}
      .car-job-share-btns{display:inline-flex;flex-direction:column;align-items:flex-start;gap:6px}
      .car-job-share-btn{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;background:var(--lime);color:#010202;text-decoration:none}
      @media(min-width:1280px){.car-job-share-btn:hover{background:#010202;color:#fff}}
      .car-job-share-ic{width:14px;height:14px}
      .car-job-share-copywrap{position:relative;display:inline-flex}
      .car-job-share-copied{position:absolute;bottom:0;left:50%;transform:translate(-50%,40px);padding-top:12px;font-size:12px;letter-spacing:-.02em;line-height:1.25;white-space:nowrap;opacity:0;transition:opacity .3s,transform .3s;pointer-events:none;color:var(--text)}
      .car-job-share-copied.on{opacity:1;transform:translate(-50%,24px)}
      ` }} />
            <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
              <defs>
                <filter id="car-gooey-filter" colorInterpolationFilters="sRGB">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
                  <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="buttonFilter" />
                  <feComposite in="SourceGraphic" in2="buttonFilter" operator="atop" />
                  <feBlend in="SourceGraphic" in2="buttonFilter" />
                </filter>
                {/* R46 Worker C (item 13): live's job H2 uses its #goo
                    filter — feGaussianBlur 6, feColorMatrix 19/-9,
                    feComposite with SourceGraphic ATOP goo, and NO
                    feBlend (fresh live job HTML 2026-12-10; also
                    live-app.css: the filter:none rule is inside
                    @supports (-moz-appearance:none), i.e. Firefox-only —
                    in Chromium the #goo filter applies). The composite
                    order matters: SourceGraphic atop the thresholded goo
                    keeps the TEXT sharp and lets the rounded thresholded
                    blob show only as the fringe that rounds the card's
                    corners. The first version had the composite reversed
                    (goo atop SourceGraphic), which blurred the text into
                    mush. #car-gooey-filter stays for the GooeyPill
                    buttons (where feBlend is correct). */}
                <filter id="car-goo-filter" colorInterpolationFilters="sRGB">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
                  <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />
                  <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                </filter>
              </defs>
            </svg>
    </>
  );
}

export function TeamPanel() {
  return (
    <section>
      <div className="container">
        <div className="r17-team-panel">
          <h2 className="section-title">Don&rsquo;t take our word for it, hear it from them</h2>
          <div className="r17-thumbs">
            {TEAM_PROFILES.map((p, i) => (
              <a key={p.src} href="#" className={"r17-thumb" + (i === 0 ? " r17-thumb-active" : "")} data-quote-btn={String(i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.alt} loading="lazy" />
              </a>
            ))}
          </div>
          <div className="r18-quotes">
            {/* R27 item 5d: tabindex="-1" on this track — the deepest
                shared ancestor of the five team-quote h2s — forces it
                into the live browser's AX tree as one shared generic
                (same mechanism as round 26 Worker A on /about stats
                and /culture quotes: a focusable element is exposed as
                a generic in every Chrome version and every AX-dump
                method; tabindex -1 keeps it out of the tab order and
                keeps role generic. Live groups the five quote headings
                in one generic; the replica had five top-level headings.
                No visual change. Do NOT remove it. */}
            <div className="r18-quotes-track" id="car-quotes-track" tabIndex={-1}>
              {TEAM_QUOTES.map((q) => (
                <div key={q.name} className="r18-quote-slide">
                  <h2 className="r17-team-quote">{q.quote}</h2>
                  <div className="r17-team-who">{q.name}</div>
                  <div className="r17-team-role">{q.role}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="r17-video-row">
            {TEAM_VIDEOS.map((v, i) => (
              <div key={v.src} className="r17-video-cell r18-vid-cell" data-vid-cell={"car-team-video-" + i}>
                <div className="r18-vid-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={v.thumb} alt={v.thumbAlt} loading="lazy" />
                </div>
                <video id={"car-team-video-" + i} muted playsInline controlsList="nodownload nofullscreen noremoteplayback" preload="metadata">
                  <source src={v.src} type="video/mp4" />
                </video>
                <a href="#" className="r18-vid-play" data-vid-toggle={"car-team-video-" + i}>
                  <span className="r18-sr-only">Toggle play/pause</span>
                  <span className="r18-vid-play-circle" aria-hidden="true">
                    <svg width="12" height="16" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true"><path d="M384 256L0 32v448l384-224z" /></svg>
                  </span>
                </a>
                <a href="#" className="r18-vid-pause" data-vid-toggle={"car-team-video-" + i}>
                  <span className="r18-sr-only">Toggle play/pause</span>
                </a>
                <div className="r18-vid-timer" data-vid-timer={"car-team-video-" + i}>00:00</div>
              </div>
            ))}
            {TEAM_STILLS.map((s) => (
              <div key={s.src} className="r17-video-cell">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
                </div>
    </section>
  );
}


// Round 41: live's gallery captions carry a <br/> in two of them
// ("We rented a mansion<br/>to work from",
// "Team trip to Dublin<br/>(it was a heavy one)" — fresh live /careers/
// HTML, offsets 152244 and 166476; the only two <p> with <br/> in live's
// gallery). Captions store the break as "\n"; render it as a real <br/>
// so the two lines match live. Other captions have no "\n" and render
// exactly as before.
function captionLines(caption: string) {
  return caption.split("\n").map((line, i) => (
    <span key={i}>
      {i > 0 && <br />}
      {line}
    </span>
  ));
}

export function AtmosphereGallery() {
  return (
    <section>
      <div className="container">
                  <div className="r17-dark">
        <div className="container">
          <h2 className="section-title">Feel the atmosphere</h2>
          <p className="section-sub" style={{ maxWidth: 720 }}>
            We&rsquo;re not just the pixel pushers or tech wizards we look from the outside. We have talents, hobbies, aspirations, dreams - we&apos;re just a bunch of talented, creative people making great things together and having some fun along the way, and boy do we know how to have a laugh.
          </p>
          <div className="r17-track" id="car-gal-track">
            {/* R33 (Worker B): SINGLE set. The R24-C x2 was a misread of
                fresh live HTML (2026-12-09): live serves the 31 gallery
                images twice ONLY because it renders two breakpoint
                variants — a mobile Swiper (lg:hidden) AND the desktop
                pinned-scroll collage — of which exactly one is visible
                at any viewport, so live's desktop AX tree shows each
                image once. The replica rendered [...GALLERY,
                ...GALLERY] in ONE always-visible track, so desktop AX
                saw every image twice (check 32 fail 5, dup=1/2, 2/2).
                Live's served HTML has 9 slides / 31 images per
                variant; the replica now renders the same 9/31 once. */}
            {GALLERY.map((slide, i) => (
              <div key={i} className="r17-gal-slide">
                <div className="r17-gal-grid">
                  {slide.map((im) => (
                    <figure key={im.src} className="r17-gal-cell" style={{ margin: 0 }}>
                      {im.caption && im.arrow === "☝️" ? (
                        <figcaption className="r17-gal-cap r17-gal-cap-up">
                          <span>{captionLines(im.caption)}</span>
                          <span className="r17-gal-arrow">☝️</span>
                        </figcaption>
                      ) : null}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={im.src} alt={im.alt} loading="lazy" />
                      {im.caption && im.arrow === "👇" ? (
                        <figcaption className="r17-gal-cap r17-gal-cap-down">
                          <span className="r17-gal-arrow">👇</span>
                          <span>{captionLines(im.caption)}</span>
                        </figcaption>
                      ) : null}
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
                  </div>
                </div>
    </section>
  );
}

// R27 item 5c: the job-pages "Meet your future mates" carousel —
// live's job pages carry 6 profiles (Jason, Tom, Jo, Nick, Ella, Joe,
// in that order), not the 9 of /careers (see the note in
// TeamCarouselSection below). Derived from the shared 9-member
// TEAM_CAROUSEL so the member data stays single-sourced.
const JOB_TEAM_CAROUSEL = ["jason-mayo", "tom-pickering", "jo-edwards", "nick-kingan", "ella-dawson", "joe-buckley"]
  .map((slug) => TEAM_CAROUSEL.find((m) => m.slug === slug)!)
  .filter(Boolean);

export function TeamCarouselSection() {
  return (
          <section>
            <div className="container">
              <span className="section-label">
                <span className="dot" /> Our Team
              </span>
              <h2 className="section-title">Meet your future<br />mates (colleagues)</h2>
              <div className="car-team-track" id="car-team-track">
                {/* R31 (check 30): live's JOB-page carousel is Swiper
                    loop with loopedSlides=4 — fresh live job HTML (r25)
                    holds 6 slides (Jason, Tom, Jo, Nick, Ella, Joe)
                    and Swiper prepends clones of the LAST 4 and
                    appends clones of the FIRST 4, so the browser DOM
                    holds 14: Jo x3, Nick x3, Jason/Tom/Ella/Joe x2
                    (check 30's DOM count). The round-30 "6 members x3
                    = 18" reading was WRONG — live has 8 clones, not
                    12. Same mechanism as /careers (17 there: Ella x1,
                    others x2) — see app/careers/page.tsx. Clones are
                    rendered in live's exact DOM order with
                    .swiper-slide-duplicate; flex `order` keeps the
                    visible start on the first original (Jason). */}
                {[...JOB_TEAM_CAROUSEL.slice(-4), ...JOB_TEAM_CAROUSEL, ...JOB_TEAM_CAROUSEL.slice(0, 4)].map((m, i) => (
                  <TeamCard
                    key={`${m.slug}-${i}`}
                    member={m}
                    duplicate={i < 4 || i >= 10}
                    order={i < 4 ? 1 : i >= 10 ? 2 : undefined}
                  />
                ))}
              </div>
              <div style={{ marginTop: 32 }}>
                <GooeyButton href="/meet-the-team/">Meet the whole team</GooeyButton>
              </div>
            </div>
    </section>
  );
}

// "Meet the Boss" (Andy) as on the live job pages: the same Andy
// image + "Follow Andy on" LinkedIn pill as the /careers
// "Not for you?" block, under the "Meet the Boss" heading.
// Round 38: live puts the Andy image BEFORE the heading in DOM order
// (fresh live /careers/content-writer/ HTML: image card, then <h2>),
// so the image group is first in the DOM here — the visual layout
// is unchanged, only the accessibility-tree order changes.
// Round 39 (check 38, item 5): the Follow link was still BEFORE the
// image in the replica's DOM (inside the image group, ahead of the
// <img>), while live's DOM order is image, heading, Follow link
// (fresh live /careers/content-writer/ + /careers/content-strategist/
// HTML, 2026-12-10: image bytes 376678/383521, h2 378501/385344,
// "Follow Andy on" 379546/386389). The three parts are now three
// direct grid children in live's DOM order — image, heading, name +
// Follow pill — and the .car-notyou grid areas place them visually
// exactly as before (heading left, name + pill middle, image right;
// follow bottom-aligned with the image, heading vertically centred).
// R46 Worker C (item 15a): the "Andy / Co-Founder" text has NO live
// counterpart on the job pages — fresh live /careers/account-manager/ +
// /careers/content-strategist/ HTML (2026-12-10) has only the image, the
// <h2>Meet the Boss</h2> and the "Follow Andy on" LinkedIn pill here
// (live's "Co-Founder" count is 1 on the whole job page, elsewhere).
// The text stays ONLY on the /careers/ "Not for you?" block
// (app/careers/page.tsx), where live does have it. Removed below.
// Round 40 (check 39, item a): the replica also rendered a
// "Meet the Boss" section-label eyebrow above the h2 — fresh live
// /careers/content-strategist/ HTML (2026-12-10) has exactly ONE
// "Meet the Boss" node, the <h2> (offset 385344), and zero
// "section-label" occurrences, so the eyebrow span was removed.
export function MeetTheBoss() {
  return (
    <section>
      <div className="container">
        <div className="car-notyou">
          <div className="car-notyou-img" style={{ gridArea: "image" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ANDY_IMG} alt="Andy Close up Square" loading="lazy" />
          </div>
          <div style={{ maxWidth: 560, gridArea: "heading", justifySelf: "center" }}>
            <h2 className="section-title" style={{ margin: 0 }}>Meet the Boss</h2>
          </div>
          <div style={{ gridArea: "follow", alignSelf: "end" }}>
            <GooeyPill href="https://www.linkedin.com/in/andygolpys/" external>
              Follow Andy on
              <svg width="16" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true" style={{ marginLeft: 8 }}>
                <path d={LINKEDIN_PATH} />
              </svg>
            </GooeyPill>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CareersFooter() {
  return (
    <>
      <PhotoStrip />

      <section className="ai-section">
        <div className="container">
          <span className="ai-eyebrow">Don&apos;t believe the hype?</span>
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

// Quote-button / video-toggle wiring for the team panel (same
// IIFE as /careers).
export function CareersScript() {
  return (
          <script dangerouslySetInnerHTML={{ __html: `
    (function () {
      var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
      // Round 39 (check 38, item 2): the "Join us!" card close link
      // ([data-join-close], all 9 job pages) hides its card — live's
      // Alpine x-on:click.prevent="active = false". Delegated on
      // document, so it survives the #418 hydration re-render that
      // wipes element-level listeners (unlike the TOC/share wiring
      // below, which is deferred until after 'load' for that reason).
      document.addEventListener('click', function (e) {
        var t = e.target && e.target.closest ? e.target.closest('[data-join-close]') : null;
        if (!t) return;
        e.preventDefault();
        var card = t.closest('.car-job-join');
        if (card) card.style.display = 'none';
      });
      all('[data-quote-btn]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          var i = btn.getAttribute('data-quote-btn');
          var track = document.getElementById('car-quotes-track');
          if (track) track.style.transform = 'translateX(-' + (parseInt(i, 10) * 100) + '%)';
          all('[data-quote-btn]').forEach(function (b) { b.classList.toggle('r17-thumb-active', b === btn); });
        });
      });
      all('[data-vid-toggle]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          var v = document.getElementById(btn.getAttribute('data-vid-toggle'));
          if (!v) return;
          var cell = v.closest('[data-vid-cell]');
          if (v.paused) { v.play(); if (cell) cell.classList.add('r18-playing'); }
          else { v.pause(); if (cell) cell.classList.remove('r18-playing'); }
        });
      });
      all('.r18-vid-cell video').forEach(function (v) {
        v.addEventListener('ended', function () {
          var cell = v.closest('[data-vid-cell]');
          if (cell) cell.classList.remove('r18-playing');
        });
        v.addEventListener('timeupdate', function () {
          var cell = v.closest('[data-vid-cell]');
          var t = cell && cell.querySelector('[data-vid-timer]');
          if (!t || !isFinite(v.currentTime)) return;
          var m = Math.floor(v.currentTime / 60);
          var s = Math.floor(v.currentTime % 60);
          t.textContent = (m < 10 ? '0' + m : '' + m) + ':' + (s < 10 ? '0' + s : '' + s);
        });
      });
      // R25 item 10: Contents (TOC) scroll-active state + "Join us!"
      // card close button. The TOC list and heading ids are rendered
      // in React (page.tsx) — this only wires the interaction. It must
      // run AFTER hydration: the pre-existing React #418 error makes
      // React client-re-render the page, which wipes listeners this
      // parse-time script attached to the pre-render DOM. Wiring is
      // therefore deferred until after 'load' (with retries), guarded
      // to run once against the final DOM.
      var wireCarJob = function () {
        if (window.__carJobWired) return true;
        var links = document.querySelectorAll('.car-job-toc-link');
        if (!links.length) return false;
        window.__carJobWired = true;
        var entries = [];
        links.forEach(function (a) {
          var href = a.getAttribute('href') || '';
          var h = href.charAt(0) === '#' ? document.getElementById(href.slice(1)) : null;
          if (!h) return;
          entries.push({ h: h, a: a, li: a.closest('li') });
        });
        var onScroll = function () {
          entries.forEach(function (entry) {
            var parent = entry.h.parentNode;
            if (parent && parent.getBoundingClientRect().top < window.innerHeight / 2) {
              entries.forEach(function (o) {
                o.a.classList.remove('car-job-toc-active');
                if (o.li) o.li.classList.remove('car-job-toc-shift');
              });
              entry.a.classList.add('car-job-toc-active');
              if (entry.li) entry.li.classList.add('car-job-toc-shift');
            }
          });
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return true;
      };
      // R26 item 10c: Share rail — social links open live's 600x400
      // popup; the copy-link button copies the page URL and shows the
      // "Copied!" tooltip. Same post-load wiring as the TOC above.
      var wireCarShare = function () {
        if (window.__carShareWired) return;
        var pops = all('[data-share-popup]');
        var copies = all('[data-share-copy]');
        if (!pops.length && !copies.length) return;
        window.__carShareWired = true;
        pops.forEach(function (a) {
          a.addEventListener('click', function (e) {
            e.preventDefault();
            window.open(a.getAttribute('href'), 'Share', 'width=600,height=400');
          });
        });
        copies.forEach(function (a) {
          a.addEventListener('click', function (e) {
            e.preventDefault();
            var url = a.getAttribute('data-share-copy') || window.location.href;
            var done = function () {
              var tip = a.parentElement && a.parentElement.querySelector('[data-share-copied]');
              if (!tip) return;
              tip.classList.add('on');
              setTimeout(function () { tip.classList.remove('on'); }, 2000);
            };
            var fallbackCopy = function (text) {
              try {
                var ta = document.createElement('textarea');
                ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
                document.body.appendChild(ta); ta.select();
                document.execCommand('copy'); document.body.removeChild(ta);
              } catch (err) { /* clipboard unavailable; tooltip still shows */ }
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(url).then(done, function () { fallbackCopy(url); done(); });
            } else { fallbackCopy(url); done(); }
          });
        });
      };
      var scheduleCarJobWire = function () {
        wireCarShare();
        if (wireCarJob()) return;
        setTimeout(function () { wireCarShare(); if (!wireCarJob()) setTimeout(function () { wireCarShare(); wireCarJob(); }, 1500); }, 500);
      };
      // Round 32 (check 31, item 3): AX [clickable] on the job-page
      // quotes track (#car-quotes-track, rendered by TeamPanel above).
      // Live marks the job-page quotes carousel [clickable]; the
      // replica did not. Same round-31 mechanism as /about: a real DOM
      // click listener attached DIRECTLY to the track via a polling
      // inline script (a React onClick would delegate to the root and
      // hydration is broken anyway, #418), plus cursor:pointer on the
      // track class in CareersStyles and the tabIndex={-1} already on
      // the track. The listener is INTENTIONALLY EMPTY: live's plain
      // click on such tracks advances nothing, and the flag comes from
      // the listener's presence alone (proven by the certificates
      // track). Polls so #418 node replacement gets re-wired;
      // data-r32-click marks wired tracks so a re-wire never
      // double-attaches. One change covers all 9 job pages (shared
      // TeamPanel + CareersScript). No visual/behaviour change.
      var wireQuotesClickable = function () {
        var t = document.getElementById('car-quotes-track');
        if (!t) return;
        if (t.getAttribute('data-r32-click')) return;
        t.setAttribute('data-r32-click', '1');
        t.addEventListener('click', function () {});
      };
      wireQuotesClickable();
      var r32tries = 0;
      var r32timer = setInterval(function () {
        r32tries++;
        wireQuotesClickable();
        if (r32tries > 120) clearInterval(r32timer);
      }, 500);
      if (document.readyState === 'complete') scheduleCarJobWire();
      else window.addEventListener('load', scheduleCarJobWire);
    })();
    ` }} />
  );
}
