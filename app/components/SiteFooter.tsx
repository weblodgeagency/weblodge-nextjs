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
      {/* Round 17 (item 12): live footer evidence (fresh
          ~/workspace/r17/home.html):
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
          column anchors to it, and the back-to-top link gets a left margin
          so it clears the column (live puts its back-to-top at the right;
          the replica's stays top-left, shifted right past the icons). */}
      <style>{`
        .footer-panel{position:relative;}
        .footer-social-col{position:absolute;top:0;left:0;z-index:30;padding:0 20px 20px 0;}
        .footer-social-col-inner{display:flex;flex-direction:column;align-items:flex-start;gap:6px;}
        .footer-backtotop{margin-left:40px;}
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
                  aria-label="MadeByShape"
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
            {/* Live footer: the back-to-top is a LINK at the TOP of the
                footer panel ("Sh*t I've gone too far, send me back up" +
                bouncing 👆), directly above the "Do you like what you see?"
                heading — not a button at the bottom. Live markup is the
                text plus a separate bouncing 👆 element with NO
                aria-hidden — the emoji is part of the link's text, so the
                link reads "Sh*t I've gone too far, send me back up 👆".
                (Round 11 hid it behind aria-hidden="true", which dropped
                it from the accessible text.) */}
            <a
              href="#"
              className="footer-backtotop"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Sh*t I’ve gone too far, send me back up{" "}
              <span className="bounce">👆</span>
            </a>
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
