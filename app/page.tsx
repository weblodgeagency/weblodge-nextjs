"use client";

import { useState } from "react";

const SERVICES = [
  {
    icon: "</>",
    title: "Web App Development",
    desc: "Custom dashboards and platforms built with Next.js and Node.js — fast, secure, and ready to grow with your users.",
    tags: ["Next.js", "Node.js", "Dashboards"],
  },
  {
    icon: "S",
    title: "SaaS Platforms",
    desc: "Subscription products with billing, user accounts, and multi-tenant architecture — built to charge from day one.",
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
    title: "Website Development",
    desc: "Fast marketing sites that turn visitors into customers — built with the same care as our products.",
    tags: ["Next.js", "SEO", "Performance"],
  },
];

const LOTTIE_EXAMPLES = [
  {
    emoji: "✓",
    title: "Supplier paid",
    desc: "Success screen style — a green checkmark celebration for a completed payment.",
    url: "https://lottiefiles.com/free-animation/supplier-paid-lottie-json-animation-6ZpJRGzYmz",
  },
  {
    emoji: "👆",
    title: "Buyer click",
    desc: "Micro-interaction — a playful click animation for buttons and cards.",
    url: "https://lottiefiles.com/free-animation/buyer-click-lottie-json-animation-sy5nK0PeKm",
  },
  {
    emoji: "🎓",
    title: "Captain English logo",
    desc: "Logo animation — a captain hat and open book that brings a brand to life.",
    url: "https://lottiefiles.com/free-animation/captain-english-logo-lottie-json-animation-F6znnENN4T",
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
            <option>Website</option>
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
  return (
    <>
      {/* ---------- NAV ---------- */}
      <header className="nav">
        <div className="container nav-inner">
          <a href="#" className="wordmark">
            WebLodge.
          </a>
          <nav className="nav-links">
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#process">Process</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </nav>
          <a href="#contact" className="btn btn-primary">
            Start a project ↗
          </a>
        </div>
      </header>

      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="container">
          <div className="hero-eyebrow">• Hiya, we&apos;re WebLodge 👋</div>
          <h1>
            We build web apps &amp; SaaS products that{" "}
            <span className="accent">scale</span>
          </h1>
          <p>
            Next.js and Node.js product development for funded startups and
            enterprises. Built for reliability, security, and scale.
          </p>
          <div className="hero-actions">
            <a href="#work" className="btn btn-dark">
              See our work ↗
            </a>
            <a href="#contact" className="btn btn-primary">
              Start a project ↗
            </a>
          </div>

          <div className="hero-visual">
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
                    <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#c6f135" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#c6f135" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,110 L50,96 L100,104 L150,78 L200,88 L250,60 L300,72 L350,44 L400,56 L450,34 L500,46 L550,22 L600,30 L600,140 L0,140 Z"
                    fill="url(#chartFill)"
                  />
                  <polyline
                    points="0,110 50,96 100,104 150,78 200,88 250,60 300,72 350,44 400,56 450,34 500,46 550,22 600,30"
                    fill="none"
                    stroke="#c6f135"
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
        </div>
      </section>

      {/* ---------- STATEMENT ---------- */}
      <section className="statement">
        <div className="container">
          <div className="statement-grid">
            <div className="statement-label">• Who are we?</div>
            <div>
              <p className="statement-text">
                An independent web app studio that builds products people love
                to use — reliable, secure, and built to scale.
              </p>
              <div className="statement-actions">
                <a href="#services" className="btn btn-primary">
                  About WebLodge ↗
                </a>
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

      {/* ---------- SERVICES ---------- */}
      <section id="services" className="services">
        <div className="container">
          <span className="section-label">• Services</span>
          <h2 className="section-title">What we build</h2>
          <p className="section-sub">
            Product development for teams that need software that works — not
            just a website that looks good.
          </p>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <div key={s.title} className="service-card">
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="tags">
                  {s.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- WORK ---------- */}
      <section id="work">
        <div className="container">
          <span className="section-label">• Our Work</span>
          <h2 className="section-title">Take a look at our projects</h2>
          <p className="section-sub">
            Real products, built for real clients — reviewed, fixed, and
            launched.
          </p>

          <div className="case-study">
            <div>
              <div className="eyebrow">Featured project</div>
              <h3>PromptToInvoice — AI-powered invoicing SaaS</h3>
              <p>
                An AI invoicing platform built with Next.js 16, Express,
                MongoDB, and Gemini AI, with JWT auth and subscription tiers.
                We reviewed the codebase, fixed security and architecture, and
                prepared it for launch — payments, subscriptions, email and
                PDF export.
              </p>
              <div className="case-stats">
                <div className="case-stat">
                  <div className="num">Next.js 16</div>
                  <div className="lbl">App Router frontend</div>
                </div>
                <div className="case-stat">
                  <div className="num">Express + MongoDB</div>
                  <div className="lbl">API &amp; database</div>
                </div>
                <div className="case-stat">
                  <div className="num">Gemini AI</div>
                  <div className="lbl">Invoice generation</div>
                </div>
              </div>
            </div>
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

          <div className="lottie-grid">
            {LOTTIE_EXAMPLES.map((ex) => (
              <a
                key={ex.title}
                href={ex.url}
                target="_blank"
                rel="noopener noreferrer"
                className="lottie-card"
              >
                <div className="lottie-thumb">{ex.emoji}</div>
                <h4>{ex.title}</h4>
                <p>{ex.desc}</p>
                <span className="link">View on LottieFiles →</span>
              </a>
            ))}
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

      {/* ---------- PROCESS ---------- */}
      <section id="process" className="process">
        <div className="container">
          <span className="section-label">• Process</span>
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
          <span className="section-label">• Pricing</span>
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
          <span className="section-label">• Contact</span>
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
          <div className="footer-inner">
            <div>
              <span className="wordmark">WebLodge.</span>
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
      </footer>
    </>
  );
}
