"use client";

import { useState, useEffect, useLayoutEffect } from "react";
import { Splash } from "./Splash";

export function AppBoot({ children }: { children: React.ReactNode }) {
  const [splashOn, setSplashOn] = useState(true);
  const [splashFading, setSplashFading] = useState(false);

  /** Skip splash before paint when session already saw it (avoids flash + wrong overlay). */
  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("seenSplash")) {
      setSplashOn(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("seenSplash")) return;

    const appInitPromise = Promise.resolve();

    Promise.all([
      new Promise<void>((res) => setTimeout(res, 800)),
      appInitPromise,
    ]).then(() => {
      // Let React commit the visible tree, then fade overlay so the first real frame is already painted.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setSplashFading(true);
          setTimeout(() => {
            setSplashOn(false);
            sessionStorage.setItem("seenSplash", "true");
          }, 400);
        });
      });
    });
  }, []);

  return (
    <>
      {children}
      {splashOn ? <Splash fadeOut={splashFading} /> : null}
    </>
  );
}
