"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";

// Fixed header ki height (px) — anchor links (#services, #investors)
// isse header ke neeche land karenge. Apne header ke hisaab se badlo.
const HEADER_OFFSET = 80;

/** Route change par page top se start ho */
function ScrollToTopOnRouteChange() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  return null;
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  // OS mein "reduce motion" on ho to smooth scrolling band
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1, // smoothness (0.05 = zyada smooth, 0.15 = zyada snappy)
        smoothWheel: !reducedMotion,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        syncTouch: false, // mobile par native touch scroll (best feel)
        anchors: { offset: -HEADER_OFFSET }, // <a href="#id"> links smooth scroll
        autoRaf: true,
      }}
    >
      <ScrollToTopOnRouteChange />
      {children}
    </ReactLenis>
  );
}