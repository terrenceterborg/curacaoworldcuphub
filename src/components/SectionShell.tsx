import type { CSSProperties, ReactNode } from "react";

export type SectionShellMaxWidth = 1200 | 1000 | 900 | 800;

export interface SectionShellProps {
  id?: string;
  /** Small editorial label (e.g. chapter kicker) */
  eyebrow?: ReactNode;
  title?: ReactNode;
  subtitle?: ReactNode;
  headerAlign?: "left" | "center";
  /** Contained = max-width column; full = edge-to-edge children (e.g. hero art) */
  layout?: "contained" | "full";
  maxWidth?: SectionShellMaxWidth;
  /** Surface treatment */
  tone?: "default" | "muted";
  spacing?: "xl" | "lg" | "md" | "sm" | "none" | "hero";
  className?: string;
  sectionStyle?: CSSProperties;
  children: ReactNode;
}

const spacingPresets: Record<NonNullable<SectionShellProps["spacing"]>, CSSProperties> = {
  xl: {
    paddingTop: "calc(var(--section-pad-y) + 1.25rem)",
    paddingBottom: "calc(var(--section-pad-y) + 1.25rem)",
    paddingLeft: "var(--section-pad-x)",
    paddingRight: "var(--section-pad-x)",
  },
  lg: {
    paddingTop: "var(--section-pad-y)",
    paddingBottom: "var(--section-pad-y)",
    paddingLeft: "var(--section-pad-x)",
    paddingRight: "var(--section-pad-x)",
  },
  md: {
    paddingTop: 56,
    paddingBottom: 56,
    paddingLeft: "var(--section-pad-x)",
    paddingRight: "var(--section-pad-x)",
  },
  sm: {
    paddingTop: 40,
    paddingBottom: 40,
    paddingLeft: "var(--section-pad-x)",
    paddingRight: "var(--section-pad-x)",
  },
  none: { padding: 0 },
  hero: {
    paddingTop: "clamp(104px, 14vh, 168px)",
    paddingBottom: "clamp(48px, 7vh, 80px)",
    paddingLeft: "var(--section-pad-x)",
    paddingRight: "var(--section-pad-x)",
  },
};

const tonePresets: Record<NonNullable<SectionShellProps["tone"]>, CSSProperties> = {
  default: {},
  muted: {
    background: "var(--dark-700)",
    borderTop: "1px solid var(--border)",
  },
};

/**
 * Consistent chapter spacing, width, and headings for editorial homepage sections.
 */
export function SectionShell({
  id,
  eyebrow,
  title,
  subtitle,
  headerAlign = "left",
  layout = "contained",
  maxWidth = 1200,
  tone = "default",
  spacing = "md",
  className = "",
  sectionStyle,
  children,
}: SectionShellProps) {
  const hasHeader = eyebrow != null || title != null || subtitle != null;
  const isCentered = headerAlign === "center";

  const sectionStyles: CSSProperties = {
    position: "relative",
    width: "100%",
    ...spacingPresets[spacing],
    ...tonePresets[tone],
    ...sectionStyle,
  };

  const headerBlock = hasHeader ? (
    <header
      style={{
        marginBottom: isCentered ? 44 : 52,
        textAlign: isCentered ? "center" : "left",
        maxWidth: isCentered ? 720 : undefined,
        marginLeft: isCentered ? "auto" : undefined,
        marginRight: isCentered ? "auto" : undefined,
      }}
    >
      {eyebrow != null && (
        <div style={{ marginBottom: title != null ? 14 : 0 }}>{eyebrow}</div>
      )}
      {title != null && <div style={{ marginBottom: subtitle != null ? 10 : 0 }}>{title}</div>}
      {subtitle != null && (
        <p className="section-subtitle" style={{ marginBottom: 0 }}>
          {subtitle}
        </p>
      )}
    </header>
  ) : null;

  if (layout === "full") {
    return (
      <section id={id} className={className} style={sectionStyles}>
        {headerBlock}
        {children}
      </section>
    );
  }

  return (
    <section id={id} className={className} style={sectionStyles}>
      <div style={{ maxWidth, margin: "0 auto", width: "100%" }}>
        {headerBlock}
        {children}
      </div>
    </section>
  );
}
