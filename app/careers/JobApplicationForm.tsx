// Job application form for /careers/<slug>/ (R24-C, item 6c): the live
// Freeform fields, in live order, with the live floating-label pattern
// (same .cfield rules as the contact form — label inside the field at
// rest, floating up on focus / when filled). The CV upload has no label
// on live, only the "File size PDF max. 10 MB" note. Presentational
// (no backend on the replica, as on the preview): submit shows the
// thanks state instead of posting.
"use client";

import { useState } from "react";
import type { JobFormField } from "../data/careers-jobs";

const CFIELD_CSS = `.cfield{position:relative;margin-bottom:18px}.cfield input,.cfield select,.cfield textarea{width:100%;font-family:var(--font-sans),Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:14px;line-height:1.4;padding:24px 20px 10px;border:1.5px solid #dcdcdc;border-radius:12px;background:var(--surface);color:var(--text);outline:none;appearance:none;-webkit-appearance:none}.cfield textarea{height:128px;min-height:128px;resize:vertical}.cfield select{cursor:pointer}.cfield select::-ms-expand{display:none}.cfield label{position:absolute;left:20px;top:16px;pointer-events:none;transform-origin:bottom left;transition:transform .3s;font-size:14px;font-weight:400;color:var(--muted);margin:0}.cfield input:focus~label,.cfield input:not(:placeholder-shown)~label,.cfield textarea:focus~label,.cfield textarea:not(:placeholder-shown)~label,.cfield select:focus~label,.cfield.filled select~label{transform:translateY(-14px) scale(.65)}.cfield input:focus,.cfield select:focus,.cfield textarea:focus{border-color:var(--text)}.cfield-chevron{position:absolute;right:20px;top:50%;width:8px;height:8px;border-bottom:2px solid #9a9a9a;border-left:2px solid #9a9a9a;transform:translateY(-70%) rotate(-45deg);pointer-events:none}`;

const DATA_NOTE =
  "Your CV and the personal details contained in it are used solely by MadeByShape to help recruit the right candidate for a specific role. These details will never be shared with any third parties and will be deleted either three months after you apply for a position, or when the role is filled, whichever is sooner. If you’d like us to delete your details before then, please see our privacy policy for information on how to contact us about this.";

// Round 36: live renders "(Optional)" as a separate <span> inside the
// label — e.g. "Portfolio URL <span>(Optional)</span>" (fresh live
// HTML ~/workspace/r35/live-html/job-content-writer.html; the same
// pattern on all 8 job forms that carry the field, and on the
// "Your Phone Number (Optional)" and "How did you hear about this
// role? (Optional)" labels) — so the label's visible/AX text reads
// "Portfolio URL(Optional)", with no space, while the input's
// accessible name stays "Portfolio URL (Optional)" (live: from the
// label's textContent; replica: from aria-label). The visible <label>
// therefore drops the space before "(Optional)"; aria-label keeps
// field.label verbatim. One helper covers every "(Optional)" label
// on all 9 job forms.
function VisibleLabel({ label }: { label: string }) {
  const m = label.match(/^(.*) \(Optional\)$/);
  if (!m) return label;
  return (
    <>
      {m[1]}
      <span>(Optional)</span>
    </>
  );
}

function Field({ field, selectValue, onSelect, jobSlug }: { field: JobFormField; selectValue?: string; onSelect: (name: string, value: string) => void; jobSlug?: string }) {
  const id = `job-${field.name}`;
  if (field.kind === "file") {
    return (
      <div>
        <div
          style={{
            border: "1px dashed #d0d0d0",
            borderRadius: 12,
            padding: 24,
            minHeight: 160,
            display: "flex",
            alignItems: "center",
          }}
        >
          <input id={id} name={field.name} type="file" aria-label="Choose File" style={{ width: "100%" }} />
        </div>
        <div style={{ fontSize: 14, marginTop: 8 }}>File size PDF max. 10 MB</div>
      </div>
    );
  }
  if (field.kind === "select") {
    return (
      <div className={`cfield${selectValue ? " filled" : ""}`}>
        <span className="cfield-chevron" aria-hidden="true" />
        <select
          id={id}
          name={field.name}
          aria-label={field.label ?? field.name}
          value={selectValue ?? ""}
          onChange={(e) => onSelect(field.name, e.target.value)}
        >
          <option value="">{field.label}</option>
          {(field.options ?? []).filter((o) => o).map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {field.label && (
          <label htmlFor={id}>
            <VisibleLabel label={field.label} />
          </label>
        )}
      </div>
    );
  }
  if (field.kind === "textarea") {
    return (
      <div className="cfield">
        <textarea id={id} name={field.name} required placeholder=" " aria-label={field.label ?? field.name} />
        {field.label && (
          <label htmlFor={id}>
            <VisibleLabel label={field.label} />
          </label>
        )}
      </div>
    );
  }
  return (
    <div className="cfield">
      <input
        id={id}
        name={field.name}
        type={field.kind === "email" ? "email" : "text"}
        // R26 item 10d: live requires Salary Expectations on all 9 job
        // forms (and Part-Time, Full-Time or Contract? on the
        // account-manager form); name/email were already required.
        // R27 item 5a: live requires "How did you hear about this role?"
        // ONLY on the content-writer form (text input, required — fresh
        // live HTML 2026-12-09; the other 7 jobs that have the field
        // are not required, and account-manager has no such field at
        // all), so the rule is keyed on the job slug, not the field
        // name — a name-based rule would wrongly require it elsewhere.
        required={field.name === "name" || field.name === "emailAddress" || field.name === "salaryExpectations" || field.name === "parttimefulltimeorcontract" || (jobSlug === "content-writer" && field.name === "howDidYouFindOutAboutThisRole")}
        placeholder=" "
        aria-label={field.label ?? field.name}
      />
      {field.label && (
          <label htmlFor={id}>
            <VisibleLabel label={field.label} />
          </label>
        )}
    </div>
  );
}

export default function JobApplicationForm({ fields, jobSlug }: { fields: JobFormField[]; jobSlug?: string }) {
  const [sent, setSent] = useState(false);
  const [selectValues, setSelectValues] = useState<Record<string, string>>({});

  if (sent) {
    return (
      <div className="form-success">
        <h3>Thanks — application received.</h3>
        <p>We&rsquo;ll be in touch soon about your application.</p>
      </div>
    );
  }

  // Live pairs consecutive fields two per row (flex row, flex-1 cells).
  const rows: JobFormField[][] = [];
  for (let i = 0; i < fields.length; i += 2) rows.push(fields.slice(i, i + 2));

  return (
    <form
      className="contact-form"
      method="post"
      encType="multipart/form-data"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: CFIELD_CSS }} />
      {rows.map((row, i) => (
        <div key={i} className="form-row">
          {row.map((f) => (
            <div key={f.name} style={{ flex: 1, minWidth: 0 }}>
              <Field
                field={f}
                jobSlug={jobSlug}
                selectValue={selectValues[f.name]}
                onSelect={(name, value) => setSelectValues((s) => ({ ...s, [name]: value }))}
              />
            </div>
          ))}
        </div>
      ))}
      {/* R26 item 10d: live order is Privacy text, then the CV-use note,
          then Submit — the replica had Submit first. */}
      <div style={{ fontSize: 14, marginTop: 24 }}>
        By submitting this form I accept the <a href="/privacy-policy" className="underline">Privacy Policy</a> of this site.
      </div>
      <div style={{ fontSize: 12, marginTop: 40 }}>{DATA_NOTE}</div>
      <div style={{ marginTop: 8 }}>
        <button type="submit" className="btn btn-dark">
          Submit your application
        </button>
      </div>
    </form>
  );
}
