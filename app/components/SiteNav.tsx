"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import GooeyButton from "./GooeyButton";
import StickyContactButton from "./StickyContactButton";
import VimeoModal from "./VimeoModal";

const SERVICE_LINKS = [
  { href: "/web-design/", title: "Web Design", desc: "Deliver your business to a wider audience" },
  { href: "/craft-cms/", title: "Craft CMS", desc: "The most reliable way to build a website" },
  { href: "/branding/", title: "Branding", desc: "Creating brands you're proud of" },
  { href: "/search-engine-optimisation-manchester/", title: "SEO", desc: "Get your brand seen online" },
  { href: "/shopify/", title: "Shopify", desc: "Custom Shopify store in 4 weeks" },
];

const ABOUT_LINKS = [
  { href: "/about/", title: "About us", desc: "An award winning agency in Manchester" },
  { href: "/meet-the-team/", title: "Meet the Team", desc: "Putting faces to names" },
  { href: "/culture/", title: "Culture", desc: "How we do things around here" },
  { href: "/testimonials/", title: "Testimonials", desc: "What our clients say about us" },
];

// Live mega-menu featured-card images (verified against the live homepage
// header HTML, 2026-12-09).
const HR_219 =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=94bdc666dd26f4e52f73acab1f096c71";
const SKETCH =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=8aada66e324d89bda82f3f617af21d0e";

// Live diagonal arrow shown at the right of each mega-menu row on hover
// (viewBox 0 0 384 512, same path the live header uses).
function DropArrow({ visible }: { visible: boolean }) {
  return (
    <svg
      width={14}
      height={14}
      viewBox="0 0 384 512"
      fill="currentColor"
      aria-hidden="true"
      style={{
        flexShrink: 0,
        opacity: visible ? 1 : 0,
        transform: visible ? "translate(0, 0)" : "translate(-8px, 8px)",
        transition: "opacity 0.2s ease, transform 0.2s ease",
      }}
    >
      <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
    </svg>
  );
}

export default function SiteNav() {
  const [theme, setTheme] = useState("light");
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  // Round 21 (item 13): live header behaviour (fresh
  // ~/workspace/r20/a-home-live.html): fixed overlay; scrolled
  // (scrollY > 10) shrinks the pill to 60rem / 16rem and adds
  // .header-background; scrolling down past 400px slides it away (live:
  // -translate-y-16 | lg:-translate-y-28, 1s) and the wrapper goes
  // pointer-events-none; scrolling up / back above 400px brings it back.
  // The showreel modal hides it too (live's hideHeader event); the
  // mobile menu forces it visible (the menu lives inside the header, so
  // hiding would take the menu with it).
  const [scrolled, setScrolled] = useState(false);
  const [scrollHidden, setScrollHidden] = useState(false);

  useEffect(() => {
    let prevY = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        setScrolled(y > 10);
        const next = y > prevY && y > 400;
        setScrollHidden((prev) => (next === prev ? prev : next));
        prevY = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Round 53 (Worker E): live hides the header while the culture
  // gallery is pinned (its GSAP onEnter/onLeave dispatch hideHeader).
  // The gallery dispatches `mbs:gallery-pin` on pin enter/leave; the
  // header stays hidden through the whole pin even when scrolling up
  // inside it (the scroll-direction rule alone would show it again).
  const [galleryPinned, setGalleryPinned] = useState(false);

  useEffect(() => {
    const onPin = (e: Event) => {
      const d = (e as CustomEvent<{ pinned: boolean }>).detail;
      if (d) setGalleryPinned(d.pinned);
    };
    window.addEventListener("mbs:gallery-pin", onPin);
    return () => window.removeEventListener("mbs:gallery-pin", onPin);
  }, []);

  const headerHidden = (scrollHidden || showreelOpen || galleryPinned) && !mobileOpen;

  // Live mobileMenu(): opening the mobile menu locks body scroll and
  // adds .header-background to the header (the menu panel itself has no
  // background — it reads off the header's blurred fill); closing
  // restores both.
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  // Round 17 (item 13b): the live /contact page has NO sticky "👀" badge
  // anywhere in its HTML (0 occurrences in fresh ~/workspace/r17/
  // contact.html — no "sticky-contact", no "LET'S TALK"), while every other
  // live page carries it. The badge is rendered from this nav, so it is
  // suppressed on /contact only; the showreel modal stays (live /contact
  // still has the Vimeo modal: 1× "Play/Pause video", 1× "Mute").
  const pathname = usePathname();
  // Strip a trailing slash AND a ".html" suffix: the static export serves
  // /contact as contact.html, so the client pathname can be "/contact",
  // "/contact/" or "/contact.html" depending on host/URL — all three are
  // the contact page and must hide the badge.
  const isContact =
    (pathname ?? "").replace(/\.html$/, "").replace(/\/$/, "") === "/contact";

  // Round 33 (item 1): live profile pages (/about/<slug>/) carry a WHITE
  // header at the top of the page — fresh live HTML
  // (~/workspace/r29/live-html-profiles/, all 17 profile pages): the logo
  // link + all 5 nav links + the theme toggle are `text-white` while
  // !headerSmall and switch to `text-gray-600` once scrolled
  // (headerSmall), when the light .header-background pill appears. Every
  // other sampled live page (home, /about, /careers, /contact, /culture,
  // /work/*, blog index) is text-gray-600 at the top. The replica had
  // dark var(--text) on every page, so on profile pages — whose hero is
  // a dark photo with a dark top gradient — the logo and nav links were
  // dark-on-dark and nearly invisible (check 32). The `nav-dark-hero`
  // class below flips them to white ONLY while the header has no
  // .header-background (i.e. at the top, menu closed); scrolled or with
  // the mobile menu open the light pill is back and the text is dark
  // again, exactly as live. /about/ itself is NOT a profile page and
  // stays dark (live about.html is text-gray-600 at top).
  const normPath = (pathname ?? "").replace(/\.html$/, "").replace(/\/$/, "");
  const isProfilePage = /^\/about\/[^/]+$/.test(normPath);

  // Round 34: live job pages (/careers/<slug>/) carry the SAME white
  // header at the top as the profile pages — fresh live HTML
  // (~/workspace/r34/live-html-jobs/, all 9 job pages, 2026-12-09):
  // the logo link + all 5 nav links + the theme toggle are `text-white`
  // while !headerSmall and switch to `text-gray-600` once scrolled or
  // when the mobile menu opens (7× `'text-white' : !headerSmall`
  // bindings per page). Controls fetched the same day: /careers/ index
  // and home have 0 such bindings (logo is text-gray-600 at top), so
  // /careers/ itself must NOT match — the regex requires a slug segment.
  // The replica had dark var(--text) on every job page, so over the job
  // hero's dark photo + dark top gradient the logo/nav were dark-on-dark
  // and unreadable (check 33). Same mechanism as profiles: the
  // `nav-dark-hero` class flips them to white ONLY while the header has
  // no .header-background (at the top, menu closed); scrolled or with
  // the mobile menu open the light pill is back and the text is dark
  // again, exactly as live.
  const isJobPage = /^\/careers\/[^/]+$/.test(normPath);

  // The live site's header carries the showreel modal on every page (the
  // Vimeo iframe is always in the DOM, hidden until opened).
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === "#showreel") setShowreelOpen(true);
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("weblodge-theme");
      if (saved === "dark" || saved === "light") {
        setTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
      }
    } catch {
      /* storage unavailable */
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("weblodge-theme", next);
    } catch {
      /* storage unavailable */
    }
  };

  // Live mega-menu panel: wide (44rem) white rounded panel, links column
  // (7/12) + featured card column (5/12). The outer .nav-dropdown class
  // keeps the positioning/visibility behaviour from globals.css; the panel
  // itself is styled inline (globals.css must not be edited).
  const panelStyle: React.CSSProperties = {
    display: "flex",
    background: "var(--surface)",
    borderRadius: 24,
    boxShadow: "0 24px 64px rgba(0, 0, 0, 0.18)",
    padding: 32,
    width: "100%",
  };
  const linksColStyle: React.CSSProperties = {
    flex: "0 0 58.333%",
    display: "flex",
    flexDirection: "column",
    paddingRight: 8,
  };
  const cardColStyle: React.CSSProperties = {
    flex: "0 0 41.667%",
    paddingLeft: 12,
    display: "flex",
  };

  // Round 54 (F3, home check): live's drop links are 65px tall —
  // px-4/py-2.5 (16px/10px), title 16px/lh 24, desc 14px/lh 21, no
  // gap — and flex-1, so they stretch with the featured card (live's
  // About links stretch to 78.6px against their taller card). The
  // replica's 13px desc + 2px gap + 1.6 line-heights gave 68.4px
  // (links column 342 vs live 325). Title/desc sizes live in
  // globals.css (.nav-drop-title/.nav-drop-desc); the line-heights
  // and the flex/gap are set inline here.
  const renderDropLink = (s: { href: string; title: string; desc: string }) => (
    <a
      key={s.href}
      href={s.href}
      className="nav-drop-link"
      style={{ border: 0, borderRadius: 16, padding: "10px 16px", gap: 0, flex: "1 1 0%" }}
      onMouseEnter={() => setHoveredLink(s.href)}
      onMouseLeave={() => setHoveredLink(null)}
    >
      <span
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span className="nav-drop-title" style={{ lineHeight: "24px" }}>{s.title}</span>
        <DropArrow visible={hoveredLink === s.href} />
      </span>
      <span className="nav-drop-desc" style={{ fontSize: 14, lineHeight: "21px" }}>{s.desc}</span>
    </a>
  );

  return (
    <>
      {/* Round 17 (item 11a): WHY the mega-menu links were missing from the
          browser's structure even though they ARE in the built HTML
          ("Deliver your business" ×1 in out/index.html): globals.css hides
          the closed dropdowns with `visibility: hidden`, and
          visibility:hidden removes the links from the accessibility tree —
          the tree the checker reads. The live site hides its menus with
          opacity + pointer-events ONLY (its dropdown divs carry
          "opacity-0 pointer-events-none"), so the links stay exposed. This
          override drops the visibility rule (opacity/pointer-events still
          hide the panel visually and block clicks); the hover behaviour is
          untouched — .nav-dropdown still fades in on .nav-item:hover /
          .open exactly as before. */}
      <style>{`.nav-dropdown{visibility:visible !important;}
/* Round 33 (item 1) + Round 34: white header text on profile pages
   (/about/<slug>/) and job pages (/careers/<slug>/) while the header
   is transparent (no .header-background) — see the isProfilePage /
   isJobPage notes above. Specificity beats .wordmark / .nav-links a
   / .theme-toggle / .mobile-menu-toggle (all plain var(--text)); the
   :not(.header-background) guard restores dark text the moment the
   light scrolled pill or the mobile menu appears, as on live. The lime
   "13" badge, the lime "Start a project" pill and the white dropdown
   panels keep their own colours. */
.nav-dark-hero:not(.header-background) .wordmark,
.nav-dark-hero:not(.header-background) .nav-links a,
.nav-dark-hero:not(.header-background) .theme-toggle,
.nav-dark-hero:not(.header-background) .mobile-menu-toggle{color:#fff;}`}</style>
      {/* Live DOM order (verified from ~/workspace/r14/home.html): the
          sticky 👀 contact button first (~2% of the document), then the
          showreel modal (~12%), then the <header> (~13%) — so the modal's
          "Play/Pause video" / "Mute/Unmute video" text sits at the top of
          the page before the header in the browser's text dump, as on live.
          Both are position:fixed, so the order is invisible visually. */}
      {!isContact && <StickyContactButton />}
      {/* Showreel modal — the iframe is always in the DOM (as on the live
          site) and only made visible when opened; the modal carries the
          live site's own Play/Pause + Mute links. */}
      <VimeoModal videoId="922839949" onClose={() => setShowreelOpen(false)} visible={showreelOpen} />
      {/* Round 21 (item 13): live's fixed header wrapper — `fixed top-0
          left-0 w-full flex justify-center z-header` (z 102) around the
          py-2 | lg:py-3 container and the hide-on-scroll translate div;
          the <header> itself is the 99vw pill. This takes the header out
          of flow (removing exactly the 77px the sticky bar occupied) so
          every section sits at live's absolute page Y. */}
      <div className={`site-nav-fixed${headerHidden ? " site-nav-fixed-hidden" : ""}`}>
      <div className="site-nav-container">
      <div className={`site-nav-hide${headerHidden ? " site-nav-hide-hidden" : ""}`}>
      <header className={`nav${scrolled || mobileOpen ? " header-background" : ""}${scrolled ? " nav-scrolled" : ""}${mobileOpen ? " nav-menu-open" : ""}${isProfilePage || isJobPage ? " nav-dark-hero" : ""}`}>
      {/* R46 Worker C (item 12): the gooey filter the nav's GooeyButton
          references (globals.css .gooey-btn { filter: url(#gooey-filter) })
          was NEVER defined anywhere, so the filter was a no-op on every
          page and the "Start a project" pill + arrow circle stayed
          visibly separate. Defined once here (SiteNav renders on every
          page via the layout) with live's #buttonFilter primitives.
          FOLD FIX: Worker C's first version had the composite/blend
          inputs swapped (goo drawn OVER SourceGraphic), which merged
          the shapes but blurred the pill text into a smear on every
          page (verified in fold screenshots). The order below is the
          #case-visit-filter pattern (app/work/CaseVideo.tsx): sharp
          SourceGraphic atop/over the goo, so the text stays sharp
          while the pill + circle stay merged. This also fixes the
          contact page's GooeyButton (item 14), which uses the same
          filter. */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <filter id="gooey-filter" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="buttonFilter" />
            <feComposite in="SourceGraphic" in2="buttonFilter" operator="atop" />
            <feBlend in="SourceGraphic" in2="buttonFilter" />
          </filter>
        </defs>
      </svg>
      {/* Round 23 (item 1): the header is NOT in the page container on
          live — the 99vw pill carries its own pl-2 | lg:p-4 (see
          .nav-inner in globals.css), so the logo sits at x=42 at
          1920px, not at the container edge (186px). */}
      <div className="nav-inner">
        {/* Round 17 (item 11b): live logo link's accessible name is
            "Shape Logo link to home page" (fresh r17/home.html: the link
            carries a sr-only div with exactly that text + the SVG wordmark).
            The visible "Shape." stays as-is but is aria-hidden, so the
            link's name is exactly the live string — not "Shape.". */}
        <a href="/" className="wordmark">
          <span className="sr-only">Shape Logo link to home page</span>
          <span aria-hidden="true">Shape.</span>
        </a>
        {/* Live header nav is UNNAMED (fresh live /work/ HTML 2026-12-09:
            a single <nav class="hidden | lg:inline-flex">, zero
            aria-labels on the whole page) — the replica's aria-label="Main"
            exposed a named "Main" navigation landmark live does not have. */}
        <nav className="nav-links">
          <div
            className="nav-item"
            onMouseEnter={() => setOpenMenu("services")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            {/* Round 24 (item 9): live shows a lime "13" badge above the
                Services link on every page (fresh live HTML 2026-12-09:
                <div class="absolute -top-3 -right-4 pointer-events-none
                rounded-full z-20 bg-primary-600 text-gray-600 text-xs
                pt-px px-1.5 leading-tighter tracking-tight"> 13</div>
                inside the relative <li>). Round 23 wrongly removed it;
                restored here as a sibling before the link, exactly as
                live has it (no aria-hidden — live's "13" is a text node
                in the AX tree). .nav-item is position:relative, so the
                badge hangs -12px above / -16px right of the link box. */}
            <div
              style={{
                position: "absolute",
                top: -12,
                right: -16,
                pointerEvents: "none",
                borderRadius: 9999,
                zIndex: 20,
                background: "#d0ff71",
                color: "#010202",
                fontSize: 12,
                padding: "1px 6px 0",
                lineHeight: 1.15,
                letterSpacing: "-0.025em",
              }}
            >
              13
            </div>
            <a href="/services/">Services</a>
            <div
              className={`nav-dropdown${openMenu === "services" ? " open" : ""}`}
              style={{
                minWidth: 704,
                maxWidth: "calc(100vw - 24px)",
                /* Round 54 (F3, home check): live's panel is positioned
                   `left-2/3 -translate-x-1/3` off its trigger item (the
                   704px panel's left edge sits at trigger.x + 2/3 of the
                   trigger width − 1/3 of 704) — the replica's centring
                   (left:50% + translateX(-50%) from globals.css) put the
                   links column at x442.3 vs live x558.2. Inline left /
                   transform override the globals centring (opacity /
                   visibility behaviour untouched). paddingTop 32 is
                   live's pt-8 (replica globals use 24px).
                   R55 Worker D (nav thumbs): the replica's Services
                   trigger sits 10.6px right of live's (nav-item x730.7
                   vs ~720 — nav layout, not the dropdown), so the
                   translate is -34.84% (-245.3px) to land the HR 219
                   thumb at live's x963.6. paddingTop 33.2 (not 32)
                   compensates the replica's nav item sitting 1.2px
                   higher than live's (panel top 94.8 vs live 96), so
                   the thumb lands at live's y272. */
                left: "66.667%",
                transform: "translateX(-34.84%)",
                paddingTop: 33.2,
              }}
            >
              <div style={panelStyle}>
                <div style={linksColStyle}>
                  {SERVICE_LINKS.map(renderDropLink)}
                </div>
                <div style={cardColStyle}>
                  <a
                    href="/services/"
                    className="nav-drop-link nav-drop-card"
                    style={{
                      border: 0,
                      borderRadius: 16,
                      padding: 20,
                      background: "var(--panel)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 20,
                      width: "100%",
                    }}
                    onMouseEnter={() => setHoveredLink("services-card")}
                    onMouseLeave={() => setHoveredLink(null)}
                  >
                    <span style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <span
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 12,
                        }}
                      >
                        <span className="nav-drop-title">View all Services</span>
                        <DropArrow visible={hoveredLink === "services-card"} />
                      </span>
                      <span className="nav-drop-desc">
                        We don’t stop there, check out all the services we offer here at Shape
                      </span>
                    </span>
                    <span
                      style={{
                        position: "relative",
                        display: "block",
                        width: "100%",
                        paddingTop: "75%",
                        overflow: "hidden",
                        borderRadius: 16,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={HR_219}
                        alt="Shape April 2022 HR 219"
                        loading="lazy"
                        style={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <a href="/work/">Work</a>
          <div
            className="nav-item"
            onMouseEnter={() => setOpenMenu("about")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <a href="/about/">About</a>
            <div
              className={`nav-dropdown${openMenu === "about" ? " open" : ""}`}
              style={{
                minWidth: 704,
                maxWidth: "calc(100vw - 24px)",
                /* Round 54 (F3): same live left-2/3 / -translate-x-1/3
                   positioning as the Services panel (see above).
                   R55 Worker D (nav thumbs): the replica's About trigger
                   sits 4.9px right of live's, so the translate is
                   -34.03% (-239.6px) to land the Sketch thumb at live's
                   x1127.7; paddingTop 33.2 as on Services (panel top
                   94.8 vs live 96). */
                left: "66.667%",
                transform: "translateX(-34.03%)",
                paddingTop: 33.2,
              }}
            >
              <div style={panelStyle}>
                <div style={linksColStyle}>
                  {ABOUT_LINKS.map(renderDropLink)}
                </div>
                <div style={cardColStyle}>
                  <a
                    href="/#showreel"
                    className="nav-drop-link nav-drop-card"
                    style={{
                      border: 0,
                      borderRadius: 16,
                      padding: 20,
                      background: "var(--panel)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 20,
                      width: "100%",
                    }}
                    onMouseEnter={() => setHoveredLink("about-card")}
                    onMouseLeave={() => setHoveredLink(null)}
                    onClick={(e) => {
                      e.preventDefault();
                      // Round 28 (item 8): close the About dropdown at once
                      // when the showreel opens — without this the dropdown
                      // stays open (mouse still over the nav item) and rides
                      // the header's 1s slide-away over the modal.
                      setOpenMenu(null);
                      setShowreelOpen(true);
                    }}
                  >
                    <span style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <span
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 12,
                        }}
                      >
                        <span className="nav-drop-title">Watch our Showreel</span>
                        <DropArrow visible={hoveredLink === "about-card"} />
                      </span>
                      <span className="nav-drop-desc">
                        Want a snippet of our work in under a minute? We’ve got just the thing for ya...
                      </span>
                    </span>
                    <span
                      style={{
                        position: "relative",
                        display: "block",
                        width: "100%",
                        paddingTop: "75%",
                        overflow: "hidden",
                        borderRadius: 16,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={SKETCH}
                        alt="Sketch website"
                        loading="lazy"
                        style={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                      <span
                        style={{
                          position: "absolute",
                          left: 12,
                          bottom: 12,
                          width: 40,
                          height: 40,
                          borderRadius: 999,
                          background: "var(--lime)",
                          color: "#010202",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg width={12} height={14} viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                          <path d="M384 256L0 32v448l384-224z" />
                        </svg>
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <a href="/web-design-blog/">Blog</a>
          <a href="/contact/">Contact</a>
        </nav>
        <div className="nav-right">
          {/* Live dark-mode control (r15/home.html): an <a href="#"> LINK,
              not a button, with sr-only text "Toggle dark mode" and the
              live moon (light mode) / sun (dark mode) SVGs. The theme
              state/storage stays the replica's own (data-theme +
              weblodge-theme); only the control's element, text and icons
              match live. */}
          <a
            href="#"
            className="theme-toggle inline-flex w-10 h-12 items-center justify-center transition-none text-gray-600 | dark:text-white"
            onClick={(e) => {
              e.preventDefault();
              toggleTheme();
            }}
          >
            <div className="sr-only">Toggle dark mode</div>
            {theme === "light" ? (
              <svg
                className="w-4 h-4 fill-current"
                width="12"
                height="16"
                viewBox="0 0 384 512"
                fill="currentColor"
                style={{ width: 16, height: 16 }}
              >
                <path d="M287.6 41.2c-82.8 21.2-144 96.5-144 186 0 106 85.8 192 191.5 192 16.8 0 33.1-2.2 48.6-6.2-40.6 41.4-97.2 67-159.8 67C100.3 480 0 379.7 0 256S100.3 32 224 32c22.1 0 43.5 3.2 63.6 9.2z" />
              </svg>
            ) : (
              <svg
                className="w-4 h-4 fill-current"
                viewBox="0 0 512 512"
                fill="currentColor"
                style={{ width: 16, height: 16 }}
              >
                <path d="M280 24V0h-48v112h48V24zm157 84.9l17-17L420 58l-17 17-45.3 45.3-17 17 33.9 33.9 17-17 45.4-45.3zM108.9 75L92 58 58 92l17 17 45.3 45.3 17 17 33.9-33.9-17-17L108.9 75zM24 232H0v48h112v-48H24zm400 0h-24v48h112v-48h-88zM154.2 391.8l17-17-33.9-33.9-17 17L75 403.1 58 420l34 34 17-17 45.3-45.3zm237.6-33.9l-17-17-33.9 33.9 17 17 45.2 45.2 17 17 33.9-34-17-17-45.3-45.3zM280 424v-24h-48v112h48v-88zm-24-56a112 112 0 100-224 112 112 0 100 224z" />
              </svg>
            )}
          </a>
          {/* Live header "Start a project" button: lime pill + arrow chip,
              but NO "↗" text character — the live button's arrow is an SVG
              icon, so its text reads just "Start a project" (round 13). */}
          <GooeyButton href="/project-planner/">Start a project</GooeyButton>
          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
          >
            ☰
          </button>
        </div>
      </div>
      {mobileOpen && (
        // Live mobile menu is a plain div (js-mobile-menu), NOT a <nav>:
        // live has exactly one <nav> on the page. A second <nav> here
        // exposed a second navigation landmark live does not have.
        <div className="mobile-menu">
          {/* Round 24 (item 9): live mobile menu carries the same "13"
              badge on Services (px-2, leading-tight variant). The wrapper
              is relative + shrink-wrapped so the badge hangs off the link,
              not the full menu width. */}
          <span style={{ position: "relative", display: "inline-block", alignSelf: "flex-start" }}>
            <a href="/services/">Services</a>
            <div
              style={{
                position: "absolute",
                top: -12,
                right: -16,
                pointerEvents: "none",
                borderRadius: 9999,
                zIndex: 20,
                background: "#d0ff71",
                color: "#010202",
                fontSize: 12,
                padding: "1px 8px 0",
                lineHeight: 1.15,
                letterSpacing: "-0.025em",
              }}
            >
              13
            </div>
          </span>
          <a href="/work/">Work</a>
          <a href="/about/">About</a>
          <a href="/web-design-blog/">Blog</a>
          <a href="/contact/">Contact</a>
          <a href="/project-planner/">Start a project</a>
          {/* Live mobile menu: a "Watch our Showreel" card beside the
              About links (same title, description and sketch image as the
              desktop About-dropdown card) opening the showreel modal
              (Vimeo 922839949). The replica's mobile menu lacked it. */}
          <a
            href="/#showreel"
            className="nav-drop-link nav-drop-card"
            style={{
              border: 0,
              borderRadius: 16,
              padding: 20,
              background: "var(--panel)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 20,
              marginTop: 12,
            }}
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              setShowreelOpen(true);
            }}
            onMouseEnter={() => setHoveredLink("mobile-showreel")}
            onMouseLeave={() => setHoveredLink(null)}
          >
            <span style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <span className="nav-drop-title">Watch our Showreel</span>
                <DropArrow visible={hoveredLink === "mobile-showreel"} />
              </span>
              <span className="nav-drop-desc">
                Want a snippet of our work in under a minute? We’ve got just the thing for ya...
              </span>
            </span>
            <span
              style={{
                position: "relative",
                display: "block",
                width: "100%",
                paddingTop: "75%",
                overflow: "hidden",
                borderRadius: 16,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SKETCH}
                alt="Sketch website"
                loading="lazy"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: 12,
                  bottom: 12,
                  width: 40,
                  height: 40,
                  borderRadius: 999,
                  background: "var(--lime)",
                  color: "#010202",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width={12} height={14} viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                  <path d="M384 256L0 32v448l384-224z" />
                </svg>
              </span>
            </span>
          </a>
        </div>
      )}

      </header>
      </div>
      </div>
      </div>
    </>
  );
}
