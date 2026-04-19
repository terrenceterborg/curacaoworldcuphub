"use client";

import { Television } from "@phosphor-icons/react";
import { featureFlags } from "@/lib/data/appConfig";

type Props = { label: string; soonLabel: string };

/**
 * Disabled nav affordance for future live TV. Never navigates; stays a placeholder.
 */
export function LiveTvNavPlaceholder({ label, soonLabel }: Props) {
  if (featureFlags.liveTv) {
    return null;
  }

  return (
    <span
      role="button"
      aria-disabled="true"
      title={`${label} — ${soonLabel}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "6px 14px",
        borderRadius: "100px",
        fontSize: "0.875rem",
        fontWeight: 500,
        color: "var(--text-muted)",
        cursor: "not-allowed",
        opacity: 0.65,
        userSelect: "none",
        whiteSpace: "nowrap",
      }}
    >
      <Television size={18} weight="duotone" aria-hidden />
      <span>{label}</span>
      <span
        style={{
          fontSize: "0.6rem",
          fontWeight: 700,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "var(--text-muted)",
          border: "1px solid rgba(255,255,255,0.12)",
          padding: "2px 6px",
          borderRadius: 6,
        }}
      >
        {soonLabel}
      </span>
    </span>
  );
}
