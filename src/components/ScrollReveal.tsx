"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useLayoutEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

export interface ScrollRevealProps {
  children: ReactNode;
  /** No entrance motion (e.g. above-fold hero — avoids first-paint fade). */
  instant?: boolean;
  className?: string;
}

/**
 * Subtle section entrance: opacity + translateY only. Transform does not affect layout size.
 * One-shot reveal via IntersectionObserver; respects prefers-reduced-motion.
 */
export function ScrollReveal({ children, instant = false, className }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [revealed, setRevealed] = useState(!!instant);

  useEffect(() => {
    if (instant || reduced) return;

    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setRevealed(true);
        io.disconnect();
      },
      { root: null, rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [instant, reduced]);

  const show = instant || revealed || reduced;

  const style: CSSProperties = {
    width: "100%",
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(12px)",
    transition:
      reduced || instant ? "none" : "opacity 0.45s ease-out, transform 0.45s ease-out",
    willChange: show ? "auto" : ("opacity, transform" as const),
  };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
