"use client";

import { useEffect, useState } from "react";
import GooeyButton from "./GooeyButton";
import StickyContactButton from "./StickyContactButton";
import VimeoModal from "./VimeoModal";

const SERVICE_LINKS = [
  { href: "/web-design/", title: "Web Design", desc: "Deliver your business to a wider audience" },
  { href: "/craft-cms/", title: "Craft CMS", desc: "The most reliable way to build a website" },
  { href: "/branding/", title: "Branding", desc: "Creating brands you’re proud of" },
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
    border: "1px solid var(--border)",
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

  const renderDropLink = (s: { href: string; title: string; desc: string }) => (
    <a
      key={s.href}
      href={s.href}
      className="nav-drop-link"
      style={{ border: 0, borderRadius: 16, padding: "10px 16px" }}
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
        <span className="nav-drop-title">{s.title}</span>
        <DropArrow visible={hoveredLink === s.href} />
      </span>
      <span className="nav-drop-desc">{s.desc}</span>
    </a>
  );

  return (
    <>
      {/* Live DOM order (verified from ~/workspace/r14/home.html): the
          sticky 👀 contact button first (~2% of the document), then the
          showreel modal (~12%), then the <header> (~13%) — so the modal's
          "Play/Pause video" / "Mute/Unmute video" text sits at the top of
          the page before the header in the browser's text dump, as on live.
          Both are position:fixed, so the order is invisible visually. */}
      <StickyContactButton />
      {/* Showreel modal — the iframe is always in the DOM (as on the live
          site) and only made visible when opened; the modal carries the
          live site's own Play/Pause + Mute links. */}
      <VimeoModal videoId="922839949" title="Watch our Showreel" onClose={() => setShowreelOpen(false)} visible={showreelOpen} />
      <header className="nav">
      <div className="container nav-inner">
        <a href="/" className="wordmark">
          Shape.
        </a>
        <nav className="nav-links" aria-label="Main">
          <div
            className="nav-item"
            onMouseEnter={() => setOpenMenu("services")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <a href="/services/">
              Services
              <span className="nav-count">13</span>
            </a>
            <div
              className={`nav-dropdown${openMenu === "services" ? " open" : ""}`}
              style={{ minWidth: 704, maxWidth: "calc(100vw - 24px)" }}
            >
              <div style={panelStyle}>
                <div style={linksColStyle}>
                  {SERVICE_LINKS.map(renderDropLink)}
                </div>
                <div style={cardColStyle}>
                  <a
                    href="/services/"
                    className="nav-drop-link"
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
              style={{ minWidth: 704, maxWidth: "calc(100vw - 24px)" }}
            >
              <div style={panelStyle}>
                <div style={linksColStyle}>
                  {ABOUT_LINKS.map(renderDropLink)}
                </div>
                <div style={cardColStyle}>
                  <a
                    href="/#showreel"
                    className="nav-drop-link"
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
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            title={theme === "light" ? "Dark mode" : "Light mode"}
          >
            {theme === "light" ? (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            )}
          </button>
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
        <nav className="mobile-menu" aria-label="Mobile">
          <a href="/services/">Services</a>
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
            className="nav-drop-link"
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
        </nav>
      )}

    </header>
    </>
  );
}
