"use client";

import CtaBand from "./CtaBand";
import { SOCIAL_LINKS } from "./AiSocialLinks";

export default function SiteFooter() {
  // The "Let's work together." ticker is NOT in the footer on the live
  // site — it sits mid-page (before the photo strip / sneak strip) and is
  // rendered per page by WorkTogetherMarquee. The footer holds the
  // back-to-top link, the "Do you like what you see?" CTA band, the
  // wordmark, columns and copyright — in that order, exactly as on live
  // (back-to-top directly ABOVE the CTA heading). CtaBand lives here now,
  // not in the pages (round 10).
  return (
    <>
      {/* Round 17 (item 12) + round 18 re-verification (fresh
          ~/workspace/r18/live-home.html, ~/workspace/r18/live-contact.html):
          (a) "Crafting since 2010" is a GIANT centered display line in its
          own row ABOVE the bottom row — <div class="w-full justify-center
          mb-10 hidden | lg:flex lg:mb-5"><div class="text-white
          leading-none tracking-tight text-3xl text-center |
          lg:text-10vw">Crafting since 2010</div></div> — hidden below lg,
          10vw at lg+. It is NOT small text inside .footer-bottom.
          (b) A vertical row of FIVE lime social circles runs down the LEFT
          EDGE of the dark panel: absolute top-0 left-0 wrapper (pr-5 pb-5,
          z-30) with a flex column (space-y-1.5) of 32px lime circles
          (bg-primary-600, text-gray-600), each a link with sr-only
          "MadeByShape" + brand SVG — LinkedIn, Twitter, GitHub, Instagram,
          Behance, in that order. The panel is made position:relative so the
          column anchors to it.
          (c) NO fixed-position social row exists in the fresh live HTML:
          the only "fixed" elements are the sticky-contact 👀 button
          (fixed bottom-0 right-0), the header, the modals and the custom
          cursor — and the only visible social links on the live homepage
          are this footer column (5). A separate fixed left-edge row would
          invent 5 extra "MadeByShape" links per page and break the live
          counts (5 homepage / 10 contact), so round 18 does NOT add one:
          this panel column IS the live left-edge row.
          (d) Back-to-top: live wraps it in an absolute white tab at the
          panel's top-right (absolute bottom-0 right-0, lg:top-0
          lg:bottom-auto) — the replica right-aligns it at the top of the
          panel instead (no white tab), keeping the same link text. */}
      <style>{`
        .footer-panel{position:relative;}
        .footer-social-col{position:absolute;top:0;left:0;z-index:30;padding:0 20px 20px 0;}
        .footer-social-col-inner{display:flex;flex-direction:column;align-items:flex-start;gap:6px;}
        .footer-backtotop-row{display:flex;justify-content:flex-end;}
        .footer-crafting{display:none;}
        @media (min-width:1024px){
          .footer-crafting{display:flex;justify-content:center;margin-bottom:20px;}
          /* Live is 10vw, but the replica must not copy live's font: at
             10vw Space Grotesk measures 1348px for this line vs the
             panel's 1312px at 1440px, so it wraps to two lines. 9.5vw
             (1281px) renders the same single giant line with room to
             spare at every width ≥1024px; nowrap guards it regardless. */
          .footer-crafting>div{color:#ffffff;font-family:var(--font-display),sans-serif;font-size:9.5vw;line-height:1;letter-spacing:-0.025em;text-align:center;white-space:nowrap;}
        }
      `}</style>
    <footer className="footer">
      <div className="container">
        <div className="footer-panel">
          <div className="footer-social-col">
            <div className="footer-social-col-inner">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "var(--lime)",
                    color: "var(--text)",
                    borderRadius: 999,
                    width: 32,
                    height: 32,
                  }}
                >
                  <span className="sr-only">MadeByShape</span>
                  <svg width={14} height={14} viewBox={s.viewBox} fill="currentColor" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <div className="container">
            {/* Live footer: the back-to-top is a LINK at the TOP-RIGHT of
                the footer panel ("Sh*t I've gone too far, send me back up" +
                bouncing 👆), directly above the "Do you like what you see?"
                heading — not a button at the bottom, and not top-left.
                Live markup is the text plus a separate bouncing 👆 element
                with NO aria-hidden — the emoji is part of the link's text,
                so the link reads "Sh*t I've gone too far, send me back up 👆".
                (Round 11 hid it behind aria-hidden="true", which dropped
                it from the accessible text.) */}
            <div className="footer-backtotop-row">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Sh*t I’ve gone too far, send me back up{" "}
                <span className="bounce">👆</span>
              </a>
            </div>
            <CtaBand />
            {/* Round 15: NO "MadeByShape" wordmark line here — the live
                footer has none between the CTA band and the columns
                (verified in ~/workspace/r15/home.html + about.html:
                after "Start a project" the live footer goes straight
                to the Learn / Explore / Get in touch columns). The
                "MadeByShape" first line of the address block below
                (<li>MadeByShape</li>) DOES exist on live — the live
                address paragraph reads "MadeByShape<br>1 Gibfield
                Park Avenue<br>Atherton Manchester<br>M46 0SU" — so
                that line stays. */}
            <div className="footer-cols">
              <div>
                <p style={{ color: "#ffffff", fontSize: 14, letterSpacing: "0.1em", fontWeight: 700, marginBottom: 16 }}>Learn</p>
                <ul>
                  <li><a href="/about/">About</a></li>
                  <li><a href="/culture/">Culture</a></li>
                  <li><a href="/testimonials/">Testimonials</a></li>
                  <li><a href="/processes/">Processes</a></li>
                  <li><a href="/frequently-asked-questions/">FAQs</a></li>
                  <li><a href="/branding-faqs/">Branding FAQs</a></li>
                  <li><a href="/web-design-blog/">Blog</a></li>
                </ul>
              </div>
              <div>
                <p style={{ color: "#ffffff", fontSize: 14, letterSpacing: "0.1em", fontWeight: 700, marginBottom: 16 }}>Explore</p>
                <ul>
                  <li><a href="/">Home</a></li>
                  {/* Live footer: the "New" pill is a plain <div> beside the
                      Work link in the same <li> (lime pill, uppercase) — a
                      plain div with NO aria-hidden, exactly like the live
                      markup, so text-based page dumps can see it. */}
                  <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <a href="/work/">Work</a>
                    <div
                      style={{
                        background: "var(--lime)",
                        color: "#010202",
                        borderRadius: 999,
                        fontSize: 12,
                        lineHeight: 1.2,
                        padding: "2px 8px",
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                        pointerEvents: "none",
                      }}
                    >
                      New
                    </div>
                  </li>
                  <li><a href="/services/">Services</a></li>
                  <li><a href="/careers/">Careers</a></li>
                  <li><a href="/sectors/">Sectors</a></li>
                  <li><a href="/hex-test/">Hex Test</a></li>
                  <li><a href="https://2026.madebyshape.co.uk/" target="_blank" rel="noopener noreferrer">Shape Wrapped</a></li>
                  <li><a href="/contact/">Contact</a></li>
                </ul>
              </div>
              <div>
                <p style={{ color: "#ffffff", fontSize: 14, letterSpacing: "0.1em", fontWeight: 700, marginBottom: 16 }}>Get in touch</p>
                <ul>
                  <li><a href="tel:01942894596">01942 894 596</a></li>
                  <li><a href="mailto:hello@madebyshape.co.uk">hello@madebyshape.co.uk</a></li>
                  <li>MadeByShape</li>
                  <li>1 Gibfield Park Avenue</li>
                  <li>Atherton Manchester</li>
                  <li>M46 0SU</li>
                  <li>
                    <a href="https://what3words.com/topped.little.pirate" target="_blank" rel="noopener noreferrer">
                      ///topped.little.pirate
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            {/* Round 17 (item 12a): "Crafting since 2010" is a giant
                centered display line in its OWN full-panel-width row above
                the bottom row — like live, where it is a direct child of
                the dark panel (<div class="w-full justify-center ...">),
                NOT inside the padded content container (at 10vw it wraps
                inside the container's narrower width). The bottom row below
                keeps its own container so its padding is unchanged. */}
          </div>
          <div className="footer-crafting">
            <div>Crafting since 2010</div>
          </div>
          <div className="container">
            <div className="footer-bottom">
              {/* Live footer bottom (round 13): two groups with standalone
                  "|" separators, exactly as on live — "© MadeByShape Ltd
                  2026 | Company Reg Number 10529058" and "Web Design
                  Manchester | All Rights Reserved | Privacy Policy
                  (you really care?)" (the parenthetical is lg-and-up only,
                  as on live). */}
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                {/* Live footer bottom row, bottom-left (r18/home.html):
                    the "Shape." wordmark SVG (viewBox 0 0 253.89 72.05,
                    w-16 h-8, white fill, hidden below lg, lg:inline-block)
                    beside the copyright — the exact live path data. */}
                <svg viewBox="0 0 253.89 72.05" width={64} height={32} fill="currentColor" aria-hidden="true" className="hidden lg:inline-block" style={{ color: "#ffffff", flexShrink: 0, marginRight: 12 }}>
                  <path d="M40.67 28.36c-1.84-1.21-3.7-2.09-5.57-2.65-1.87-.55-3.33-.93-4.38-1.15-3.53-.9-6.39-1.63-8.57-2.21-2.19-.58-3.9-1.16-5.13-1.74-1.24-.58-2.07-1.21-2.49-1.9-.42-.68-.63-1.58-.63-2.69 0-1.21.26-2.21.79-3s1.2-1.45 2.01-1.98c.82-.53 1.72-.89 2.73-1.11 1-.21 2-.32 3-.32 1.53 0 2.94.13 4.23.4 1.29.26 2.44.71 3.44 1.34 1 .63 1.8 1.5 2.41 2.61.47.85.78 1.87.95 3.06.09.64.64 1.12 1.29 1.12h9.48c.76 0 1.36-.65 1.31-1.41-.16-2.66-.76-4.97-1.82-6.92a16.245 16.245 0 00-5.02-5.65c-2.11-1.47-4.52-2.54-7.23-3.2-2.71-.66-5.54-.99-8.49-.99-2.53 0-5.06.34-7.58 1.03-2.53.68-4.79 1.74-6.79 3.16-2 1.42-3.62 3.2-4.86 5.33s-1.86 4.65-1.86 7.54c0 2.58.49 4.78 1.46 6.6.97 1.82 2.25 3.33 3.83 4.54s3.37 2.2 5.37 2.96c2 .76 4.05 1.41 6.16 1.94 2.05.58 4.08 1.11 6.08 1.58s3.79 1.03 5.37 1.66 2.86 1.42 3.83 2.37 1.46 2.19 1.46 3.71c0 1.42-.37 2.59-1.11 3.52-.74.92-1.66 1.65-2.77 2.17-1.11.53-2.29.88-3.55 1.07-1.26.18-2.45.28-3.55.28-1.63 0-3.21-.2-4.74-.59-1.53-.39-2.86-1-3.99-1.82-1.13-.82-2.04-1.88-2.73-3.2-.54-1.03-.86-2.24-.98-3.63-.06-.67-.62-1.19-1.3-1.19H1.31c-.76 0-1.34.64-1.31 1.39.11 2.89.74 5.43 1.88 7.61 1.32 2.53 3.09 4.61 5.33 6.24s4.82 2.83 7.74 3.59c2.92.76 5.94 1.15 9.04 1.15 3.84 0 7.23-.45 10.15-1.34 2.92-.89 5.37-2.15 7.35-3.75 1.97-1.61 3.46-3.52 4.46-5.73 1-2.21 1.5-4.61 1.5-7.19 0-3.16-.67-5.75-2.01-7.78-1.34-2.03-2.94-3.65-4.78-4.86zm48.58-7.94c-1.11-1.45-2.62-2.58-4.54-3.4-1.92-.82-4.38-1.22-7.39-1.22-2.11 0-4.27.54-6.48 1.62-.27.13-.54.28-.8.43s-3.12 1.97-3.12 1.97a1.15 1.15 0 01-1.77-.97V2.65c0-.72-.59-1.31-1.31-1.31h-8.6c-.72 0-1.31.59-1.31 1.31v53.78c0 .72.59 1.31 1.31 1.31h8.6c.72 0 1.31-.59 1.31-1.31v-20.1c0-4.16.68-7.15 2.05-8.97 1.37-1.82 3.58-2.72 6.64-2.72 2.69 0 4.56.83 5.61 2.49 1.05 1.66 1.58 4.17 1.58 7.54v21.76c0 .72.59 1.31 1.31 1.31h8.6c.72 0 1.31-.59 1.31-1.31V32.62c0-2.53-.22-4.83-.67-6.91-.45-2.08-1.22-3.84-2.33-5.29zm48.82 33.54c-.21-1.68-.32-3.45-.32-5.29V27.42c0-2.47-.55-4.46-1.66-5.96-1.11-1.5-2.53-2.67-4.27-3.52-1.74-.84-3.66-1.41-5.77-1.7-2.11-.29-4.19-.43-6.24-.43-2.27 0-4.52.22-6.75.67-2.24.45-4.25 1.2-6.04 2.25a13.315 13.315 0 00-4.42 4.19c-.93 1.4-1.54 3.08-1.82 5.06-.11.79.51 1.5 1.3 1.5h8.63c.62 0 1.16-.44 1.28-1.05.32-1.67 1.01-2.9 2.06-3.69 1.26-.95 3-1.42 5.21-1.42 1 0 1.94.07 2.8.2.87.13 1.63.39 2.29.79.66.39 1.19.95 1.58 1.66.4.71.59 1.67.59 2.88.05 1.16-.29 2.04-1.03 2.65-.74.61-1.74 1.07-3 1.38-1.26.32-2.71.55-4.34.71-1.63.16-3.29.37-4.98.63-1.69.26-3.36.62-5.02 1.07-1.66.45-3.13 1.12-4.42 2.01-1.29.9-2.34 2.09-3.16 3.59-.82 1.5-1.22 3.41-1.22 5.73 0 2.11.36 3.92 1.07 5.45.71 1.53 1.7 2.79 2.96 3.79s2.74 1.74 4.42 2.21c1.68.47 3.5.71 5.45.71 2.53 0 5-.37 7.43-1.11 2.42-.74 4.53-2.03 6.32-3.87.05.69.14 1.36.28 2.01.07.34.14.67.23 1 .15.56.68.93 1.26.93h8.44c.86 0 1.5-.81 1.27-1.63a13.8 13.8 0 01-.42-2.16zm-11.53-12.01c0 .63-.07 1.47-.2 2.53-.13 1.05-.49 2.09-1.07 3.12-.58 1.03-1.48 1.91-2.69 2.65s-2.92 1.11-5.13 1.11c-.9 0-1.77-.08-2.61-.24-.84-.16-1.58-.43-2.21-.83a4.19 4.19 0 01-1.5-1.62c-.37-.68-.55-1.53-.55-2.53 0-1.05.18-1.92.55-2.61.37-.68.86-1.25 1.46-1.7.6-.45 1.32-.8 2.13-1.07.82-.26 1.65-.47 2.49-.63.9-.16 1.79-.29 2.69-.39.89-.11 1.75-.24 2.57-.4.82-.16 1.58-.36 2.29-.59.87-.29 1.78.36 1.78 1.28v1.92zm57.27-19.51c-1.53-2-3.45-3.61-5.77-4.82-2.32-1.21-5.08-1.82-8.29-1.82-2.53 0-4.85.5-6.95 1.5-.64.31-1.24.69-1.82 1.11l-1.76 1.09c-.77.49-1.77-.07-1.77-.98l-.02-.3c0-.72-.59-1.31-1.31-1.31h-8.04c-.72 0-1.31.59-1.31 1.31v52.52c0 .72.59 1.31 1.31 1.31h8.6c.72 0 1.31-.59 1.31-1.31V56.3c.01-.91 1.1-1.27 1.79-.98l2.38 1.22.05.03c.39.24.77.47 1.19.67 2.13 1.03 4.46 1.54 6.99 1.54 3 0 5.62-.58 7.86-1.74s4.11-2.71 5.61-4.66c1.5-1.95 2.62-4.19 3.36-6.71a27.98 27.98 0 001.11-7.9c0-2.9-.37-5.67-1.11-8.33-.74-2.66-1.87-4.99-3.4-6.99zm-7.19 19.83c-.32 1.58-.86 2.96-1.62 4.15a8.893 8.893 0 01-3 2.88c-1.24.74-2.78 1.11-4.62 1.11s-3.32-.37-4.58-1.11c-1.26-.74-2.28-1.7-3.04-2.88-.76-1.18-1.32-2.57-1.66-4.15-.34-1.58-.51-3.19-.51-4.82s.16-3.32.47-4.9c.32-1.58.85-2.97 1.62-4.19.76-1.21 1.76-2.2 3-2.96 1.24-.76 2.78-1.15 4.62-1.15s3.3.38 4.54 1.15c1.24.76 2.25 1.77 3.04 3 .79 1.24 1.36 2.65 1.7 4.23.34 1.58.51 3.19.51 4.82s-.16 3.24-.47 4.82zm53.05-19.04c-1.66-2.26-3.78-4.07-6.36-5.41-2.58-1.34-5.61-2.01-9.08-2.01-3.11 0-5.94.55-8.49 1.66-2.55 1.11-4.75 2.62-6.6 4.54-1.84 1.92-3.27 4.2-4.27 6.83-1 2.63-1.5 5.48-1.5 8.53s.49 6.06 1.46 8.69 2.36 4.9 4.15 6.79c1.79 1.9 3.98 3.36 6.56 4.38 2.58 1.03 5.48 1.54 8.69 1.54 4.63 0 8.58-1.05 11.85-3.16 2.85-1.84 5.06-4.74 6.62-8.71.34-.86-.3-1.8-1.22-1.8h-7.13c-.49 0-.94.27-1.16.71-.49 1-1.4 1.97-2.73 2.88-1.63 1.13-3.58 1.7-5.85 1.7-3.16 0-5.58-.82-7.27-2.45-1.45-1.4-2.33-3.55-2.65-6.43a1.32 1.32 0 011.31-1.47h26.79c.7 0 1.29-.55 1.31-1.25.07-2.71-.21-5.32-.85-7.83-.74-2.9-1.93-5.48-3.59-7.74zm-8.48 9.72h-15.08c-.84 0-1.46-.77-1.29-1.59.08-.35.17-.72.28-1.1.29-1 .79-1.95 1.5-2.84.71-.89 1.66-1.65 2.84-2.25 1.19-.6 2.67-.91 4.46-.91 2.74 0 4.78.74 6.12 2.21 1.07 1.18 1.88 2.78 2.43 4.83.22.83-.41 1.65-1.27 1.65z" />
                </svg>
                <span>© MadeByShape Ltd 2026</span>
                <span>|</span>
                <span>Company Reg Number 10529058</span>
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                <a href="/">Web Design Manchester</a>
                <span>|</span>
                <span>All Rights Reserved</span>
                <span>|</span>
                <a href="/privacy-policy/">
                  Privacy Policy <span className="hidden lg:inline">(you really care?)</span>
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
