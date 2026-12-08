"use client";

import { useEffect, useState } from "react";
import LottiePlayer from "./LottiePlayer";

const SERVICES = [
  {
    icon: "</>",
    title: "Web App Development",
    desc: "We finish, fix and launch your AI-generated web app — code review, bug fixes, security, and deployment, built with Next.js and Node.js.",
    tags: ["Code review", "Bug fixes", "Deployment"],
  },
  {
    icon: "S",
    title: "SaaS Platforms",
    desc: "We finish and launch your SaaS product — subscription billing, user accounts, and payments, built to charge from day one.",
    tags: ["Subscriptions", "Stripe", "Multi-tenant"],
  },
  {
    icon: "✦",
    title: "AI Integration",
    desc: "Real AI features inside your product — chatbots, smart summaries, and automation powered by Gemini and LLM APIs.",
    tags: ["Gemini AI", "Chatbots", "Automation"],
  },
  {
    icon: "▶",
    title: "In-App Animation",
    desc: "Production-ready Lottie animations for iOS and Android — success screens, onboarding, and playful micro-interactions.",
    tags: ["Lottie JSON", "Markers", "Still frames"],
  },
  {
    icon: "◐",
    title: "UI/UX Design",
    desc: "Clean interfaces in Figma, backed by a design system your developers can actually build from.",
    tags: ["Figma", "Design systems", "Prototypes"],
  },
  {
    icon: "▦",
    title: "Website Fix & Optimisation",
    desc: "We fix, clean up and optimise your AI-generated website — bugs fixed, speed improved, and polished to look professional.",
    tags: ["Bug fixes", "Speed", "Clean-up"],
  },
];

const LOTTIE_EXAMPLES = [
  {
    emoji: "✓",
    file: "/lottie/supplier-paid.json",
    title: "Supplier paid",
    desc: "Success animation for a payments app.",
    url: "https://lottiefiles.com/free-animation/supplier-paid-lottie-json-animation-6ZpJRGzYmz",
    year: "2025",
    client: "LottieFiles",
  },
  {
    emoji: "👆",
    file: "/lottie/buyer-click.json",
    title: "Buyer click",
    desc: "Buyer click micro-interaction.",
    url: "https://lottiefiles.com/free-animation/buyer-click-lottie-json-animation-sy5nK0PeKm",
    year: "2025",
    client: "LottieFiles",
  },
  {
    emoji: "🎓",
    file: "/lottie/captain-english-logo.json",
    title: "Captain English logo",
    desc: "Logo animation — a captain hat and open book that brings a brand to life.",
    url: "https://lottiefiles.com/free-animation/captain-english-logo-lottie-json-animation-F6znnENN4T",
    year: "2025",
    client: "LottieFiles",
  },
];

const PROCESS = [
  {
    num: "01",
    title: "Discovery",
    desc: "We start with your goals, your users, and your scope — then agree on a fixed price before anything is built.",
  },
  {
    num: "02",
    title: "Design",
    desc: "Figma mockups and a design system, so you see exactly what you are getting before a line of code is written.",
  },
  {
    num: "03",
    title: "Build",
    desc: "Next.js and Node.js development with a demo every week, so you always know where the project stands.",
  },
  {
    num: "04",
    title: "Launch",
    desc: "We deploy it live, hand over the source code and docs, and stay on for support after launch.",
  },
];

const TIERS = [
  {
    name: "Starter",
    price: "$800",
    days: "7 days · 1 revision",
    features: [
      "Review your code, fix bugs",
      "Deploy it live",
      "5 pages",
      "Responsive design",
      "Source code included",
    ],
    featured: false,
    cta: "Start with Starter",
  },
  {
    name: "Growth",
    price: "$1,500",
    days: "14 days · 2 revisions",
    features: [
      "Everything in Starter",
      "Payment integration",
      "Subscription plans",
      "8 pages",
      "Design customisation",
      "Content upload",
    ],
    featured: true,
    cta: "Start with Growth",
  },
  {
    name: "Scale",
    price: "$2,500",
    days: "21 days · 3 revisions",
    features: [
      "Everything in Growth",
      "Email sending",
      "PDF export",
      "10 pages",
      "Final polish",
      "Priority support",
    ],
    featured: false,
    cta: "Start with Scale",
  },
];

/* Gooey pill button — their exact shape: pill + circular arrow chip merged by the SVG filter */
function GooeyButton({
  href,
  dark,
  children,
}: {
  href: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a href={href} className={`gooey-btn${dark ? " dark" : ""}`}>
      <span className="gooey-pill">{children}</span>
      <span className="gooey-chip">↗</span>
    </a>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="form-success">
        <h3>Thanks — message received.</h3>
        <p>
          We&apos;ll reply within one business day. If it&apos;s urgent, reach
          us on WhatsApp:{" "}
          <a href="https://wa.me/8801712799493">+880 1712-799493</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" required placeholder="Jane Smith" />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="jane@company.com"
          />
        </div>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="type">Project type</label>
          <select id="type" name="type" required defaultValue="Web App">
            <option>Web App</option>
            <option>SaaS Platform</option>
            <option>AI Integration</option>
            <option>In-App Animation</option>
            <option>UI/UX Design</option>
            <option>Website fix &amp; optimisation</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="budget">Budget</label>
          <select id="budget" name="budget" required defaultValue="$1,500 – $2,500">
            <option>Under $800</option>
            <option>$800 – $1,500</option>
            <option>$1,500 – $2,500</option>
            <option>$2,500+</option>
          </select>
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="message">Tell us about your project</label>
        <textarea
          id="message"
          name="message"
          required
          placeholder="What are you building? Who is it for? When do you need it?"
        />
      </div>
      <button type="submit" className="btn btn-primary">
        Send message
      </button>
    </form>
  );
}

export default function Home() {
  const [theme, setTheme] = useState("light");
  const [openService, setOpenService] = useState<string | null>(null);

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
      {/* Gooey filter (their exact technique: blur + alpha threshold merges pill + chip) */}
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <defs>
          <filter id="gooey-filter" colorInterpolationFilters="sRGB">
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="5"
              result="blur"
            />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
              result="gooey"
            />
            <feComposite in="SourceGraphic" in2="gooey" operator="atop" />
            <feBlend in="SourceGraphic" in2="gooey" />
          </filter>
        </defs>
      </svg>

      {/* ---------- NAV ---------- */}
      <header className="nav">
        <div className="container nav-inner">
          <a href="#" className="wordmark">
            WebLodge.
          </a>
          <nav className="nav-links">
            <a href="#services">
              Services
              <span className="nav-count">6</span>
            </a>
            <a href="#work">Work</a>
            <a href="#process">Process</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="nav-right">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={
                theme === "light" ? "Switch to dark mode" : "Switch to light mode"
              }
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
            <GooeyButton href="#contact">Start a project</GooeyButton>
          </div>
        </div>
      </header>

      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="container">
          <div className="hero-panel-wrap">
            <div className="hero-panel">
              <div className="pill pill-web">
                <span className="dot" /> Web App Development
              </div>
              <div className="pill pill-saas">SaaS Platform</div>

              <div className="dashboard">
                <h3>Dashboard</h3>
                <div className="stat-row">
                  <div className="stat">
                    <div className="stat-label">Revenue</div>
                    <div className="stat-value">$248.3k</div>
                    <div className="stat-delta">+12.4%</div>
                  </div>
                  <div className="stat">
                    <div className="stat-label">Active Users</div>
                    <div className="stat-value">3,142</div>
                    <div className="stat-delta">+8.1%</div>
                  </div>
                  <div className="stat">
                    <div className="stat-label">MRR</div>
                    <div className="stat-value">$32.1k</div>
                    <div className="stat-delta">+5.2%</div>
                  </div>
                </div>
                <div className="chart-wrap">
                  <div className="chart-title">Revenue Trend</div>
                  <svg viewBox="0 0 600 140" preserveAspectRatio="none">
                    <defs>
                      <linearGradient
                        id="chartFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#d0ff71" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#d0ff71" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,110 L50,96 L100,104 L150,78 L200,88 L250,60 L300,72 L350,44 L400,56 L450,34 L500,46 L550,22 L600,30 L600,140 L0,140 Z"
                      fill="url(#chartFill)"
                    />
                    <polyline
                      points="0,110 50,96 100,104 150,78 200,88 250,60 300,72 350,44 400,56 450,34 500,46 550,22 600,30"
                      fill="none"
                      stroke="#d0ff71"
                      strokeWidth="3"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="chart-labels">
                    <span>Jan</span>
                    <span>Mar</span>
                    <span>May</span>
                    <span>Jul</span>
                    <span>Sep</span>
                    <span>Nov</span>
                  </div>
                </div>
              </div>

              <div className="ai-card">
                <div className="ai-card-head">
                  <span>AI Assistant</span>
                  <span>✦</span>
                </div>
                <div className="ai-card-body">
                  <strong>Summary:</strong>
                  <br />
                  Revenue up 12% MoM. Top region: North America.
                  Recommendation: increase email automation for dormant users.
                </div>
              </div>

              <div className="pill pill-ai">AI Integration</div>
            </div>

            <div className="hero-copy">
              <div className="hero-eyebrow">
                <span className="dot" />
                Hiya, we&apos;re WebLodge <span className="wave">👋</span>
              </div>
              <h1>
                <span className="h1-line">We finish, fix &amp; launch</span>
                <span className="h1-line">web apps &amp; SaaS products</span>
                <span className="h1-line">
                  that scale
                </span>
              </h1>
              <p>
                Next.js and Node.js — we take your AI-generated web app or
                SaaS from broken to launched. Built for reliability,
                security, and scale.
              </p>
              <div className="hero-actions">
                <GooeyButton href="#work" dark>
                  See our work
                </GooeyButton>
                <GooeyButton href="#contact">Start a project</GooeyButton>
              </div>
              <svg
                className="notch notch-br"
                viewBox="0 0 40 40"
                aria-hidden="true"
              >
                <path d="M40 0H0V40C22 40 40 22 40 0Z" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- STATEMENT ---------- */}
      <section className="statement">
        <div className="container">
          <div className="statement-grid">
            <div className="statement-label">
              <span className="dot" /> Who are we?
            </div>
            <div>
              <p className="statement-text">
                An independent web app studio that finishes, fixes and
                launches products people love to use — reliable, secure, and
                built to scale.
              </p>
              <div className="statement-actions">
                <GooeyButton href="#services">About WebLodge</GooeyButton>
                <a href="#contact" className="text-link">
                  Meet the team ↗
                </a>
              </div>
            </div>
          </div>
          <div className="trust-row" style={{ marginTop: 64 }}>
            <span>Next.js</span>
            <span className="sep">•</span>
            <span>Node.js</span>
            <span className="sep">•</span>
            <span>MongoDB</span>
            <span className="sep">•</span>
            <span>Gemini AI</span>
            <span className="sep">•</span>
            <span>Lottie</span>
            <span className="sep">•</span>
            <span>Stripe</span>
          </div>
        </div>
      </section>

      {/* ---------- WORK ---------- */}
      <section id="work">
        <div className="container">
          <div className="work-head">
            <span className="section-label">
              <span className="dot" /> Our Work
            </span>
            <h2 className="work-title">Take a look at our projects</h2>
          </div>

          <div className="work-grid">
            <div className="work-col-left">
              <div className="work-card">
                <div className="work-media">
                  <div className="work-mock">
                    <div className="case-mock">
                      <div className="mock-bar">
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="mock-line" style={{ width: "70%" }} />
                      <div className="mock-line short" />
                      <div className="mock-line" style={{ width: "85%" }} />
                      <div className="mock-line short" />
                      <div className="mock-line accent" />
                    </div>
                  </div>
                </div>
                <div className="work-meta">
                  <span>2026</span>
                  <span className="dot" />
                  <span>PromptToInvoice</span>
                </div>
                <h3>AI-powered invoicing SaaS, built and finished for launch</h3>
                <p className="work-desc">
                  An AI invoicing platform built with Next.js 16, Express,
                  MongoDB, and Gemini AI, with JWT auth and subscription
                  tiers. We reviewed the codebase, fixed security and
                  architecture, and prepared it for launch — payments,
                  subscriptions, email and PDF export.
                </p>
                <div className="tags">
                  <span className="tag">Next.js</span>
                  <span className="tag">Express</span>
                  <span className="tag">MongoDB</span>
                  <span className="tag">Gemini AI</span>
                </div>
              </div>

              <a
                href={LOTTIE_EXAMPLES[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="work-card"
              >
                <div className="work-media">
                  <LottiePlayer
                    src={LOTTIE_EXAMPLES[1].file}
                    label={LOTTIE_EXAMPLES[1].title}
                  />
                </div>
                <div className="work-meta">
                  <span>{LOTTIE_EXAMPLES[1].year}</span>
                  <span className="dot" />
                  <span>{LOTTIE_EXAMPLES[1].client}</span>
                </div>
                <h3>{LOTTIE_EXAMPLES[1].title}</h3>
                <p className="work-desc">{LOTTIE_EXAMPLES[1].desc}</p>
              </a>
            </div>

            <div className="work-col-right">
              <a
                href={LOTTIE_EXAMPLES[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="work-card"
              >
                <div className="work-media">
                  <LottiePlayer
                    src={LOTTIE_EXAMPLES[0].file}
                    label={LOTTIE_EXAMPLES[0].title}
                  />
                </div>
                <div className="work-meta">
                  <span>{LOTTIE_EXAMPLES[0].year}</span>
                  <span className="dot" />
                  <span>{LOTTIE_EXAMPLES[0].client}</span>
                </div>
                <h3>{LOTTIE_EXAMPLES[0].title}</h3>
                <p className="work-desc">{LOTTIE_EXAMPLES[0].desc}</p>
              </a>

              <a
                href={LOTTIE_EXAMPLES[2].url}
                target="_blank"
                rel="noopener noreferrer"
                className="work-card"
              >
                <div className="work-media">
                  <LottiePlayer
                    src={LOTTIE_EXAMPLES[2].file}
                    label={LOTTIE_EXAMPLES[2].title}
                  />
                </div>
                <div className="work-meta">
                  <span>{LOTTIE_EXAMPLES[2].year}</span>
                  <span className="dot" />
                  <span>{LOTTIE_EXAMPLES[2].client}</span>
                </div>
                <h3>{LOTTIE_EXAMPLES[2].title}</h3>
                <p className="work-desc">{LOTTIE_EXAMPLES[2].desc}</p>
              </a>
            </div>
          </div>

          <div className="work-links">
            <a
              href="https://lottiefiles.com/weblodge"
              target="_blank"
              rel="noopener noreferrer"
            >
              LottieFiles profile →
            </a>
            <a
              href="https://www.fiverr.com/graphicsgenisys/finish-fix-and-launch-your-ai-generated-web-app-or-saas"
              target="_blank"
              rel="noopener noreferrer"
            >
              Fiverr — finish, fix &amp; launch your AI web app, from $800 →
            </a>
          </div>
        </div>
      </section>

      {/* ---------- LIKE WHAT YOU SEE? ---------- */}
      <section className="like">
        <div className="container">
          <h2>Like what you see?</h2>
          <GooeyButton href="#contact">Contact us</GooeyButton>
        </div>
      </section>

      {/* ---------- BLACK EXPERTISE / SERVICES ---------- */}
      <section id="services" className="expertise">
        <div className="container">
          <div className="expertise-inner">
            <div className="container">
              <div className="expertise-head">
                <div className="expertise-label">
                  <span className="dot" /> Our Expertise
                </div>
                <div className="expertise-intro">
                  <h2>How we take your business to the next level</h2>
                  <div>
                    <p>
                      We are a web app and SaaS studio with deep product
                      expertise, and we&apos;re on a mission to help you take
                      the next step in your business.
                    </p>
                    <GooeyButton href="#services">See all services</GooeyButton>
                  </div>
                </div>
              </div>

              <div className="expertise-list">
                {SERVICES.map((s) => (
                  <div key={s.title}>
                    <button
                      type="button"
                      className="expertise-row"
                      onClick={() =>
                        setOpenService(
                          openService === s.title ? null : s.title
                        )
                      }
                      aria-expanded={openService === s.title}
                    >
                      <span className="expertise-name">{s.title}</span>
                    </button>
                    {openService === s.title && (
                      <div className="expertise-detail">
                        <p>{s.desc}</p>
                        <div className="tags">
                          {s.tags.map((t) => (
                            <span key={t} className="tag">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section id="process" className="process">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Process
          </span>
          <h2 className="section-title">How we work</h2>
          <p className="section-sub">
            A fixed price, a clear plan, and a demo every week — no surprises.
          </p>
          <div className="process-grid">
            {PROCESS.map((s) => (
              <div key={s.num} className="step">
                <div className="step-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PRICING ---------- */}
      <section id="pricing">
        <div className="container center">
          <span className="section-label">
            <span className="dot" /> Pricing
          </span>
          <h2 className="section-title">Simple, fixed pricing</h2>
          <p className="section-sub">
            One price for the whole project. No hourly billing, no hidden
            costs.
          </p>
          <div className="pricing-grid">
            {TIERS.map((t) => (
              <div
                key={t.name}
                className={`price-card${t.featured ? " featured" : ""}`}
                style={{ textAlign: "left" }}
              >
                {t.featured && (
                  <span className="price-badge">Most popular</span>
                )}
                <h3>{t.name}</h3>
                <div className="price">
                  {t.price}
                  <span> / project</span>
                </div>
                <div className="days">{t.days}</div>
                <ul>
                  {t.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`btn ${t.featured ? "btn-primary" : "btn-dark"}`}
                >
                  {t.cta}
                </a>
              </div>
            ))}
          </div>
          <p className="pricing-note">
            <strong>Every project starts with a free review</strong> — no cost
            to look.
          </p>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className="contact">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Contact
          </span>
          <h2 className="section-title">Tell us about your project</h2>
          <div className="contact-wrap">
            <div className="contact-info">
              <p>
                Tell us what you&apos;re building and when you need it. We
                reply to every message within one business day.
              </p>
              <a
                className="contact-line"
                href="mailto:mezbah@weblodge.agency"
              >
                <span>Email</span>
                mezbah@weblodge.agency
              </a>
              <a
                className="contact-line"
                href="https://wa.me/8801712799493"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>WhatsApp</span>
                +880 1712-799493
              </a>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="footer">
        <div className="container">
          <div className="footer-panel">
            <div className="container">
              <div className="footer-wordmark">WebLodge.</div>
              <div className="footer-cols">
                <div>
                  <h4>WebLodge</h4>
                  <p>Web apps &amp; SaaS products that scale.</p>
                </div>
                <div>
                  <h4>Site</h4>
                  <ul>
                    <li>
                      <a href="#services">Services</a>
                    </li>
                    <li>
                      <a href="#work">Work</a>
                    </li>
                    <li>
                      <a href="#process">Process</a>
                    </li>
                    <li>
                      <a href="#pricing">Pricing</a>
                    </li>
                    <li>
                      <a href="#contact">Contact</a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4>Elsewhere</h4>
                  <ul>
                    <li>
                      <a
                        href="https://lottiefiles.com/weblodge"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        LottieFiles
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.fiverr.com/graphicsgenisys/finish-fix-and-launch-your-ai-generated-web-app-or-saas"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Fiverr
                      </a>
                    </li>
                    <li>
                      <a href="mailto:mezbah@weblodge.agency">
                        mezbah@weblodge.agency
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="footer-bottom">
                <span>© 2026 WebLodge. All rights reserved.</span>
                <span>Built with Next.js &amp; Node.js.</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
