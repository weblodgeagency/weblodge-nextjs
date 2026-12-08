"use client";

import { useState } from "react";

// Form fields exactly as the live contact page (verified from the fresh
// live /contact/ HTML 2026-12-09, form id form-421077): visible floating
// labels — "Name", "Email Address", "Phone (Optional)", "How did you hear
// about Shape?", "Tell us about your project" — with blank placeholders
// (placeholder=" "), a newsletter checkbox, and a privacy STATEMENT (not
// a checkbox). There is NO "First name"/"Last name"/"Website" field on
// the live page: the live fields are name, emailAddress, telephone,
// howDidYouHearAboutUs (Google, Friend or family, Instagram, Linkedin,
// Word of mouth, Newsletter) and message. The replica keeps its field
// names/ids and adds the live labels above each field (the existing
// .form-field label styles render them visibly).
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
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" required placeholder=" " aria-label="Name" />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email Address</label>
          <input id="email" name="email" type="email" required placeholder=" " aria-label="Email Address" />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="phone">
          Phone <span style={{ fontWeight: 400, color: "var(--muted)" }}>(Optional)</span>
        </label>
        <input id="phone" name="phone" type="tel" placeholder=" " aria-label="Phone (Optional)" />
      </div>
      <div className="form-field">
        <label htmlFor="how">How did you hear about Shape?</label>
        <select id="how" name="how" required defaultValue="" aria-label="How did you hear about Shape?">
          <option value="" disabled>
            How did you hear about Shape?
          </option>
          <option value="google">Google</option>
          <option value="friend-or-family">Friend or family</option>
          <option value="instagram">Instagram</option>
          <option value="linkedin">Linkedin</option>
          <option value="word-of-mouth">Word of mouth</option>
          <option value="newsletter">Newsletter</option>
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="message">Tell us about your project</label>
        <textarea
          id="message"
          name="message"
          required
          placeholder=" "
          aria-label="Tell us about your project"
        />
      </div>
      <div className="form-field">
        <label style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
          <input type="checkbox" name="newsletter" style={{ marginTop: 4 }} />
          <span>
            Subscribe to our newsletter for all the latest Shape goss!
          </span>
        </label>
      </div>
      <button type="submit" className="btn btn-primary">
        Send Message
      </button>
      <p style={{ marginTop: 16 }}>
        By submitting this form I accept the{" "}
        <a href="/privacy-policy/">Privacy Policy</a> of this site.
      </p>
    </form>
  );
}
