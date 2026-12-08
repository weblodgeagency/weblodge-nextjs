"use client";

import { useEffect, useRef } from "react";
import lottie from "lottie-web";

/* Plays one of WebLodge's own Lottie animations inside a work card.
   The JSON files live in public/lottie/ (downloaded from LottieFiles),
   so the animations play from the site itself — no external fetch. */
export default function LottiePlayer({
  src,
  label,
}: {
  src: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const anim = lottie.loadAnimation({
      container: ref.current,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: src,
    });
    return () => anim.destroy();
  }, [src]);

  return <div ref={ref} className="work-lottie" role="img" aria-label={label} />;
}
