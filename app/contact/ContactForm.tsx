"use client";

import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="form-success">
        <h3>Thanks — message received.</h3>
        <p>
          We&apos;ll reply within one business day. If it&apos;s urgent, call
          us on <a href="tel:01942894596">01942 894 596</a>.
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
          <input id="email" name="email" type="email" required placeholder="jane@company.com" />
        </div>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" placeholder="01942 000 000" />
        </div>
        <div className="form-field">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" type="text" placeholder="Company Ltd" />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="how">How did you hear about us?</label>
        <select id="how" name="how" required defaultValue="">
          <option value="" disabled>
            Please select
          </option>
          <option value="google">Google search</option>
          <option value="social">Social media</option>
          <option value="recommendation">Recommendation / word of mouth</option>
          <option value="work">Seen our work</option>
          <option value="other">Other</option>
        </select>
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
      <div className="form-field">
        <label style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
          <input type="checkbox" name="newsletter" style={{ marginTop: 4 }} />
          <span>
            Sign me up to the MadeByShape newsletter for news, views and
            digital insights.
          </span>
        </label>
      </div>
      <div className="form-field">
        <label style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
          <input type="checkbox" name="privacy" required style={{ marginTop: 4 }} />
          <span>
            I accept the{" "}
            <a href="/privacy-policy/">privacy policy</a>.
          </span>
        </label>
      </div>
      <button type="submit" className="btn btn-primary">
        Send message
      </button>
      <p style={{ marginTop: 16 }}>
        Got a bigger brief?{" "}
        <a href="/project-planner/">Go to Project Planner →</a>
      </p>
    </form>
  );
}
