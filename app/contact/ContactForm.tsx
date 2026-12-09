"use client";

import { useState } from "react";
import { ArrowIcon } from "../components/GooeyButton";

// Live contact form (verified from the fresh live /contact/ HTML
// 2026-12-09, form id form-421077, AND the live stylesheet
// app-1ce29d0770.css): the field texts are NOT labels above the fields —
// they are ABSOLUTE labels sitting INSIDE the inputs (ml-5, top-4,
// pointer-events-none, origin-bottom-left) over a blank placeholder
// (placeholder=" "), which float up and shrink on focus / when filled:
//   input:focus~label, input:not(:placeholder-shown)~label,
//   select:focus~label, select:not([value=""])~label,
//   textarea:focus~label, textarea:not(:placeholder-shown)~label
//   { transform: translateY(-0.875rem) scale(0.65) }
// Round 12's "visible floating labels above the fields" premise was wrong
// (check 12): the live page shows the text inside the input and NO label
// above it. This file now copies the live pattern exactly: label AFTER the
// input in the DOM, input pt-6 pb-2.5 px-5, text-sm, rounded-xl.
// Fields exactly as live: name, emailAddress, telephone,
// howDidYouHearAboutUs (Google, Friend or family, Instagram, Linkedin,
// Word of mouth, Newsletter) and message. NO "First name"/"Last
// name"/"Website" field. Layout as live: row 1 Name + Email, row 2 Phone +
// How did you hear, then message, newsletter checkbox, privacy statement,
// "Send Message" submit.
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  // The live select floats its label via select:not([value=""]) — its
  // Alpine handler writes the chosen text back into the value attribute.
  // React controlled selects don't render a value attribute, so the
  // filled state is tracked here and applied as a class instead.
  const [how, setHow] = useState("");

  if (sent) {
    return (
      <div className="form-success">
        <h3>Thanks — message received.</h3>
        <p>
          We’ll reply within one business day. If it’s urgent, call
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
      {/* Live floating-label rules (scoped here so globals.css is untouched):
          label sits inside the field at rest, floats up + shrinks to 65%
          on focus or when the field has a value. */}
      <style
        dangerouslySetInnerHTML={{
          __html: `.cfield{position:relative;margin-bottom:18px}.cfield input,.cfield select,.cfield textarea{width:100%;font-family:var(--font-sans),Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:14px;line-height:1.4;padding:24px 20px 10px;border:1.5px solid #dcdcdc;border-radius:12px;background:var(--surface);color:var(--text);outline:none;appearance:none;-webkit-appearance:none}.cfield textarea{height:128px;min-height:128px;resize:vertical}.cfield select{cursor:pointer}.cfield select::-ms-expand{display:none}.cfield label{position:absolute;left:20px;top:16px;pointer-events:none;transform-origin:bottom left;transition:transform .3s;font-size:14px;font-weight:400;color:var(--muted);margin:0}.cfield input:focus~label,.cfield input:not(:placeholder-shown)~label,.cfield textarea:focus~label,.cfield textarea:not(:placeholder-shown)~label,.cfield select:focus~label,.cfield.filled select~label{transform:translateY(-14px) scale(.65)}.cfield input:focus,.cfield select:focus,.cfield textarea:focus{border-color:var(--text)}.cfield-chevron{position:absolute;right:20px;top:50%;width:8px;height:8px;border-bottom:2px solid #9a9a9a;border-left:2px solid #9a9a9a;transform:translateY(-70%) rotate(-45deg);pointer-events:none}`,
        }}
      />
      <div className="form-row">
        <div className="cfield">
          <input id="name" name="name" type="text" required placeholder=" " aria-label="Name" />
          <label htmlFor="name">Name</label>
        </div>
        <div className="cfield">
          <input id="email" name="email" type="email" required placeholder=" " aria-label="Email Address" />
          <label htmlFor="email">Email Address</label>
        </div>
      </div>
      <div className="form-row">
        <div className="cfield">
          <input id="phone" name="phone" type="tel" placeholder=" " aria-label="Phone (Optional)" />
          <label htmlFor="phone">
            Phone <span style={{ marginLeft: 4, color: "var(--muted)" }}>(Optional)</span>
          </label>
        </div>
        <div className={`cfield${how ? " filled" : ""}`}>
          <span className="cfield-chevron" aria-hidden="true" />
          <select
            id="how"
            name="how"
            value={how}
            onChange={(e) => setHow(e.target.value)}
            aria-label="How did you hear about Shape?"
          >
            <option value="" disabled hidden />
            <option value="google">Google</option>
            <option value="friendOrFamily">Friend or family</option>
            <option value="instagram">Instagram</option>
            <option value="linkedin">Linkedin</option>
            <option value="wordOfMouth">Word of mouth</option>
            <option value="newsletter">Newsletter</option>
          </select>
          <label htmlFor="how">How did you hear about Shape?</label>
        </div>
      </div>
      <div className="cfield">
        <textarea
          id="message"
          name="message"
          required
          placeholder=" "
          aria-label="Tell us about your project"
        />
        <label htmlFor="message">Tell us about your project</label>
      </div>
      <div className="form-field">
        {/* Live checkbox row: inline-flex items-center, w-4 h-4 checkbox,
            text right next to it (ml-2). The shared .form-field input
            rule would stretch the checkbox to width:100%, so its size is
            pinned inline. */}
        <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input
            type="checkbox"
            name="newsletter"
            style={{ flex: "none", width: 16, height: 16, margin: 0, padding: 0, borderRadius: 4 }}
          />
          <span>
            Subscribe to our newsletter for all the latest Shape goss!
          </span>
        </label>
      </div>
      <p style={{ marginTop: 0, marginBottom: 16, fontSize: 14, color: "var(--muted)" }}>
        By submitting this form I accept the{" "}
        <a href="/privacy-policy/">Privacy Policy</a> of this site.
      </p>
      {/* Round 24 (item 10): live submit is a SMALL DARK pill + arrow
          chip, left-aligned — outer 180x36: pill 148x36 (bg #010202,
          white text, 16px, padding 8px 20px) + 36x36 chip overlapping
          -4px (fresh live /contact/ HTML + live-render measurement
          2026-12-09). The old full-width lime .btn is gone; the
          .gooey-btn dark variant supplies the pill+chip shape, with
          live's exact metrics as inline overrides. NOT .btn, so the
          .contact-form .btn { width: 100% } rule cannot stretch it. */}
      <button type="submit" className="gooey-btn dark">
        <span className="gooey-pill" style={{ fontSize: 16, padding: "8px 20px" }}>
          Send Message
        </span>
        <span className="gooey-chip" style={{ width: 36, height: 36 }}>
          <ArrowIcon />
        </span>
      </button>
    </form>
  );
}
