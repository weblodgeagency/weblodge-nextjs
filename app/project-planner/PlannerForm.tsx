"use client";

import { useState } from "react";

const STEPS = [
  "Let's start at the very beginning",
  "Budget & timeline",
  "What do you need?",
  "Give us the deets!",
];

const SERVICE_OPTIONS = [
  "Website",
  "Branding",
  "SEO",
  "Shopify",
  "Craft CMS",
  "Illustration",
  "Photography",
  "Videography",
  "Content Writing",
  "Web Hosting",
  "I want it all!",
];

export default function PlannerForm() {
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  const [chosen, setChosen] = useState<string[]>([]);
  const [fileError, setFileError] = useState("");

  const toggle = (s: string) =>
    setChosen((c) => (c.includes(s) ? c.filter((x) => x !== s) : [...c, s]));

  if (sent) {
    return (
      <div className="form-success">
        <h3>Thanks — your project planner is in.</h3>
        <p>
          We&apos;ll review your brief and come back to you with an
          indication of cost and timescale.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="planner-steps" aria-label={`Step ${step + 1} of 4`}>
        {STEPS.map((_, i) => (
          <span key={i} className={`planner-step-dot${i <= step ? " done" : ""}`} />
        ))}
      </div>
      <p style={{ fontSize: 15 }}>
        Step {step + 1} of 4 — {STEPS[step]}
      </p>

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
            <h3 style={{ marginBottom: 16 }}>Let&apos;s start at the very beginning</h3>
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
              <input id="pp-company" name="company" type="text" required placeholder="Company Ltd" />
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h3 style={{ marginBottom: 16 }}>Budget &amp; timeline</h3>
            <div className="form-field">
              <label htmlFor="pp-launch">When do you want to launch?</label>
              <input id="pp-launch" name="launch-date" type="date" />
            </div>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="pp-budget-from">Budget — From</label>
                <div style={{ position: "relative" }}>
                  <input id="pp-budget-from" name="budget-from" type="text" inputMode="decimal" placeholder="From" style={{ width: "100%", paddingRight: 28 }} />
                  <span aria-hidden="true" style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>£</span>
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="pp-budget-to">Budget — To</label>
                <div style={{ position: "relative" }}>
                  <input id="pp-budget-to" name="budget-to" type="text" inputMode="decimal" placeholder="To" style={{ width: "100%", paddingRight: 28 }} />
                  <span aria-hidden="true" style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>£</span>
                </div>
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h3 style={{ marginBottom: 16 }}>What do you need?</h3>
            <div className="form-field">
              <label>Tick all that apply</label>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
                {SERVICE_OPTIONS.map((s) => (
                  <label key={s} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <input
                      type="checkbox"
                      checked={chosen.includes(s)}
                      onChange={() => toggle(s)}
                    />
                    <span>{s}</span>
                  </label>
                ))}
              </div>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h3 style={{ marginBottom: 16 }}>Give us the deets!</h3>
            <div className="form-field">
              <label htmlFor="pp-details">Tell us about your project</label>
              <textarea
                id="pp-details"
                name="details"
                required
                placeholder="What are you building? Who is it for? Any links to your current website or examples you like?"
              />
            </div>
            <div className="form-field">
              <label htmlFor="pp-brief">Upload a brief (PDF or Word doc, max 10 MB)</label>
              <input
                id="pp-brief"
                name="brief"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f && f.size > 10 * 1024 * 1024) {
                    setFileError("That file is over 10 MB — please choose a smaller one.");
                    e.target.value = "";
                  } else {
                    setFileError("");
                  }
                }}
              />
              {fileError && <p style={{ color: "#b91c1c", marginTop: 8 }}>{fileError}</p>}
            </div>
            <div className="form-field">
              <label style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                <input type="checkbox" name="newsletter" style={{ marginTop: 4 }} />
                <span>
                  Sign me up to the MadeByShape newsletter for news, views and
                  digital insights.
                </span>
              </label>
            </div>
          </>
        )}

        <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
          {step > 0 && (
            <button type="button" className="btn btn-dark" onClick={() => setStep(step - 1)}>
              Back
            </button>
          )}
          <button type="submit" className="btn btn-primary">
            {step === 0 ? "Submit" : step < 3 ? "Continue" : "Send Enquiry"}
          </button>
        </div>
      </form>
    </>
  );
}
