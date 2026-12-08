"use client";

import { useEffect, useState } from "react";
import GooeyButton from "./GooeyButton";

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
            {openMenu === "services" && (
              <div className="nav-dropdown">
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
                </a>
              </div>
            )}
          </div>
          <a href="/work/">Work</a>
          <div
            className="nav-item"
            onMouseEnter={() => setOpenMenu("about")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <a href="/about/">About</a>
            {openMenu === "about" && (
              <div className="nav-dropdown">
                {ABOUT_LINKS.map((s) => (
                  <a key={s.href} href={s.href} className="nav-drop-link">
                    <span className="nav-drop-title">{s.title}</span>
                    <span className="nav-drop-desc">{s.desc}</span>
                  </a>
                ))}
              </div>
            )}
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
    </header>
  );
}
