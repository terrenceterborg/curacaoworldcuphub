import type { ReactNode } from "react";

/**
 * Global chrome wrapper: nav + main + foot utilities share one stable column.
 * Keeps layout predictable for chapter-based pages and PWA safe areas later.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return <div className="app-shell">{children}</div>;
}
