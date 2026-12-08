import type { ReactNode } from "react";

// Live diagonal arrow (the same path the live site's buttons use in their
// arrow chip), as an SVG — the live buttons carry no "↗" text character.
const ARROW_PATH =
  "M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z";

/* Gooey pill button — their exact shape: pill + circular arrow chip merged by the SVG filter */
export default function GooeyButton({
  href,
  dark,
  arrow,
  children,
}: {
  href: string;
  dark?: boolean;
  // "text" (default): the "↗" text chip. "svg": the live SVG arrow in
  // the chip instead — use it where the live button's text must read
  // without the arrow character (e.g. the header "Start a project").
  arrow?: "text" | "svg";
  children: ReactNode;
}) {
  return (
    <a href={href} className={`gooey-btn${dark ? " dark" : ""}`}>
      <span className="gooey-pill">{children}</span>
      <span className="gooey-chip">
        {arrow === "svg" ? (
          <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
            <path d={ARROW_PATH} />
          </svg>
        ) : (
          "↗"
        )}
      </span>
    </a>
  );
}
