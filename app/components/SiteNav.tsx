"use client";

import { useEffect, useState } from "react";
import GooeyButton from "./GooeyButton";
import StickyContactButton from "./StickyContactButton";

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
  { href: "/#showreel", title: "Watch our Showreel", desc: "Want a snippet of our work in under a minute? We've got just the thing for ya..." },
];

export default function SiteNav() {
  const [theme, setTheme] = useState("light");
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);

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

  return (
    <>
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
            <div className={`nav-dropdown${openMenu === "services" ? " open" : ""}`}>
              {SERVICE_LINKS.map((s) => (
                <a key={s.href} href={s.href} className="nav-drop-link">
                  <span className="nav-drop-title">{s.title}</span>
                  <span className="nav-drop-desc">{s.desc}</span>
                </a>
              ))}
              <a href="/services/" className="nav-drop-link nav-drop-all">
                <span className="nav-drop-title">View all Services</span>
                <span className="nav-drop-desc">
                  We don&apos;t stop there, check out all the services we offer here at Shape
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://made-byshape.transforms.svdcdn.com/production/uploads/images/India-2022/People-in-Studio/Shape-April-2022-HR-219.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1651143506&s=94bdc666dd26f4e52f73acab1f096c71"
                  alt=""
                  loading="lazy"
                  style={{ width: "100%", borderRadius: 12, marginTop: 8 }}
                />
              </a>
            </div>
          </div>
          <a href="/work/">Work</a>
          <div
            className="nav-item"
            onMouseEnter={() => setOpenMenu("about")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <a href="/about/">About</a>
            <div className={`nav-dropdown${openMenu === "about" ? " open" : ""}`}>
              {ABOUT_LINKS.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  className="nav-drop-link"
                  onClick={
                    s.href === "/#showreel"
                      ? (e) => {
                          e.preventDefault();
                          setShowreelOpen(true);
                        }
                      : undefined
                  }
                >
                  <span className="nav-drop-title">{s.title}</span>
                  <span className="nav-drop-desc">{s.desc}</span>
                  {s.href === "/#showreel" && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src="https://made-byshape.transforms.svdcdn.com/production/uploads/images/sketch-website.jpg?w=800&h=600&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1707141871&s=8aada66e324d89bda82f3f617af21d0e"
                      alt=""
                      loading="lazy"
                      style={{ width: "100%", borderRadius: 12, marginTop: 8 }}
                    />
                  )}
                </a>
              ))}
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
        </nav>
      )}

      {/* Showreel modal — the iframe is always in the DOM (as on the live
          site) and only made visible when opened. */}
      <div
        className="showreel-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Watch our Showreel"
        style={{
          display: showreelOpen ? "flex" : "none",
        }}
        onClick={() => setShowreelOpen(false)}
      >
        <button
          type="button"
          className="showreel-modal-close"
          style={{ position: "fixed", top: 16, right: 16, zIndex: 1002, background: "rgba(0,0,0,0.6)", borderRadius: 999, padding: "10px 18px", cursor: "pointer" }}
          onClick={(e) => {
            e.stopPropagation();
            setShowreelOpen(false);
          }}
        >
          Close ✕
        </button>
        <div className="showreel-modal-inner" onClick={(e) => e.stopPropagation()}>
          <iframe
            src="https://player.vimeo.com/video/922839949?autoplay=0&loop=1&autopause=0&mute=1&controls=0"
            style={{ width: "100%", height: "100%", border: 0 }}
            allow="autoplay; fullscreen"
            title="Watch our Showreel"
          />
        </div>
      </div>
    </header>
    <StickyContactButton />
    </>
  );
}
