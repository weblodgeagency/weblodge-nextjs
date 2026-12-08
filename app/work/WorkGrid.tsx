"use client";

import { useState } from "react";
import WorkCard from "../components/WorkCard";
import {
  WORK_PROJECTS,
  ARCHIVE_PROJECTS,
  WORK_FILTERS,
  CATEGORY_MEMBERSHIP,
} from "../data/site";
import type { WorkProject } from "../data/site";

const SOPHIE_PHOTO =
  "https://made-byshape.transforms.svdcdn.com/production/uploads/images/sophie-whittam-profile-image.jpeg?w=200&h=200&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1709291350&s=3bd94afbab68da2a31dcc2aee37269e6";

const ALL_PROJECTS = [...WORK_PROJECTS, ...ARCHIVE_PROJECTS];

function bySlug(slug: string): WorkProject | undefined {
  return ALL_PROJECTS.find((p) => p.slug === slug);
}

function TwoCol({ items }: { items: WorkProject[] }) {
  const left = items.filter((_, i) => i % 2 === 0);
  const right = items.filter((_, i) => i % 2 === 1);
  return (
    <div className="work-grid">
      <div className="work-col-left">
        {left.map((p) => (
          <WorkCard key={p.slug} project={p} />
        ))}
      </div>
      <div className="work-col-right">
        {right.map((p) => (
          <WorkCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}

function FightLabel() {
  return (
    <div className="fight-label" style={{ marginBottom: 64 }}>
      <svg
        width="24"
        height="24"
        viewBox="0 0 17 11"
        fill="currentColor"
        aria-hidden="true"
        style={{ color: "var(--muted)", marginBottom: 12 }}
      >
        <path d="M0 6.646C0 3.107 2.531 1.002 4.11.032c.2-.123.416.133.262.312A8.202 8.202 0 002.92 2.777 4.023 4.023 0 110 6.647zm8.955 0c0-3.539 2.531-5.644 4.11-6.613.2-.123.416.132.263.31a8.202 8.202 0 00-1.454 2.434 4.023 4.023 0 11-2.92 3.87z" />
      </svg>
      <h2 style={{ fontSize: 28, lineHeight: 1.2, fontWeight: 700, marginBottom: 20, maxWidth: 480 }}>
        Super creative, forward thinking and can totally transform your business
      </h2>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SOPHIE_PHOTO}
          alt="Sophie Whittam profile image"
          loading="lazy"
          width={48}
          height={48}
          style={{ borderRadius: 8, objectFit: "cover" }}
        />
        <div style={{ lineHeight: 1.3 }}>
          <div style={{ fontWeight: 600 }}>Sophie Whittam</div>
          <div style={{ fontSize: 14, color: "var(--muted)" }}>Fight Label</div>
        </div>
      </div>
    </div>
  );
}

export default function WorkGrid() {
  const [active, setActive] = useState("Explore all");

  const filtered: WorkProject[] =
    active === "Explore all"
      ? WORK_PROJECTS
      : active === "Archive"
        ? ARCHIVE_PROJECTS
        : (CATEGORY_MEMBERSHIP[active] ?? [])
            .map(bySlug)
            .filter((p): p is WorkProject => Boolean(p));

  // First nine projects in live order: Gary … YMU.
  const firstNine = WORK_PROJECTS.slice(0, 9);
  const rest = WORK_PROJECTS.slice(9);

  return (
    <>
      <section>
        <div className="container">
          <div className="work-filters" role="list">
            {WORK_FILTERS.map((f) => (
              <button
                key={f.label}
                type="button"
                className={`work-filter${f.label === active ? " active" : ""}`}
                onClick={() => setActive(f.label)}
                aria-pressed={f.label === active}
              >
                <span>{f.label}</span>
                <span className="work-filter-count">{f.count}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          {active === "Explore all" ? (
            <>
              <div className="work-grid">
                <div className="work-col-left">
                  {/* DOM order: Gary, Fight, Rise, Enabl, Found, A-Game,
                      Forma, Relevé, Flashmasters, YMU — left column takes
                      the even positions. */}
                  {[firstNine[0], firstNine[2], firstNine[4], firstNine[6], firstNine[8]].map(
                    (p) => (
                      <WorkCard key={p.slug} project={p} />
                    )
                  )}
                </div>
                <div className="work-col-right">
                  <FightLabel />
                  {[firstNine[1], firstNine[3], firstNine[5], firstNine[7]].map((p) => (
                    <WorkCard key={p.slug} project={p} />
                  ))}
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  marginBottom: 64,
                }}
              >
                <h2 style={{ fontSize: 40, lineHeight: 1.05, fontWeight: 700 }}>
                  You&apos;re still here?!
                </h2>
                <p style={{ marginTop: 12, color: "var(--muted)" }}>
                  You must really like us...
                </p>
                <a href="/contact/" className="btn btn-primary" style={{ marginTop: 20 }}>
                  Contact us
                </a>
              </div>

              <TwoCol items={rest} />
            </>
          ) : filtered.length === 0 ? (
            <p style={{ paddingBottom: 96 }}>No projects in this sector yet.</p>
          ) : (
            <div style={{ paddingBottom: 96 }}>
              <TwoCol items={filtered} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
