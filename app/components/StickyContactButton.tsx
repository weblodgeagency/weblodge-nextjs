// The sticky "👀" contact button from the live site: fixed bottom-right,
// a spinning circular text ring around the eyes emoji, linking to /contact/.
// It appears after scrolling past a third of the viewport and hides near the
// footer. (It is NOT a showreel trigger — the showreel opens from the nav
// "Watch our Showreel" / "Hear from Andy" buttons.)
"use client";

import { useEffect, useState } from "react";

export default function StickyContactButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const doc = document.documentElement;
      const nearFooter =
        y + window.innerHeight > doc.scrollHeight - window.innerHeight * 0.9;
      setVisible(y > window.innerHeight / 3 && !nearFooter);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Always rendered in the DOM (like the live button), shown only after
  // scrolling past a third of the viewport and hidden near the footer.
  return (
    <a
      href="/contact/"
      className="sticky-contact-btn"
      aria-label="Contact MadeByShape"
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transition: "opacity 0.3s ease",
      }}
    >
      <svg
        className="sticky-contact-ring"
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        <defs>
          <path
            id="sticky-contact-circle"
            d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>
        <text>
          <textPath href="#sticky-contact-circle">
            LET&apos;S TALK • GET IN TOUCH •
          </textPath>
        </text>
      </svg>
      <span className="sticky-contact-eyes" aria-hidden="true">
        👀
      </span>
    </a>
  );
}
