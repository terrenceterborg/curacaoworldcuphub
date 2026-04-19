"use client";
import { useEffect } from "react";

export function PWARegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .catch(() => console.warn("SW registration failed"));
    }
  }, []);
  return null;
}
