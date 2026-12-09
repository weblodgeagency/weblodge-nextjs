// Shared /careers + /careers/<slug>/ sections (R24-C, item 6c): the
// team panel, atmosphere gallery, team carousel, Meet the Boss,
// footer and the page-local style/script are copied verbatim from
// app/careers/page.tsx (fresh live /careers HTML, round 23) — the
// live job pages carry the same sections as /careers, with the
// gallery and team carousel repeated x2 as on live.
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
      .car-hero-h2{font-size:36px;line-height:1;letter-spacing:-.02em;font-weight:700;margin:0 auto;max-width:900px}
      @media(min-width:1536px){.car-hero-h2{font-size:60px}}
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
      .r18-quotes-track{display:flex;transition:transform .5s ease}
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
      .car-notyou{background:var(--panel);border-radius:24px;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:32px}
      @media(min-width:768px){.car-notyou{flex-direction:row;padding:32px;border-radius:32px}}
      .car-notyou-img{width:112px;height:112px;border-radius:16px;overflow:hidden;flex-shrink:0}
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
      ` }} />
            <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
              <defs>
                <filter id="car-gooey-filter" colorInterpolationFilters="sRGB">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
                  <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="buttonFilter" />
                  <feComposite in="SourceGraphic" in2="buttonFilter" operator="atop" />
                  <feBlend in="SourceGraphic" in2="buttonFilter" />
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
            <div className="r18-quotes-track" id="car-quotes-track">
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
            {/* R24-C, item 6: live renders the atmosphere gallery x2
                (verified in the rendered live DOM 2026-12-09: gallery
                images appear 2x). */}
            {[...GALLERY, ...GALLERY].map((slide, i) => (
              <div key={i} className="r17-gal-slide">
                <div className="r17-gal-grid">
                  {slide.map((im) => (
                    <figure key={im.src} className="r17-gal-cell" style={{ margin: 0 }}>
                      {im.caption && im.arrow === "☝️" ? (
                        <figcaption className="r17-gal-cap r17-gal-cap-up">
                          <span>{im.caption}</span>
                          <span className="r17-gal-arrow">☝️</span>
                        </figcaption>
                      ) : null}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={im.src} alt={im.alt} loading="lazy" />
                      {im.caption && im.arrow === "👇" ? (
                        <figcaption className="r17-gal-cap r17-gal-cap-down">
                          <span className="r17-gal-arrow">👇</span>
                          <span>{im.caption}</span>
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

export function TeamCarouselSection() {
  return (
          <section>
            <div className="container">
              <span className="section-label">
                <span className="dot" /> Our Team
              </span>
              <h2 className="section-title">Meet your future<br />mates (colleagues)</h2>
              <div className="car-team-track" id="car-team-track">
                {/* R24-C, item 6b: live renders the team carousel x2 (Swiper
                    loop clones — verified in the rendered live DOM 2026-12-09:
                    the 69 team hover images appear 2x). */}
                {[...TEAM_CAROUSEL, ...TEAM_CAROUSEL].map((m, i) => (
                  <TeamCard key={`${m.slug}-${i}`} member={m} />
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
export function MeetTheBoss() {
  return (
    <section>
      <div className="container">
        <div className="car-notyou">
          <div style={{ maxWidth: 560 }}>
            <span className="section-label">
              <span className="dot" /> Meet the Boss
            </span>
            <h2 className="section-title" style={{ margin: 0 }}>Meet the Boss</h2>
          </div>
          <div style={{ display: "inline-flex", alignItems: "flex-end", gap: 24, flexShrink: 0 }}>
            <div>
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 20, lineHeight: 1.25 }}>Andy</div>
                <div style={{ fontWeight: 300, lineHeight: 1.25, color: "var(--muted)" }}>Co-Founder</div>
              </div>
              <GooeyPill href="https://www.linkedin.com/in/andygolpys/" external>
                Follow Andy on
                <svg width="16" height="16" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true" style={{ marginLeft: 8 }}>
                  <path d={LINKEDIN_PATH} />
                </svg>
              </GooeyPill>
            </div>
            <div className="car-notyou-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ANDY_IMG} alt="Andy Close up Square" loading="lazy" />
            </div>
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
    })();
    ` }} />
  );
}
