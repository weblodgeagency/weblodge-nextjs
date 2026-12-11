import type { CSSProperties, ReactNode } from "react";

// Live diagonal arrow (the same path the live site's buttons use in their
// arrow chip), as an SVG — the live buttons carry no "↗" text character.
const ARROW_PATH =
  "M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z";

// Live pagination long arrow (the SVG the live blog pagination's "Next page"
// link uses), viewBox 0 0 448 512.
const LONG_ARROW_PATH =
  "M422.6 278.6l22.7-22.6-22.6-22.6-144-144L256 66.7 210.8 112l22.6 22.6 89.4 89.4H0v64h322.7l-89.4 89.4-22.5 22.6 45.2 45.3 22.6-22.6 144-144z";

/** Diagonal arrow icon, as in the live buttons' arrow chip. */
export function ArrowIcon({ style }: { style?: CSSProperties }) {
  return (
    <svg width="12" height="12" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true" style={style}>
      <path d={ARROW_PATH} />
    </svg>
  );
}

/** Long horizontal arrow icon, as in the live blog pagination's "Next page"
    link. `flip` renders it pointing left (Previous controls). */
export function LongArrowIcon({ flip, style }: { flip?: boolean; style?: CSSProperties }) {
  return (
    <svg
      width="14"
      height="16"
      viewBox="0 0 448 512"
      fill="currentColor"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)", ...style } : style}
    >
      <path d={LONG_ARROW_PATH} />
    </svg>
  );
}

/* Gooey pill button — their exact shape: pill + circular arrow chip merged by the SVG filter.
   The chip ALWAYS renders the live SVG arrow: the live site's link text has
   no arrow character, so no GooeyButton ever renders a "↗" text chip. */
export default function GooeyButton({
  href,
  dark,
  target,
  rel,
  children,
}: {
  href: string;
  dark?: boolean;
  // Round 35: external gooey buttons (e.g. the /about/ "Follow Andy
  // on" LinkedIn button) need target/rel like a plain <a>.
  target?: string;
  rel?: string;
  children: ReactNode;
}) {
  // R56 buttons fix: the .gooey-btn-group wrapper mirrors live's parent
  // `div.relative.group` — hovering any part of the button (pill or
  // arrow zone) drives the chip's liquid slide (globals.css
  // .gooey-btn-group:hover .gooey-chip), same pattern as the footer.
  return (
    <span className="gooey-btn-group">
      <a href={href} target={target} rel={rel} className={`gooey-btn${dark ? " dark" : ""}`}>
        <span className="gooey-pill">{children}</span>
        <span className="gooey-chip">
          <ArrowIcon />
        </span>
      </a>
    </span>
  );
}
