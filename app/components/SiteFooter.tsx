"use client";

import CtaBand from "./CtaBand";
import { SOCIAL_LINKS } from "./AiSocialLinks";

export default function SiteFooter() {
  // The "Let's work together." ticker is NOT in the footer on the live
  // site — it sits mid-page (before the photo strip / sneak strip) and is
  // rendered per page by WorkTogetherMarquee. The footer holds the
  // back-to-top link, the "Do you like what you see?" CTA band and the
  // Learn / Explore / Get-in-touch columns in one flex row, the wordmark,
  // and copyright — in that order, exactly as on live (back-to-top
  // directly ABOVE the CTA heading). CtaBand lives here now,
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
          Behance, in that order. Round 19: the wrapper ALSO has a WHITE
          background (bg-white) plus three decorative 1:1 corner squares
          (right, bottom-right, below) that curve the white notch into
          the dark panel — without them the circles sit on the dark panel
          and the first is clipped by the panel's rounded corner, which
          is why check 18's browser saw no left-edge row. The panel is
          made position:relative so the column anchors to it.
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
          lg:bottom-auto) — round 19 replicates that tab (dark text on
          white, text + 👆 in separate divs), instead of the in-flow row
          round 18 used. The row wrapper also clears the social
          column with live's left margin (ml-20 | md:ml-28 | xl:ml-40,
          minus the replica container's padding) — round 21 puts that
          margin on the shared CTA + columns flex row (.footer-like-row
          in globals.css). */}
      <style>{`
        .footer-panel{position:relative;}
        /* Round 19: live panel corners — the top-left is SQUARE (the
            white social notch occupies it) and at lg the top-right is
            square too (the white back-to-top tab occupies it): live
            "rounded-bl-2xl rounded-tr-2xl | lg:rounded-tr-none
            lg:rounded-b-3xl". The replica's globals give all four
            corners a radius, which clipped the first social circle's
            top-left; override the two top corners here. */
        .footer-panel{border-top-left-radius:0;}
        @media (min-width:1024px){.footer-panel{border-top-left-radius:0;border-top-right-radius:0;}}
        /* Round 19 (fresh ~/workspace/r19/home.html): the live social
            column is a WHITE notch at the panel's top-left corner
            (absolute top-0 left-0 pr-5 pb-5 z-30 bg-white) with three
            decorative 1:1 corner squares that curve the white notch
            into the dark panel (right, bottom-right, below). Without
            the white block the lime circles sit directly on the dark
            panel and the first is clipped by the panel's rounded
            corner — the browser reads that as no visible left-edge row. */
        .footer-social-col{position:absolute;top:0;left:0;z-index:30;padding:0 20px 20px 0;background:#ffffff;}
        .footer-social-col-inner{position:relative;z-index:20;display:flex;flex-direction:column;align-items:flex-start;gap:6px;}
        /* Round 56 (footer fix): live's social circles turn near-black
            with a white icon on hover, 0.4s cubic-bezier(0.135,0.9,0.15,1)
            — the replica had NO hover rule at all (the old
            .footer-socials a:hover in globals.css is dead CSS: no markup
            uses that class; these circles are inline-styled here). The
            bg/color live in this class now (not inline) so :hover can
            override them; the svg uses fill=currentColor, so the colour
            flip turns the icon white too. */
        .footer-social-link{background:var(--lime);color:var(--text);transition:all 0.4s cubic-bezier(0.135,0.9,0.15,1);}
        .footer-social-link:hover{background:#010202;color:#ffffff;}
        .footer-social-corner{position:absolute;width:52px;aspect-ratio:1/1;z-index:20;}
        .footer-social-corner>div{width:100%;height:100%;}
        .footer-social-corner-tr{top:0;left:0;transform:translateX(100%);background:#ffffff;}
        .footer-social-corner-tr>div{background:var(--black);border-top-left-radius:16px;}
        .footer-social-corner-br{bottom:0;right:0;background:var(--black);}
        .footer-social-corner-br>div{background:#ffffff;border-bottom-right-radius:16px;}
        .footer-social-corner-bl{bottom:0;left:0;transform:translateY(100%);background:#ffffff;}
        .footer-social-corner-bl>div{background:var(--black);border-top-left-radius:16px;}
        @media (min-width:1024px){
          .footer-social-corner-tr>div,.footer-social-corner-bl>div{border-top-left-radius:24px;}
          .footer-social-corner-br>div{border-bottom-right-radius:24px;}
        }
        /* Round 19: back-to-top is an ABSOLUTE white tab at the panel's
            top-right (live: absolute bottom-0 right-0 bg-white flex
            justify-center pl-4 rounded-tl-2xl | lg:top-0 lg:bottom-auto
            lg:rounded-bl-3xl lg:px-0 lg:w-full lg:max-w-sm), NOT an
            in-flow row above the CTA — in flow it pushes the CTA down
            and the browser reports it as page content above "Do you
            like what you see?". Dark text on the white tab, like live
            (the link inherits the page text colour there). The text and
            the 👆 are separate divs with a 4px gap, like live, so the
            link reads "…send me back up 👆" with a space. */
        /* Round 56 (footer fix): live's back-to-top link is lh 24 at
            16px (1.5) with tracking -0.025em, 288.8x42; the replica's
            Inter text rendered 322.9x43.6 (lh 25.6, no tracking, wider
            font). line-height 1.5 matches live's height; tracking is
            calibrated to -0.0527em so the link width/x match live
            (residual: tighter tracking than live's -0.025em). The
            markup below also carries live's newline text nodes so
            textContent reads "...back up\n👆" exactly like live. */
        .footer-backtotop-tab{position:absolute;bottom:0;right:0;z-index:30;display:flex;justify-content:center;background:#ffffff;padding-left:16px;border-top-left-radius:16px;}
        .footer-backtotop-tab a{display:inline-flex;align-items:center;gap:4px;font-weight:300;font-size:12px;line-height:1.5;letter-spacing:-0.0527em;color:#010202;text-decoration:none;padding:12px 0 6px;}
        .footer-backtotop-tab .bounce{display:inline-block;animation:footer-bounce 1s infinite;}
        .footer-backtotop-corner{position:absolute;width:48px;aspect-ratio:1/1;background:#ffffff;z-index:20;display:none;}
        .footer-backtotop-corner>div{width:100%;height:100%;background:var(--black);}
        .footer-backtotop-corner-l{top:0;left:0;transform:translateX(-100%);}
        .footer-backtotop-corner-l>div{border-top-right-radius:24px;}
        .footer-backtotop-corner-b{bottom:0;right:0;transform:translateY(100%);}
        .footer-backtotop-corner-b>div{border-top-right-radius:24px;}
        .footer-btt-mcorner{position:absolute;width:40px;height:40px;color:#ffffff;fill:currentColor;}
        .footer-btt-mcorner-l{left:1px;bottom:-1px;transform:translateX(-100%) rotate(180deg);}
        .footer-btt-mcorner-r{right:-1px;top:1px;transform:translateY(-100%) rotate(180deg);}
        @media (min-width:1024px){
          .footer-backtotop-tab{top:0;bottom:auto;border-top-left-radius:0;border-bottom-left-radius:24px;padding-left:0;width:100%;max-width:384px;}
          .footer-backtotop-tab a{font-size:16px;padding:6px 0 12px;}
          .footer-backtotop-corner{display:block;}
          .footer-btt-mcorner{display:none;}
        }
        /* Live columns wrapper clears the social column (ml-20 |
            md:ml-28 | xl:ml-40 from the panel's left edge). Round 21
            (item 14): that left margin now lives on the SHARED flex row
            (.footer-like-row in globals.css) holding the CTA band and
            the three columns together, as on live — the scale below
            moved there verbatim (live-minus-container-padding). */
        .footer-crafting{display:none;}
        @media (min-width:1024px){
          .footer-crafting{display:flex;justify-content:center;margin-bottom:20px;}
          /* Round 54 (F3, home check): live is lg:text-10vw — 192px,
             x159, w1601.9 at 1920px (the 9vw replica rendered 172.8px
             at x195.6). 10vw fits the 1840px panel in Space Grotesk
             (~1602px); nowrap guards the single line.
             Round 56 (footer fix): Space Grotesk at 10vw/-0.025em
             renders 1698.7 wide vs live's 1601.9 (Oldschool Grotesk is
             narrower) — same font-size/line-height as live, so the gap
             is purely font metrics. Calibrated tracking to -0.0515em
             (extra -0.0265em ≈ -96.8px over the 19 chars) so the width
             and centring match live (x≈159, w≈1602) while height stays
             192px. Residual: tracking is tighter than live's -0.025em. */
          .footer-crafting>div{color:#ffffff;font-family:var(--font-display),sans-serif;font-size:10vw;line-height:1;letter-spacing:-0.0515em;text-align:center;white-space:nowrap;}
        }
        /* Get-in-touch icon rows (live: inline-flex items-center
            space-x-4, 12px icons, pin 12x16). */
        .footer-contact-row{display:flex;align-items:flex-start;gap:16px;}
        .footer-contact-row>svg{flex-shrink:0;width:12px;height:12px;fill:currentColor;}
        .footer-contact-row .footer-contact-pin{width:12px;height:16px;margin-top:4px;}
        /* Round 54 (F3, home check): live's footer row is w-full — its
            content box is the full 1840px panel width at 1920px (the
            replica's width:auto row was 1680px, so Learn / Explore /
            Get-in-touch sat 67–105px too far left: 749/1048/1375 vs
            live 816/1148/1480). Live's link rows are space-y-1 (4px)
            with 16px/24px links (live text-base): the replica's li
            margin-bottom 10px + 15px links gave a 35.6px pitch vs
            live's 28px. The contact column's flex basis is set inline
            on its div (width:100% like live, so it holds its 512px
            max-width instead of shrinking — the same freeze live's own
            w-full / max-w-lg column shows; verified in a flex test). */
        .footer-like-row{width:100%;}
        .footer-like-row li{margin-bottom:0;line-height:24px;}
        .footer-like-row li+li{margin-top:4px;}
        /* R56 residual (worker R): live footer links are block boxes
           h24 (lh24) sitting on the li top; the replica's inline
           anchors read h20 and 2px low. inline-block keeps the
           text width with the full line-height box. */
        .footer-like-row li a{display:inline-block;font-size:16px;line-height:24px;}
        /* R56 residual: the bottom-row wordmark SVG is lg-only on
           live (hidden | lg:inline-block) — those classes are dead
           here, so it rendered at 375/768 and inflated the bottom
           row by ~30px (footer +37/+34). Real rule instead. */
        .footer-bottom svg{display:none;}
        @media (min-width:1024px){.footer-bottom svg{display:inline-block;}}
        /* R56 residual: back-to-top emoji is 16px/24px on live at
           every width (tab h42 below lg); inheriting the link's
           12px/18px made the tab h36. */
        .footer-backtotop-tab .bounce{font-size:16px;line-height:24px;}
        /* R56 residual: live bottom groups have no row gap, 8px
           separator spacing below lg (mx-2, lg:mx-5), pr-8 on the
           first group, and the "(you really care?)" parenthetical
           is lg-only (hidden lg:inline — dead here, so it showed
           and wrapped the 375/768 bottom row). */
        .footer-bottom{row-gap:0;}
        .footer-bottom a span{display:none;}
        @media (max-width:1023px){
          .footer-bottom>span{gap:8px !important;}
          .footer-bottom>span:first-child{padding-right:32px;}
        }
        @media (min-width:1024px){.footer-bottom a span{display:inline;}}
        /* R56 residual: address row margin-bottom is 4px below md on
           live (8px at desktop) — the last 4px of the 375 footer. */
        @media (max-width:767px){.footer-contact-row:has(.footer-contact-pin){margin-bottom:4px !important;}}
        .footer-contact-row{font-size:16px;line-height:24px;}
        /* R56 P (responsive): below md live's footer heads/links are
           text-sm 14/21, head mb-3 (12px); contact rows 14/21. The
           replica used 16/24 everywhere, making the 375 footer
           ~131px too tall. Inline head styles are overridden here. */
        @media (max-width:767px){
          .footer-like-row li{line-height:21px;}
          .footer-like-row li a{font-size:14px;line-height:21px;}
          .footer-contact-row{font-size:14px;line-height:21px;}
          .footer-head{font-size:14px !important;line-height:21px !important;margin-bottom:12px !important;}
          .footer-bottom{font-size:10px;line-height:15px !important;}
        }
        @media (min-width:768px) and (max-width:1023px){
          .footer-bottom{font-size:12px;line-height:18px !important;}
        }
        /* Round 54 (G2): live's Get-in-touch column is max-w-lg (512px)
            from its 3xl breakpoint, which is exactly 1800px (fresh live
            probe: max-width 448px at 1799, 512px at 1800). The replica's
            globals ladder only reaches 512px at 1920px, so at 1860/1900
            the contact flex basis was 448px: the row then had 64px of
            free space / a smaller shrink pool and the like column stayed
            682.5/666 wide, pushing Learn / Explore / Get-in-touch to
            x836.8/1180.4/1524 and x818/1151/1484 vs live 806/1133/1460
            and 786/1103/1420. This override (same specificity, later in
            the document) moves the 512px step to 1800px, matching live:
            below 1800 the globals 448px step still applies, exactly as
            live's 2xl:max-w-md does there. The like column itself needs
            no change — its 37.5% basis already matches live's xl:w-6/16
            (proved by an isolated flex test reproducing live's
            664/654/634 exactly once the contact basis is 512). */
        @media (min-width:1800px){
          .footer-col-contact{max-width:512px;}
        }
      `}</style>
    <footer className="footer">
      {/* Round 23 (item 1): live's footer is `w-full p-4 -mt-4 |
          lg:p-6 lg:-mt-6 | xl:p-10 xl:-mt-10` and the dark panel is its
          DIRECT child — the old .container wrapper inset the whole
          footer to ~1547px at 1920px while live spans ~1844px. The
          .footer rules in globals.css now carry live's padding/margin. */}
      <div className="footer-panel">
          <div className="footer-social-col">
            <div className="footer-social-corner footer-social-corner-tr" aria-hidden="true"><div /></div>
            <div className="footer-social-corner footer-social-corner-br" aria-hidden="true"><div /></div>
            <div className="footer-social-corner footer-social-corner-bl" aria-hidden="true"><div /></div>
            <div className="footer-social-col-inner">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-link"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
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
          {/* Round 19: back-to-top is an ABSOLUTE white tab at the panel's
              top-right (lg) / bottom-right (below lg) — a direct child of
              the panel, before the columns wrapper, exactly as on live
              (see the .footer-backtotop-tab note in the <style> above).
              Live markup is the text in its own div plus a separate
              bouncing 👆 div, so the link reads "Sh*t I've gone too far,
              send me back up 👆" with a space before the emoji. */}
          <div className="footer-backtotop-tab">
            <div className="footer-backtotop-corner footer-backtotop-corner-l" aria-hidden="true"><div /></div>
            <div className="footer-backtotop-corner footer-backtotop-corner-b" aria-hidden="true"><div /></div>
            <svg className="footer-btt-mcorner footer-btt-mcorner-l" viewBox="0 0 100 100" aria-hidden="true"><path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" /></svg>
            <svg className="footer-btt-mcorner footer-btt-mcorner-r" viewBox="0 0 100 100" aria-hidden="true"><path d="M51.9 0v1.9c-27.6 0-50 22.4-50 50H0V0h51.9z" /></svg>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <div>{"\n"}Sh*t I’ve gone too far, send me back up</div>
              <div className="bounce">{"\n"}👆</div>
              {"\n"}
            </a>
          </div>
          {/* Round 21 (item 14): live's footer row — the "Do you like
              what you see?" heading column and the Learn / Explore /
              Get-in-touch columns sit in the SAME flex row inside the
              panel (.footer-like-row in globals.css), not the CTA
              band stacked above a columns grid. Round 23 (item 1):
              the row is a DIRECT child of the dark panel on live
              (no .container wrapper — the panel is full-width inside
              the footer's own padding), so the .footer-like-row
              margin-left in globals.css is live's verbatim ml scale. */}
          <div className="footer-like-row">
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
              <div className="footer-col-learn">
                <div className="footer-head" style={{ color: "rgb(153, 154, 154)", fontSize: 16, letterSpacing: "-0.025em", fontWeight: 300, lineHeight: "24px", marginBottom: 12 }}>Learn</div>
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
              <div className="footer-col-explore">
                <div className="footer-head" style={{ color: "rgb(153, 154, 154)", fontSize: 16, letterSpacing: "-0.025em", fontWeight: 300, lineHeight: "24px", marginBottom: 12 }}>Explore</div>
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
                        // Live measured: 42.31x16.8, lh 13.8, ls -0.3,
                        // pad 2/8/1, mt -2. Inter is wider, so the box
                        // is fixed at live's size and tracking tightened
                        // to keep the ink inside it.
                        lineHeight: "13.8px",
                        padding: "2px 8px 1px",
                        letterSpacing: "-0.9px",
                        width: 42.31,
                        height: 16.8,
                        boxSizing: "border-box",
                        marginTop: -2,
                        textAlign: "center",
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
              {/* Round 54 (F3, home check): live's Get-in-touch column is
                  NOT a <ul> — it is a flex column of links whose icon
                  sits INSIDE the <a> (inline-flex, space-x-4), so the
                  phone/email/what3words link rects start at the column's
                  left edge (live x1480); the replica's icon-as-sibling
                  <li> put the link text 28px in (x1374.6). Vertical
                  rhythm is live's too: heading mb-3 (12px), phone mb-1
                  (4px), address mt-6 (24px) mb-2 (8px) with leading-7
                  (28px) lines. The column div carries width:100% +
                  flex-basis:auto like live's w-full column (see the
                  <style> note above) — it holds its 512px max-width
                  instead of shrinking. All links/hrefs/order unchanged. */}
              <div className="footer-col-contact" style={{ flexBasis: "auto", width: "100%" }}>
                {/* R57 J: live footer heads are <div>s; Get-in-touch head is
                    fit-content width (85.2px at 1536), Learn/Explore
                    span their columns. */}
                <div className="footer-head" style={{ color: "rgb(153, 154, 154)", fontSize: 16, letterSpacing: "-0.025em", fontWeight: 300, lineHeight: "24px", marginBottom: 12, width: "fit-content" }}>Get in touch</div>
                {/* Round 19: the live footer shows a small icon before
                    every "Get in touch" line (fresh r19/home.html):
                    phone (viewBox 0 0 512 512), email (0 0 512 512),
                    address pin (0 0 384 512, 12x16) and the what3words
                    mark (viewBox 0 0 11 11) — exact live paths, 12px,
                    inline-flex with a 16px gap like live. */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                  <a href="tel:01942894596" target="_blank" className="footer-contact-row" style={{ marginBottom: 4, color: "inherit", textDecoration: "none" }}>
                    <svg width={12} height={12} viewBox="0 0 512 512" fill="currentColor" aria-hidden="true"><path d="M0 32L144 0l80 144-83.8 67c36.1 68.4 92.3 124.6 160.8 160.8l67-83.8 144 80-32 144h-32C200.6 512 0 311.4 0 64V32z" /></svg>
                    <div>01942 894 596</div>
                  </a>
                  <a href="mailto:hello@madebyshape.co.uk" target="_blank" className="footer-contact-row" style={{ color: "inherit", textDecoration: "none" }}>
                    <svg width={12} height={12} viewBox="0 0 512 512" fill="currentColor" aria-hidden="true"><path d="M0 64h512v80L256 320 0 144V64zm0 384V182.8l237.9 163.6 18.1 12.4 18.1-12.5L512 182.8V448H0z" /></svg>
                    <div>hello@madebyshape.co.uk</div>
                  </a>
                  <div className="footer-contact-row" style={{ marginTop: 24, marginBottom: 8 }}>
                    <svg className="footer-contact-pin" width={12} height={16} viewBox="0 0 384 512" fill="currentColor" aria-hidden="true"><path d="M192 512s192-208 192-320C384 86 298 0 192 0S0 86 0 192c0 112 192 320 192 320zm0-384a64 64 0 110 128 64 64 0 110-128z" /></svg>
                    {/* R57 J: live address is a <p> with U+2028 line
                        separators + <br>s (textContent carries the
                        separators), not stacked divs that lose them. */}
                    <p style={{ lineHeight: "28px", margin: 0 }}>
                      MadeByShape{"\u2028"}<br />1 Gibfield Park Avenue{"\u2028"}<br />Atherton Manchester{"\u2028"}<br />M46 0SU
                    </p>
                  </div>
                  <a href="https://what3words.com/topped.little.pirate" target="_blank" rel="noopener noreferrer" className="footer-contact-row" style={{ color: "inherit", textDecoration: "none" }}>
                    <svg width={12} height={12} viewBox="0 0 11 11" fill="currentColor" aria-hidden="true"><path d="M10.998 5.5c0 .952.005 1.903-.002 2.854-.005.614-.119 1.2-.51 1.7-.4.512-.924.81-1.564.891a6.95 6.95 0 01-.857.051c-1.8.005-3.599.006-5.398 0-.495-.002-.984-.068-1.425-.318C.564 10.295.167 9.713.055 8.944a5.315 5.315 0 01-.052-.753C0 6.348 0 4.506.003 2.664c0-.532.08-1.05.369-1.513C.762.524 1.33.159 2.057.057a6.29 6.29 0 01.857-.053 930.1 930.1 0 015.424 0c.504.002 1 .072 1.447.332a2.278 2.278 0 011.16 1.725c.036.253.048.51.05.767.006.89.003 1.782.003 2.673zm-2.33-2.029c-.007-.178-.073-.295-.21-.369-.229-.123-.483-.015-.572.248-.24.71-.477 1.42-.715 2.13l-.635 1.898c-.084.251.01.465.234.545.226.081.437-.042.527-.31L8.632 3.62c.02-.056.028-.115.037-.15zm-2.48-.416c-.183 0-.32.102-.387.297l-.547 1.63-.802 2.397c-.074.22-.01.41.167.513.23.134.492.021.587-.258.216-.64.429-1.281.643-1.922.236-.706.473-1.41.707-2.117.093-.278-.088-.539-.368-.54zM2.332 7.528c.01.181.081.3.223.373.224.115.473.003.56-.254.177-.519.35-1.039.523-1.558l.827-2.469c.086-.256-.024-.49-.258-.554-.213-.059-.416.06-.496.296-.45 1.342-.898 2.684-1.346 4.026-.018.052-.025.107-.033.14z" /></svg>
                    <div>///topped.little.pirate</div>
                  </a>
                </div>
              </div>
            </div>
            {/* Round 17 (item 12a): "Crafting since 2010" is a giant
                centered display line in its OWN full-panel-width row above
                the bottom row — like live, where it is a direct child of
                the dark panel (<div class="w-full justify-center ...">),
                NOT inside the padded content container (at 10vw it wraps
                inside the container's narrower width). The bottom row below
                is likewise a direct child of the panel (round 23, item 1)
                and carries its own px-6 | lg:px-20 | xl:px-24 padding
                (.footer-bottom in globals.css). */}
          <div className="footer-crafting">
            <div>Crafting since 2010</div>
          </div>
          {/* Round 54 (F3): live's bottom bar has NO top padding and NO
              top border (live: w-full flex flex-wrap items-center
              justify-between px-6 | lg:px-20 | xl:px-24 only) - the
              24px padding-top + 1px border-top in globals.css
              (.footer-bottom, F2-owned) make the bar 57px tall vs live's
              36px and the footer 867.4px vs live's 848px. Overridden
              here with inline styles; globals.css should drop those two
              declarations (see report). Round 54 (G2): live's bottom-row
              links compute line-height 21px (14px text); the replica
              inherited 22.4px, so the link boxes were 22.4 tall at
              y-offset +6.8 in the 36px bar vs live's 21 tall at +7.5.
              line-height 21px here matches live's computed value. */}
          {/* Round 56 (footer fix): live's bottom-row items sit 20px
              apart (the replica used gap 8, so the right-hand links sat
              7-28px too far left) and live's text is narrower (Oldschool
              Grotesk, tracking -0.4px) than the replica's Inter.
              gap 20 + calibrated tracking -0.055em puts the item x
              positions within ~3px of live; the wordmark's old
              marginRight 12 is dropped so © stays at x220
              (136 + 64 + 20 gap). Colour matches live's item grey
              rgb(153,154,154) exactly. */}
          <div className="footer-bottom" style={{ paddingTop: 0, borderTop: "none", lineHeight: "21px", letterSpacing: "-0.055em", color: "rgb(153, 154, 154)" }}>
              {/* Live footer bottom (round 13): two groups with standalone
                  "|" separators, exactly as on live — "© MadeByShape Ltd
                  2026 | Company Reg Number 10529058" and "Web Design
                  Manchester | All Rights Reserved | Privacy Policy
                  (you really care?)" (the parenthetical is lg-and-up only,
                  as on live). */}
              <span style={{ display: "inline-flex", alignItems: "center", gap: 20 }}>
                {/* Live footer bottom row, bottom-left (r18/home.html):
                    the "Shape." wordmark SVG (viewBox 0 0 253.89 72.05,
                    w-16 h-8, white fill, hidden below lg, lg:inline-block)
                    beside the copyright — the exact live path data. */}
                <svg viewBox="0 0 253.89 72.05" width={64} height={32} fill="currentColor" aria-hidden="true" className="hidden lg:inline-block" style={{ color: "#ffffff", flexShrink: 0, marginBottom: 4 }}>
                  <path d="M40.67 28.36c-1.84-1.21-3.7-2.09-5.57-2.65-1.87-.55-3.33-.93-4.38-1.15-3.53-.9-6.39-1.63-8.57-2.21-2.19-.58-3.9-1.16-5.13-1.74-1.24-.58-2.07-1.21-2.49-1.9-.42-.68-.63-1.58-.63-2.69 0-1.21.26-2.21.79-3s1.2-1.45 2.01-1.98c.82-.53 1.72-.89 2.73-1.11 1-.21 2-.32 3-.32 1.53 0 2.94.13 4.23.4 1.29.26 2.44.71 3.44 1.34 1 .63 1.8 1.5 2.41 2.61.47.85.78 1.87.95 3.06.09.64.64 1.12 1.29 1.12h9.48c.76 0 1.36-.65 1.31-1.41-.16-2.66-.76-4.97-1.82-6.92a16.245 16.245 0 00-5.02-5.65c-2.11-1.47-4.52-2.54-7.23-3.2-2.71-.66-5.54-.99-8.49-.99-2.53 0-5.06.34-7.58 1.03-2.53.68-4.79 1.74-6.79 3.16-2 1.42-3.62 3.2-4.86 5.33s-1.86 4.65-1.86 7.54c0 2.58.49 4.78 1.46 6.6.97 1.82 2.25 3.33 3.83 4.54s3.37 2.2 5.37 2.96c2 .76 4.05 1.41 6.16 1.94 2.05.58 4.08 1.11 6.08 1.58s3.79 1.03 5.37 1.66 2.86 1.42 3.83 2.37 1.46 2.19 1.46 3.71c0 1.42-.37 2.59-1.11 3.52-.74.92-1.66 1.65-2.77 2.17-1.11.53-2.29.88-3.55 1.07-1.26.18-2.45.28-3.55.28-1.63 0-3.21-.2-4.74-.59-1.53-.39-2.86-1-3.99-1.82-1.13-.82-2.04-1.88-2.73-3.2-.54-1.03-.86-2.24-.98-3.63-.06-.67-.62-1.19-1.3-1.19H1.31c-.76 0-1.34.64-1.31 1.39.11 2.89.74 5.43 1.88 7.61 1.32 2.53 3.09 4.61 5.33 6.24s4.82 2.83 7.74 3.59c2.92.76 5.94 1.15 9.04 1.15 3.84 0 7.23-.45 10.15-1.34 2.92-.89 5.37-2.15 7.35-3.75 1.97-1.61 3.46-3.52 4.46-5.73 1-2.21 1.5-4.61 1.5-7.19 0-3.16-.67-5.75-2.01-7.78-1.34-2.03-2.94-3.65-4.78-4.86zm48.58-7.94c-1.11-1.45-2.62-2.58-4.54-3.4-1.92-.82-4.38-1.22-7.39-1.22-2.11 0-4.27.54-6.48 1.62-.27.13-.54.28-.8.43s-3.12 1.97-3.12 1.97a1.15 1.15 0 01-1.77-.97V2.65c0-.72-.59-1.31-1.31-1.31h-8.6c-.72 0-1.31.59-1.31 1.31v53.78c0 .72.59 1.31 1.31 1.31h8.6c.72 0 1.31-.59 1.31-1.31v-20.1c0-4.16.68-7.15 2.05-8.97 1.37-1.82 3.58-2.72 6.64-2.72 2.69 0 4.56.83 5.61 2.49 1.05 1.66 1.58 4.17 1.58 7.54v21.76c0 .72.59 1.31 1.31 1.31h8.6c.72 0 1.31-.59 1.31-1.31V32.62c0-2.53-.22-4.83-.67-6.91-.45-2.08-1.22-3.84-2.33-5.29zm48.82 33.54c-.21-1.68-.32-3.45-.32-5.29V27.42c0-2.47-.55-4.46-1.66-5.96-1.11-1.5-2.53-2.67-4.27-3.52-1.74-.84-3.66-1.41-5.77-1.7-2.11-.29-4.19-.43-6.24-.43-2.27 0-4.52.22-6.75.67-2.24.45-4.25 1.2-6.04 2.25a13.315 13.315 0 00-4.42 4.19c-.93 1.4-1.54 3.08-1.82 5.06-.11.79.51 1.5 1.3 1.5h8.63c.62 0 1.16-.44 1.28-1.05.32-1.67 1.01-2.9 2.06-3.69 1.26-.95 3-1.42 5.21-1.42 1 0 1.94.07 2.8.2.87.13 1.63.39 2.29.79.66.39 1.19.95 1.58 1.66.4.71.59 1.67.59 2.88.05 1.16-.29 2.04-1.03 2.65-.74.61-1.74 1.07-3 1.38-1.26.32-2.71.55-4.34.71-1.63.16-3.29.37-4.98.63-1.69.26-3.36.62-5.02 1.07-1.66.45-3.13 1.12-4.42 2.01-1.29.9-2.34 2.09-3.16 3.59-.82 1.5-1.22 3.41-1.22 5.73 0 2.11.36 3.92 1.07 5.45.71 1.53 1.7 2.79 2.96 3.79s2.74 1.74 4.42 2.21c1.68.47 3.5.71 5.45.71 2.53 0 5-.37 7.43-1.11 2.42-.74 4.53-2.03 6.32-3.87.05.69.14 1.36.28 2.01.07.34.14.67.23 1 .15.56.68.93 1.26.93h8.44c.86 0 1.5-.81 1.27-1.63a13.8 13.8 0 01-.42-2.16zm-11.53-12.01c0 .63-.07 1.47-.2 2.53-.13 1.05-.49 2.09-1.07 3.12-.58 1.03-1.48 1.91-2.69 2.65s-2.92 1.11-5.13 1.11c-.9 0-1.77-.08-2.61-.24-.84-.16-1.58-.43-2.21-.83a4.19 4.19 0 01-1.5-1.62c-.37-.68-.55-1.53-.55-2.53 0-1.05.18-1.92.55-2.61.37-.68.86-1.25 1.46-1.7.6-.45 1.32-.8 2.13-1.07.82-.26 1.65-.47 2.49-.63.9-.16 1.79-.29 2.69-.39.89-.11 1.75-.24 2.57-.4.82-.16 1.58-.36 2.29-.59.87-.29 1.78.36 1.78 1.28v1.92zm57.27-19.51c-1.53-2-3.45-3.61-5.77-4.82-2.32-1.21-5.08-1.82-8.29-1.82-2.53 0-4.85.5-6.95 1.5-.64.31-1.24.69-1.82 1.11l-1.76 1.09c-.77.49-1.77-.07-1.77-.98l-.02-.3c0-.72-.59-1.31-1.31-1.31h-8.04c-.72 0-1.31.59-1.31 1.31v52.52c0 .72.59 1.31 1.31 1.31h8.6c.72 0 1.31-.59 1.31-1.31V56.3c.01-.91 1.1-1.27 1.79-.98l2.38 1.22.05.03c.39.24.77.47 1.19.67 2.13 1.03 4.46 1.54 6.99 1.54 3 0 5.62-.58 7.86-1.74s4.11-2.71 5.61-4.66c1.5-1.95 2.62-4.19 3.36-6.71a27.98 27.98 0 001.11-7.9c0-2.9-.37-5.67-1.11-8.33-.74-2.66-1.87-4.99-3.4-6.99zm-7.19 19.83c-.32 1.58-.86 2.96-1.62 4.15a8.893 8.893 0 01-3 2.88c-1.24.74-2.78 1.11-4.62 1.11s-3.32-.37-4.58-1.11c-1.26-.74-2.28-1.7-3.04-2.88-.76-1.18-1.32-2.57-1.66-4.15-.34-1.58-.51-3.19-.51-4.82s.16-3.32.47-4.9c.32-1.58.85-2.97 1.62-4.19.76-1.21 1.76-2.2 3-2.96 1.24-.76 2.78-1.15 4.62-1.15s3.3.38 4.54 1.15c1.24.76 2.25 1.77 3.04 3 .79 1.24 1.36 2.65 1.7 4.23.34 1.58.51 3.19.51 4.82s-.16 3.24-.47 4.82zm53.05-19.04c-1.66-2.26-3.78-4.07-6.36-5.41-2.58-1.34-5.61-2.01-9.08-2.01-3.11 0-5.94.55-8.49 1.66-2.55 1.11-4.75 2.62-6.6 4.54-1.84 1.92-3.27 4.2-4.27 6.83-1 2.63-1.5 5.48-1.5 8.53s.49 6.06 1.46 8.69 2.36 4.9 4.15 6.79c1.79 1.9 3.98 3.36 6.56 4.38 2.58 1.03 5.48 1.54 8.69 1.54 4.63 0 8.58-1.05 11.85-3.16 2.85-1.84 5.06-4.74 6.62-8.71.34-.86-.3-1.8-1.22-1.8h-7.13c-.49 0-.94.27-1.16.71-.49 1-1.4 1.97-2.73 2.88-1.63 1.13-3.58 1.7-5.85 1.7-3.16 0-5.58-.82-7.27-2.45-1.45-1.4-2.33-3.55-2.65-6.43a1.32 1.32 0 011.31-1.47h26.79c.7 0 1.29-.55 1.31-1.25.07-2.71-.21-5.32-.85-7.83-.74-2.9-1.93-5.48-3.59-7.74zm-8.48 9.72h-15.08c-.84 0-1.46-.77-1.29-1.59.08-.35.17-.72.28-1.1.29-1 .79-1.95 1.5-2.84.71-.89 1.66-1.65 2.84-2.25 1.19-.6 2.67-.91 4.46-.91 2.74 0 4.78.74 6.12 2.21 1.07 1.18 1.88 2.78 2.43 4.83.22.83-.41 1.65-1.27 1.65z" />
                </svg>
                <span>© MadeByShape Ltd 2026</span>
                <span>|</span>
                <span>Company Reg Number 10529058</span>
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 20 }}>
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
    </footer>
    </>
  );
}
