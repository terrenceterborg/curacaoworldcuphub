/**
 * Central app configuration for MVP. Swap feature flags without touching UI logic.
 */

export const featureFlags = {
  /** Live TV / streaming — disabled until a real provider exists */
  liveTv: false,
} as const;

export const uiConfig = {
  /** Matches CSS --nav-height */
  navHeightPx: 56,
  /** Splash: min visible ms (AppBoot also enforces timing) */
  splashMinMs: 800,
  /** Splash: max before force dismiss (keep ≤ 2000 per product rules) */
  splashMaxMs: 2000,
} as const;

export type FeatureFlags = typeof featureFlags;
