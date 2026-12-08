"use client";

import { useState } from "react";
import WorkCard from "../components/WorkCard";
import { WORK_PROJECTS, WORK_FILTERS, ARCHIVE_IMAGES } from "../data/site";
import type { WorkProject } from "../data/site";

// Sector membership is derived from each project's verified industry /
// tagline / services (live /work/ and case-study pages). The live /work/
// page does not expose per-project sector tags in text, so membership for
// a few sectors is best-effort; the counts shown are the real site's own.
const CATEGORY_MATCH: Record<string, (p: WorkProject) => boolean> = {
  "Fashion": (p) =>
    ["releve-clothing", "odolls-collection", "missie-swimwear", "boys-by-girls", "njorun-active", "mysa-skincare", "pale-fox"].includes(p.slug),
  "Fitness & Sport": (p) =>
    ["a-game", "time", "njorun-active"].includes(p.slug),
  "Education": (p) =>
    ["michild", "studio-25", "inside-out-contracts", "iet"].includes(p.slug),
  "Health": (p) =>
    ["millennium-care", "ssp-health", "sferacare", "the-invisible-orthodontist", "mysa-skincare"].includes(p.slug),
  "Property": (p) =>
    ["enabl", "found", "area", "loop-interiors", "sketch-studios", "inside-out-contracts", "hartington-hills", "genesis-creative", "natterjack", "stoneletters"].includes(p.slug),
  "Corporate": (p) =>
    ["gary-neville", "ymu", "sketch-studios", "sacha-lord", "kent", "go2"].includes(p.slug),
  "Food & Drink": (p) =>
    ["three-little-words", "prestige-drinks", "pale-fox", "rosebud-preserves", "sacha-lord", "the-national-wedding-show"].includes(p.slug),
  "Agency": (p) =>
    ["rise-at-seven", "natterjack", "this-is-digital", "genesis-creative", "ymu", "sacha-lord"].includes(p.slug),
  "eCommerce": (p) =>
    p.services.includes("eCommerce") || p.services.includes("Shopify"),
  "B2B": (p) =>
    ["sketch-studios", "enabl", "found", "area", "loop-interiors", "inside-out-contracts", "kent", "go2", "iet", "ymu", "gary-neville", "natterjack", "this-is-digital", "genesis-creative", "millennium-care", "ssp-health", "sferacare", "hartington-hills", "stoneletters", "forma", "flashmasters", "charlie-horner", "rosebud-preserves", "nufox"].includes(p.slug),
  "B2C": (p) =>
    ["gary-neville", "rise-at-seven", "a-game", "releve-clothing", "nth-degree", "mysa-skincare", "sacha-lord", "three-little-words", "prestige-drinks", "pale-fox", "missie-swimwear", "odolls-collection", "idyll-home", "boys-by-girls"].includes(p.slug),
  "Shopify": (p) => p.services.includes("Shopify"),
};

export default function WorkGrid() {
  const [active, setActive] = useState("Explore all");

  const filtered =
    active === "Explore all"
      ? WORK_PROJECTS
      : active === "Archive"
        ? []
        : WORK_PROJECTS.filter((p) => CATEGORY_MATCH[active]?.(p) ?? false);

  // Grid items in real order, with the "You're still here?!" tile after YMU.
  type Item = { kind: "project"; project: WorkProject } | { kind: "tile" };
  const items: Item[] =
    active === "Explore all"
      ? [
          ...WORK_PROJECTS.slice(0, 9).map((project): Item => ({ kind: "project", project })),
          { kind: "tile" },
          ...WORK_PROJECTS.slice(9).map((project): Item => ({ kind: "project", project })),
        ]
      : filtered.map((project): Item => ({ kind: "project", project }));

  const left = items.filter((_, i) => i % 2 === 0);
  const right = items.filter((_, i) => i % 2 === 1);

  const renderItem = (item: Item, key: string) =>
    item.kind === "tile" ? (
      <a key={key} href="/contact/" className="work-card like-tile">
        <div className="work-media" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 320, background: "var(--lime)", borderRadius: 24, padding: 32, textAlign: "center" }}>
          <h3 style={{ fontSize: 32 }}>You&apos;re still here?!</h3>
          <p style={{ marginTop: 8 }}>You must really like us...</p>
          <span className="btn btn-dark" style={{ marginTop: 16 }}>Contact us</span>
        </div>
      </a>
    ) : (
      <WorkCard key={key} project={item.project} />
    );

  return (
    <>
      <section>
        <div className="container">
          <div className="work-filters">
            {WORK_FILTERS.map((f) => (
              <button
                key={f.label}
                type="button"
                className={`work-filter${f.label === active ? " active" : ""}`}
                onClick={() => setActive(f.label)}
                aria-pressed={f.label === active}
              >
                {f.label} {f.count}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          {active === "Archive" ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                gap: 16,
                paddingBottom: 96,
              }}
            >
              {Array.from({ length: 19 }).map((_, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={ARCHIVE_IMAGES[i % ARCHIVE_IMAGES.length]}
                  alt="Sneak preview of work in progress"
                  loading="lazy"
                  style={{ width: "100%", borderRadius: 12 }}
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <p style={{ paddingBottom: 96 }}>No projects in this sector yet.</p>
          ) : (
            <div className="work-grid">
              <div className="work-col-left">
                {left.map((item, i) => renderItem(item, `l-${i}`))}
              </div>
              <div className="work-col-right">
                {right.map((item, i) => renderItem(item, `r-${i}`))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
