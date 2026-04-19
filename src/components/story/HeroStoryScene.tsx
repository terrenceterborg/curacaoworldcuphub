"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useLayoutEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fn = () => setReduced(mq.matches);
    fn();
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);
  return reduced;
}

/**
 * Homepage hero “scene”: layered art + scroll parallax (transform only) + CSS
 * micro-motion scoped via `#chapter-intro .hero-story-scene` in globals.css.
 */
export function HeroStoryScene({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0.5);
  const reduced = usePrefersReducedMotion();

  const update = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const denom = vh + rect.height;
    const raw = (vh - rect.top) / denom;
    setShift(Math.max(0, Math.min(1, raw)));
  }, []);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced, update]);

  const t = reduced ? 0 : shift - 0.5;
  const yMark = reduced ? 0 : t * 36 * 0.14;

  return (
    <div
      ref={rootRef}
      className="hero-story-scene"
      style={{
        position: "relative",
        width: "100%",
        flex: 1,
        alignSelf: "stretch",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        isolation: "isolate",
        minWidth: 0,
      }}
    >
      <div
        aria-hidden
        className="hero-story-scene__layers"
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <div
          className="hero-story-scene__year-stack"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "38%",
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              transform: `translateY(${yMark}px)`,
              willChange: reduced ? undefined : "transform",
            }}
          >
            <div
              className="hero-story-scene__year-mark"
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(5rem, 20vw, 13rem)",
                lineHeight: 0.85,
                letterSpacing: "-0.07em",
                color: "rgba(238,242,255,0.035)",
                WebkitTextStroke: "1px rgba(255,255,255,0.055)",
                textShadow: "0 0 100px rgba(0,61,165,0.2)",
                userSelect: "none",
                whiteSpace: "nowrap",
                textAlign: "center",
              }}
            >
              2026
            </div>
          </div>
        </div>

      </div>

      <div className="hero-story-scene__content">
        {children}
      </div>
    </div>
  );
}
