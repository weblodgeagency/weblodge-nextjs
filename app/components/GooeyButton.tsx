import type { ReactNode } from "react";

/* Gooey pill button — their exact shape: pill + circular arrow chip merged by the SVG filter */
export default function GooeyButton({
  href,
  dark,
  children,
}: {
  href: string;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <a href={href} className={`gooey-btn${dark ? " dark" : ""}`}>
      <span className="gooey-pill">{children}</span>
      <span className="gooey-chip">↗</span>
    </a>
  );
}
