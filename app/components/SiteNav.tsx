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
// R56 residual (worker R): live serves these as <picture> with a
// webp source srcset (400/800/1200w, sizes 100vw) over the img's own
// srcset — at 1920 the browser picks the 1200w file and naturalWidth
// reads 1920 (density scaling). The replica's bare w=800 src read
// 800x600 and looked softer. Signed URLs verbatim from live.
const HR_219 =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=eacf3302cbf0f702c339077ed95bce06";
const HR_219_WEBP = "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=eacf3302cbf0f702c339077ed95bce06 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=94bdc666dd26f4e52f73acab1f096c71 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=1200&h=900&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=2deedf480c9c24ba1cd12e009d8a1b0c 1200w";
const HR_219_SRCSET = "https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=400&h=300&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=dc95888b2b42d691958ba44d6f14cfa4 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=800&h=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=2a9e8afe599b77eea7f6ef6b2291dd0b 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=1200&h=900&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=47408998810adbb0b9bdcc96a13b1ac1 1200w";
const SKETCH =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=616287fc56a50b14248e688eb5430935";
const SKETCH_WEBP = "https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=400&h=300&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=616287fc56a50b14248e688eb5430935 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=8aada66e324d89bda82f3f617af21d0e 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=1200&h=900&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=438e1e3662fb9fbb53df517ff93b4a4a 1200w";
const SKETCH_SRCSET = "https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=400&h=300&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=2386de92f2dfb07ed312081fb21a328f 400w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=800&h=600&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=0668421925c4117a6ce4112b6e3f5ee3 800w, https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=1200&h=900&q=95&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=cf032428cb0d3b4b3254c2e99d3dc63c 1200w";

// Live diagonal arrow shown at the right of each mega-menu row on hover
// (viewBox 0 0 384 512, same path the live header uses).
function DropArrow({ visible, size = 14 }: { visible: boolean; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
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
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      // R57 H (G F12): the old rAF throttle dropped the final scroll
      // event on a fast scroll-return to top, leaving the header in
      // the shrunk 60rem state (logo x320 at 1536 vs live 39.7).
      // Handle every event synchronously and force the top state.
      const next = y > 10 && y > prevY && y > 400;
      setScrollHidden((prev) => (next === prev ? prev : next));
      prevY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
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
    // R57 H: body overflow hidden alone did not lock scrolling
    // (wheel scrolled the page to 600; live stays 0) because the
    // scrolling element is <html>. Lock both, block wheel/touch
    // scrolling, and restore the exact prior values on close.
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    const prevOverscroll = document.documentElement.style.overscrollBehavior;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.documentElement.style.overscrollBehavior = "none";
    const block = (e: Event) => e.preventDefault();
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      document.documentElement.style.overscrollBehavior = prevOverscroll;
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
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
      style={{ display: "flex", flexDirection: "column", border: 0, borderRadius: 16, padding: "10px 16px", gap: 0, flex: "1 1 0%", justifyContent: "center" }}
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
      {/* R57 H: live .menu-background backdrop (blur at >=1280,
          rgba(245,245,245,.9) below) behind dropdowns/mobile menu. */}
      <div
        className={`menu-background${openMenu || mobileOpen ? " open" : ""}`}
        aria-hidden="true"
        onClick={() => {
          setOpenMenu(null);
          setMobileOpen(false);
        }}
      />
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
          {/* R57 H: live inline SVG wordmark (viewBox 253.89x72.05,
              80x32 below lg, 96x40 at lg+ via .wordmark box), not text. */}
          <svg viewBox="0 0 253.89 72.05" aria-hidden="true" focusable="false">
            <path d="M40.67 28.36c-1.84-1.21-3.7-2.09-5.57-2.65-1.87-.55-3.33-.93-4.38-1.15-3.53-.9-6.39-1.63-8.57-2.21-2.19-.58-3.9-1.16-5.13-1.74-1.24-.58-2.07-1.21-2.49-1.9-.42-.68-.63-1.58-.63-2.69 0-1.21.26-2.21.79-3s1.2-1.45 2.01-1.98c.82-.53 1.72-.89 2.73-1.11 1-.21 2-.32 3-.32 1.53 0 2.94.13 4.23.4 1.29.26 2.44.71 3.44 1.34 1 .63 1.8 1.5 2.41 2.61.47.85.78 1.87.95 3.06.09.64.64 1.12 1.29 1.12h9.48c.76 0 1.36-.65 1.31-1.41-.16-2.66-.76-4.97-1.82-6.92a16.245 16.245 0 00-5.02-5.65c-2.11-1.47-4.52-2.54-7.23-3.2-2.71-.66-5.54-.99-8.49-.99-2.53 0-5.06.34-7.58 1.03-2.53.68-4.79 1.74-6.79 3.16-2 1.42-3.62 3.2-4.86 5.33s-1.86 4.65-1.86 7.54c0 2.58.49 4.78 1.46 6.6.97 1.82 2.25 3.33 3.83 4.54s3.37 2.2 5.37 2.96c2 .76 4.05 1.41 6.16 1.94 2.05.58 4.08 1.11 6.08 1.58s3.79 1.03 5.37 1.66 2.86 1.42 3.83 2.37 1.46 2.19 1.46 3.71c0 1.42-.37 2.59-1.11 3.52-.74.92-1.66 1.65-2.77 2.17-1.11.53-2.29.88-3.55 1.07-1.26.18-2.45.28-3.55.28-1.63 0-3.21-.2-4.74-.59-1.53-.39-2.86-1-3.99-1.82-1.13-.82-2.04-1.88-2.73-3.2-.54-1.03-.86-2.24-.98-3.63-.06-.67-.62-1.19-1.3-1.19H1.31c-.76 0-1.34.64-1.31 1.39.11 2.89.74 5.43 1.88 7.61 1.32 2.53 3.09 4.61 5.33 6.24s4.82 2.83 7.74 3.59c2.92.76 5.94 1.15 9.04 1.15 3.84 0 7.23-.45 10.15-1.34 2.92-.89 5.37-2.15 7.35-3.75 1.97-1.61 3.46-3.52 4.46-5.73 1-2.21 1.5-4.61 1.5-7.19 0-3.16-.67-5.75-2.01-7.78-1.34-2.03-2.94-3.65-4.78-4.86zm48.58-7.94c-1.11-1.45-2.62-2.58-4.54-3.4-1.92-.82-4.38-1.22-7.39-1.22-2.11 0-4.27.54-6.48 1.62-.27.13-.54.28-.8.43s-3.12 1.97-3.12 1.97a1.15 1.15 0 01-1.77-.97V2.65c0-.72-.59-1.31-1.31-1.31h-8.6c-.72 0-1.31.59-1.31 1.31v53.78c0 .72.59 1.31 1.31 1.31h8.6c.72 0 1.31-.59 1.31-1.31v-20.1c0-4.16.68-7.15 2.05-8.97 1.37-1.82 3.58-2.72 6.64-2.72 2.69 0 4.56.83 5.61 2.49 1.05 1.66 1.58 4.17 1.58 7.54v21.76c0 .72.59 1.31 1.31 1.31h8.6c.72 0 1.31-.59 1.31-1.31V32.62c0-2.53-.22-4.83-.67-6.91-.45-2.08-1.22-3.84-2.33-5.29zm48.82 33.54c-.21-1.68-.32-3.45-.32-5.29V27.42c0-2.47-.55-4.46-1.66-5.96-1.11-1.5-2.53-2.67-4.27-3.52-1.74-.84-3.66-1.41-5.77-1.7-2.11-.29-4.19-.43-6.24-.43-2.27 0-4.52.22-6.75.67-2.24.45-4.25 1.2-6.04 2.25a13.315 13.315 0 00-4.42 4.19c-.93 1.4-1.54 3.08-1.82 5.06-.11.79.51 1.5 1.3 1.5h8.63c.62 0 1.16-.44 1.28-1.05.32-1.67 1.01-2.9 2.06-3.69 1.26-.95 3-1.42 5.21-1.42 1 0 1.94.07 2.8.2.87.13 1.63.39 2.29.79.66.39 1.19.95 1.58 1.66.4.71.59 1.67.59 2.88.05 1.16-.29 2.04-1.03 2.65-.74.61-1.74 1.07-3 1.38-1.26.32-2.71.55-4.34.71-1.63.16-3.29.37-4.98.63-1.69.26-3.36.62-5.02 1.07-1.66.45-3.13 1.12-4.42 2.01-1.29.9-2.34 2.09-3.16 3.59-.82 1.5-1.22 3.41-1.22 5.73 0 2.11.36 3.92 1.07 5.45.71 1.53 1.7 2.79 2.96 3.79s2.74 1.74 4.42 2.21c1.68.47 3.5.71 5.45.71 2.53 0 5-.37 7.43-1.11 2.42-.74 4.53-2.03 6.32-3.87.05.69.14 1.36.28 2.01.07.34.14.67.23 1 .15.56.68.93 1.26.93h8.44c.86 0 1.5-.81 1.27-1.63a13.8 13.8 0 01-.42-2.16zm-11.53-12.01c0 .63-.07 1.47-.2 2.53-.13 1.05-.49 2.09-1.07 3.12-.58 1.03-1.48 1.91-2.69 2.65s-2.92 1.11-5.13 1.11c-.9 0-1.77-.08-2.61-.24-.84-.16-1.58-.43-2.21-.83a4.19 4.19 0 01-1.5-1.62c-.37-.68-.55-1.53-.55-2.53 0-1.05.18-1.92.55-2.61.37-.68.86-1.25 1.46-1.7.6-.45 1.32-.8 2.13-1.07.82-.26 1.65-.47 2.49-.63.9-.16 1.79-.29 2.69-.39.89-.11 1.75-.24 2.57-.4.82-.16 1.58-.36 2.29-.59.87-.29 1.78.36 1.78 1.28v1.92zm57.27-19.51c-1.53-2-3.45-3.61-5.77-4.82-2.32-1.21-5.08-1.82-8.29-1.82-2.53 0-4.85.5-6.95 1.5-.64.31-1.24.69-1.82 1.11l-1.76 1.09c-.77.49-1.77-.07-1.77-.98l-.02-.3c0-.72-.59-1.31-1.31-1.31h-8.04c-.72 0-1.31.59-1.31 1.31v52.52c0 .72.59 1.31 1.31 1.31h8.6c.72 0 1.31-.59 1.31-1.31V56.3c.01-.91 1.1-1.27 1.79-.98l2.38 1.22.05.03c.39.24.77.47 1.19.67 2.13 1.03 4.46 1.54 6.99 1.54 3 0 5.62-.58 7.86-1.74s4.11-2.71 5.61-4.66c1.5-1.95 2.62-4.19 3.36-6.71a27.98 27.98 0 001.11-7.9c0-2.9-.37-5.67-1.11-8.33-.74-2.66-1.87-4.99-3.4-6.99zm-7.19 19.83c-.32 1.58-.86 2.96-1.62 4.15a8.893 8.893 0 01-3 2.88c-1.24.74-2.78 1.11-4.62 1.11s-3.32-.37-4.58-1.11c-1.26-.74-2.28-1.7-3.04-2.88-.76-1.18-1.32-2.57-1.66-4.15-.34-1.58-.51-3.19-.51-4.82s.16-3.32.47-4.9c.32-1.58.85-2.97 1.62-4.19.76-1.21 1.76-2.2 3-2.96 1.24-.76 2.78-1.15 4.62-1.15s3.3.38 4.54 1.15c1.24.76 2.25 1.77 3.04 3 .79 1.24 1.36 2.65 1.7 4.23.34 1.58.51 3.19.51 4.82s-.16 3.24-.47 4.82zm53.05-19.04c-1.66-2.26-3.78-4.07-6.36-5.41-2.58-1.34-5.61-2.01-9.08-2.01-3.11 0-5.94.55-8.49 1.66-2.55 1.11-4.75 2.62-6.6 4.54-1.84 1.92-3.27 4.2-4.27 6.83-1 2.63-1.5 5.48-1.5 8.53s.49 6.06 1.46 8.69 2.36 4.9 4.15 6.79c1.79 1.9 3.98 3.36 6.56 4.38 2.58 1.03 5.48 1.54 8.69 1.54 4.63 0 8.58-1.05 11.85-3.16 2.85-1.84 5.06-4.74 6.62-8.71.34-.86-.3-1.8-1.22-1.8h-7.13c-.49 0-.94.27-1.16.71-.49 1-1.4 1.97-2.73 2.88-1.63 1.13-3.58 1.7-5.85 1.7-3.16 0-5.58-.82-7.27-2.45-1.45-1.4-2.33-3.55-2.65-6.43a1.32 1.32 0 011.31-1.47h26.79c.7 0 1.29-.55 1.31-1.25.07-2.71-.21-5.32-.85-7.83-.74-2.9-1.93-5.48-3.59-7.74zm-8.48 9.72h-15.08c-.84 0-1.46-.77-1.29-1.59.08-.35.17-.72.28-1.1.29-1 .79-1.95 1.5-2.84.71-.89 1.66-1.65 2.84-2.25 1.19-.6 2.67-.91 4.46-.91 2.74 0 4.78.74 6.12 2.21 1.07 1.18 1.88 2.78 2.43 4.83.22.83-.41 1.65-1.27 1.65z" />
            <rect x="241.48" y="45.58" width="12.4" height="12.17" rx="1.31" ry="1.31" />
          </svg>
        </a>
        {/* Live header nav is UNNAMED (fresh live /work/ HTML 2026-12-09:
            a single <nav class="hidden | lg:inline-flex">, zero
            aria-labels on the whole page) — the replica's aria-label="Main"
            exposed a named "Main" navigation landmark live does not have. */}
        <nav className="nav-links">
          {/* R57 J inventory: live nav is ul>li; display:contents on
              both keeps the phase-H flex geometry identical. */}
          <ul className="nav-links-list">
          <li className="nav-li">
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
                badge hangs above / right of the link box. R56 L: the
                offsets are -14/-12.9 (not live's -12/-16) because the
                replica's Services link now sits at live's x722.3 y42
                but is 62.2px wide in Space Grotesk (live 58px) and
                the badge itself is 23.7px wide (live 22.5px) — these
                land the badge at live's exact (773.7, 28) at 1920. */}
            <div
              style={{
                position: "absolute",
                top: -14,
                right: -12.9,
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
                   R56 residual (worker R): the Services trigger sits
                   4.1px left of live's x722.3 (nav font widths), which
                   dragged the panel/thumb to x959.5 vs live x963.6;
                   translate -33.17% (0.58% of 704 = 4.1px) puts the
                   panel back on live's x. paddingTop 34: the nav item bottom is y62 now
                   (80px header, links y42 h20), so 34 lands the panel
                   top at live's y96 and the thumb at y272. */
                left: "66.667%",
                /* R57 H: live outer box y64 h421, static
                   translateY(-16px), pt-8: layout top +18px below
                   the item, paddingTop 32, panel lands y96. */
                top: "calc(100% + 18px)",
                transform: "translateX(-33.17%) translateY(-16px)",
                paddingTop: 32,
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
                        <DropArrow visible={hoveredLink === "services-card"} size={16} />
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
                      <picture>
                        <source srcSet={HR_219_WEBP} sizes="100vw" type="image/webp" />
                      <img
                        src={HR_219}
                        srcSet={HR_219_SRCSET}
                        sizes="100vw"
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
                      </picture>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          </li>
          <li className="nav-li"><a href="/work/">Work</a></li>
          <li className="nav-li">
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
                   R56 residual (worker R): About trigger likewise
                   4.1px left of live, so translate -32.99% keeps the
                   Sketch thumb at live's x1127.7;
                   paddingTop 34 as on Services (panel top y96). */
                left: "66.667%",
                /* R57 H: live outer box y64, static
                   translateY(-16px), pt-8 (see Services panel). */
                top: "calc(100% + 18px)",
                transform: "translateX(-32.99%) translateY(-16px)",
                paddingTop: 32,
              }}
            >
              <div style={panelStyle}>
                <div style={linksColStyle}>
                  {ABOUT_LINKS.map(renderDropLink)}
                </div>
                <div style={cardColStyle}>
                  <a
                    href="#"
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
                        <DropArrow visible={hoveredLink === "about-card"} size={16} />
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
                      <picture>
                        <source srcSet={SKETCH_WEBP} sizes="100vw" type="image/webp" />
                      <img
                        src={SKETCH}
                        srcSet={SKETCH_SRCSET}
                        sizes="100vw"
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
                      </picture>
                      <span
                        style={{
                          position: "absolute",
                          left: 10,
                          bottom: 10,
                          width: 44,
                          height: 44,
                          borderRadius: 999,
                          background: "var(--lime)",
                          color: "#010202",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transform: hoveredLink === "about-card" ? "scale(1.1)" : "scale(1)",
                          transition: "transform 0.3s ease",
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
          </li>
          <li className="nav-li"><a href="/web-design-blog/">Blog</a></li>
          <li className="nav-li"><a href="/contact/">Contact</a></li>
          </ul>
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
            {/* R56 P (responsive): live's burger is an SVG icon in a
                40x48 hit area and swaps to an X while the menu is open
                (measured 375/768); the replica showed a "☰" text glyph
                that never changed. */}
            {mobileOpen ? (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true">
                <path d="M1 1h18M1 7h18M1 13h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {(
        // R57 J inventory: live keeps the mobile menu in the DOM at
        // all times (opacity-0 overlay, focusable while invisible).
        // Replica now always renders it too, but display:none when
        // closed so it stays out of the tab order — visual identical.
        // Live mobile menu is a plain div (js-mobile-menu), NOT a <nav>:
        // live has exactly one <nav> on the page. A second <nav> here
        // exposed a second navigation landmark live does not have.
        // R56 P (responsive): rebuilt to live's measured design
        // (375/768, menu open): "Have a look around..." eyebrow with
        // dot, giant 48px/48 links, lime "13" badge on Services and a
        // lime gooey "Start a project" pill. The old small list +
        // plain-text CTA + "Watch our Showreel" card does not exist in
        // live's mobile menu (that card is desktop-dropdown only), so
        // it is removed. Header open height is 488px at both widths;
        // the geometry lives in .mobile-menu in globals.css.
        <div className="mobile-menu" style={mobileOpen ? undefined : { display: "none" }}>
          <div className="mobile-menu-eyebrow">
            <span className="mobile-menu-dot" aria-hidden="true" />
            <span>Have a look around...</span>
          </div>
          <ul className="mobile-menu-links">
            <li>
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
                  lineHeight: "15px",
                  letterSpacing: "-0.025em",
                }}
              >
                13
              </div>
            </li>
            <li><a href="/work/">Work</a></li>
            <li><a href="/about/">About</a></li>
            <li><a href="/web-design-blog/">Blog</a></li>
            <li><a href="/contact/">Contact</a></li>
          </ul>
          <div className="mobile-menu-cta">
            <GooeyButton href="/project-planner/">Start a project</GooeyButton>
          </div>
        </div>
      )}

      </header>
      </div>
      </div>
      </div>
    </>
  );
}
