"use client";

import { useState } from "react";

// Form fields exactly as the live contact page: Name, Email Address,
// Phone (Optional), "How did you hear about Shape?" (Google, Friend or
// family, Instagram, Linkedin, Word of mouth, Newsletter), Message,
// newsletter checkbox, and a privacy STATEMENT (not a checkbox).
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
          <input id="name" name="name" type="text" required placeholder="Name" aria-label="Name" />
        </div>
        <div className="form-field">
          <input id="email" name="email" type="email" required placeholder="Email Address" aria-label="Email Address" />
        </div>
      </div>
      <div className="form-field">
        <input id="phone" name="phone" type="tel" placeholder="Phone (Optional)" aria-label="Phone (Optional)" />
      </div>
      <div className="form-field">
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
        <textarea
          id="message"
          name="message"
          required
          placeholder="Tell us about your project"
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
