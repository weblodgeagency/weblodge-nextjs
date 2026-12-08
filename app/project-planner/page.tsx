"use client";

import { useState } from "react";

const STEPS = [
  "Let's start at the very beginning",
  "What do you need?",
  "Budget & timeline",
  "Tell us more",
];

const SERVICE_OPTIONS = [
  "Web Design",
  "Branding",
  "SEO",
  "Craft CMS",
  "Shopify",
  "eCommerce",
  "Craft Commerce",
];

export default function ProjectPlannerPage() {
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  const [chosen, setChosen] = useState<string[]>([]);

  const toggle = (s: string) =>
    setChosen((c) => (c.includes(s) ? c.filter((x) => x !== s) : [...c, s]));

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">
            <span className="dot" /> Project Planner
          </span>
          <h1>Start your project</h1>
          <p>
            We&apos;re a Creative &amp; Digital Agency who creates bespoke
            solutions for your brand. The more info you can provide, the more
            accurate the quotation will be.
          </p>
          <div className="planner-steps" aria-label={`Step ${step + 1} of 4`}>
            {STEPS.map((_, i) => (
              <span key={i} className={`planner-step-dot${i <= step ? " done" : ""}`} />
            ))}
          </div>
          <p style={{ fontSize: 15 }}>
            Step {step + 1} of 4 — {STEPS[step]}
          </p>
        </div>
      </section>

      <section>
        <div className="container" style={{ paddingBottom: 96, maxWidth: 760 }}>
          {sent ? (
            <div className="form-success">
              <h3>Thanks — your project planner is in.</h3>
              <p>
                We&apos;ll review your brief and come back to you with an
                indication of cost and timescale.
              </p>
            </div>
          ) : (
            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (step < 3) setStep(step + 1);
                else setSent(true);
              }}
            >
              {step === 0 && (
                <>
                  <div className="form-field">
                    <label htmlFor="pp-name">Name</label>
                    <input id="pp-name" name="name" type="text" required placeholder="Jane Smith" />
                  </div>
                  <div className="form-field">
                    <label htmlFor="pp-email">Email</label>
                    <input id="pp-email" name="email" type="email" required placeholder="jane@company.com" />
                  </div>
                  <div className="form-field">
                    <label htmlFor="pp-company">Company</label>
                    <input id="pp-company" name="company" type="text" placeholder="Company Ltd" />
                  </div>
                </>
              )}

              {step === 1 && (
                <div className="form-field">
                  <label>What do you need? (tick all that apply)</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 8 }}>
                    {SERVICE_OPTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => toggle(s)}
                        className={`work-filter${chosen.includes(s) ? " active" : ""}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <>
                  <div className="form-field">
                    <label htmlFor="pp-budget">Budget</label>
                    <select id="pp-budget" name="budget">
                      <option>Under £5,000</option>
                      <option>£5,000 – £10,000</option>
                      <option>£10,000 – £25,000</option>
                      <option>£25,000+</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="pp-timeline">When do you need it?</label>
                    <select id="pp-timeline" name="timeline">
                      <option>ASAP</option>
                      <option>Within 4 weeks</option>
                      <option>Within 3 months</option>
                      <option>No fixed date</option>
                    </select>
                  </div>
                </>
              )}

              {step === 3 && (
                <div className="form-field">
                  <label htmlFor="pp-details">Tell us about your project</label>
                  <textarea
                    id="pp-details"
                    name="details"
                    required
                    placeholder="What are you building? Who is it for? Any links to your current website or examples you like?"
                  />
                </div>
              )}

              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                {step > 0 && (
                  <button type="button" className="btn btn-dark" onClick={() => setStep(step - 1)}>
                    Back
                  </button>
                )}
                <button type="submit" className="btn btn-primary">
                  {step < 3 ? "Continue" : "Send my project planner"}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
