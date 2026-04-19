"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";
import { List, X } from "@phosphor-icons/react";
import { LiveTvNavPlaceholder } from "@/components/LiveTvNavPlaceholder";

const NavLink = ({ href, label }: { href: string; label: string }) => {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
  return (
    <Link
      href={href}
      style={{
        color: isActive ? "var(--blue-glow)" : "var(--text-secondary)",
        fontWeight: isActive ? 600 : 400,
        fontSize: "0.875rem",
        textDecoration: "none",
        padding: "6px 14px",
        borderRadius: "100px",
        background: isActive ? "rgba(255,255,255,0.08)" : "transparent",
        backdropFilter: isActive ? "blur(8px)" : "none",
        transition: "all 0.2s ease",
        whiteSpace: "nowrap",
      }}
      onMouseEnter={(e) => {
        if (!isActive) (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
      }}
      onMouseLeave={(e) => {
        if (!isActive) (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
      }}
    >
      {label}
    </Link>
  );
};

export function Navbar() {
  const { t, lang, setLang } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/group", label: t.nav.group },
    { href: "/squad", label: t.nav.squad },
    { href: "/formations", label: t.nav.formations },
    { href: "/news", label: t.nav.news },
    { href: "/fan-hub", label: t.nav.fanHub },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: "var(--z-nav)",
        background: scrolled
          ? "rgba(10, 14, 26, 0.92)"
          : "rgba(10, 14, 26, 0.6)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: "var(--nav-height)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <Image
            src="/logobluewave.png"
            alt=""
            width={128}
            height={128}
            priority
            style={{
              width: 36,
              height: 36,
              objectFit: "contain",
              flexShrink: 0,
            }}
          />
          <div>
            <div
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 800,
                fontSize: "1rem",
                color: "var(--text-primary)",
                lineHeight: 1.1,
              }}
            >
              Blue Wave Hub
            </div>
            <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", lineHeight: 1.2, letterSpacing: "0.05em" }}>
              Curaçao WC 2026
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
          className="desktop-nav"
        >
          {links.map((l) => (
            <NavLink key={l.href} href={l.href} label={l.label} />
          ))}
          <LiveTvNavPlaceholder label={t.nav.liveTv} soonLabel={t.nav.liveTvSoon} />
        </div>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          {/* Language toggle */}
          <button
            onClick={() => setLang(lang === "en" ? "pap" : "en")}
            style={{
              padding: "6px 14px",
              borderRadius: 8,
              background: "rgba(107,159,255,0.1)",
              border: "1px solid var(--border)",
              color: "var(--text-secondary)",
              fontSize: "0.75rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            title="Toggle English / Papiamento"
          >
            {lang === "en" ? "PAP" : "EN"}
          </button>

          <Link href="/admin" className="btn-primary" style={{ padding: "8px 18px", fontSize: "0.8rem", textDecoration: "none" }}>
            {t.nav.admin}
          </Link>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="hamburger-btn"
            aria-label="Menu"
            style={{
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8,
              padding: "6px 8px",
              color: "var(--text-primary)",
              cursor: "pointer",
              display: "none",
            }}
          >
            {menuOpen ? <X size={20} /> : <List size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: "var(--dark-800)",
            borderTop: "1px solid var(--border)",
            padding: "16px 24px",
          }}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                padding: "12px 0",
                color: "var(--text-secondary)",
                textDecoration: "none",
                fontSize: "0.9rem",
                borderBottom: "1px solid var(--border)",
              }}
            >
              {l.label}
            </Link>
          ))}
          <div style={{ padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
            <LiveTvNavPlaceholder label={t.nav.liveTv} soonLabel={t.nav.liveTvSoon} />
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
