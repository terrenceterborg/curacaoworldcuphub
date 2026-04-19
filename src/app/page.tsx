import Link from "next/link";
import {
  Trophy, SoccerBall, ListNumbers, Users,
  Calendar, Newspaper, ChatCircle, ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { CountdownTimer } from "@/components/CountdownTimer";
import { HeroStoryScene } from "@/components/story/HeroStoryScene";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionShell } from "@/components/SectionShell";
import { GROUP_E_FIXTURES, GROUP_E_STANDINGS } from "@/lib/data/fixtures";
import { MatchCard } from "@/components/MatchCard";
import { StandingsTable } from "@/components/StandingsTable";

export default function HomePage() {
  const cuwFixtures = GROUP_E_FIXTURES.filter(
    (f) => f.homeTeam.code === "CUW" || f.awayTeam.code === "CUW"
  );

  return (
    <div>
      {/* ===== Chapter 1 — Hero ===== */}
      <ScrollReveal instant>
      <SectionShell
        id="chapter-intro"
        layout="full"
        spacing="hero"
        sectionStyle={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
          minHeight: "clamp(480px, 76dvh, 800px)",
        }}
      >
        <HeroStoryScene>
        <div style={{ maxWidth: 760, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <p className="hero-story-kicker">Curaçao · FIFA World Cup 2026</p>
          <div style={{ marginBottom: 28, display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span className="badge badge-gold animate-float">
              <Trophy weight="fill" size={16} /> FIFA World Cup 2026
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(3.25rem, 9vw, 6.25rem)",
              fontWeight: 900,
              fontFamily: "'Outfit', sans-serif",
              lineHeight: 0.92,
              letterSpacing: "-0.035em",
              marginBottom: 28,
              color: "rgba(255,255,255,0.95)"
            }}
          >
            <span className="gradient-text-subtle">Blue</span> Wave Hub
          </h1>

          <p
            style={{
              fontSize: "clamp(1.05rem, 2.1vw, 1.2rem)",
              color: "var(--text-secondary)",
              width: "100%",
              maxWidth: "min(34rem, 92vw)",
              margin: "0 auto 40px",
              lineHeight: 1.65,
              letterSpacing: "0.01em",
            }}
          >
            The smallest nation ever to qualify for the FIFA World Cup.{" "}
            <strong style={{ color: "rgba(255,255,255,0.85)" }}>150,000 people. One dream.</strong>
          </p>

          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/group" className="btn-primary" style={{ padding: "12px 28px" }}>
              <ListNumbers size={20} /> View Group E
            </Link>
            <Link href="/squad" className="btn-ghost">
              <Users size={20} /> Meet the Squad
            </Link>
          </div>
        </div>
        </HeroStoryScene>
      </SectionShell>
      </ScrollReveal>

      {/* ===== Chapter 2 — Countdown & stats strip ===== */}
      <ScrollReveal>
      <SectionShell
        id="chapter-countdown-stats"
        layout="contained"
        maxWidth={1200}
        spacing="none"
        sectionStyle={{
          position: "relative",
          zIndex: 10,
          paddingTop: "clamp(28px, 4vh, 52px)",
          paddingBottom: "clamp(44px, 6vh, 64px)",
          paddingLeft: "var(--section-pad-x)",
          paddingRight: "var(--section-pad-x)",
        }}
      >
        <div
          style={{
            maxWidth: 600,
            width: "100%",
            margin: "0 auto",
            padding: "8px 16px 4px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <p className="hero-story-kicker" style={{ marginBottom: 0, textAlign: "center" }}>
            Road to kickoff
          </p>
          <div
            style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              fontSize: "0.7rem",
              fontWeight: 700,
              color: "var(--text-muted)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            <Calendar size={14} /> Kickoff — Germany vs Curaçao · Jun 14
          </div>
          <div style={{ width: "100%", maxWidth: 520, display: "flex", justifyContent: "center" }}>
            <CountdownTimer />
          </div>
        </div>

        <div
          style={{
            maxWidth: 1000,
            margin: "12px auto 0",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "clamp(24px, 5vw, 48px)",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            background: "rgba(10, 14, 26, 0.4)",
            backdropFilter: "blur(12px)",
            paddingTop: 8,
            paddingBottom: 8,
          }}
        >
          {[
            { value: "150K", label: "Population", icon: <Users size={20} weight="fill" color="var(--text-muted)" /> },
            { value: "#1", label: "Group Leaders", icon: <Trophy size={20} weight="fill" color="var(--text-muted)" /> },
            { value: "26", label: "Man Squad", icon: <SoccerBall size={20} weight="fill" color="var(--text-muted)" /> },
            { value: "2026", label: "Historic Year", icon: <Calendar size={20} weight="fill" color="var(--text-muted)" /> },
          ].map((stat, i) => (
            <div
              key={i}
              style={{
                textAlign: "center",
                padding: "24px 10px",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 12
              }}
            >
              <div style={{ opacity: 0.5 }}>{stat.icon}</div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                <div
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 800,
                    fontSize: "1.2rem",
                    color: "rgba(255,255,255,0.9)",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 2 }}>
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionShell>
      </ScrollReveal>

      {/* ===== Chapter 3 — Upcoming fixtures ===== */}
      <ScrollReveal>
      <SectionShell
        id="chapter-fixtures"
        spacing="xl"
        maxWidth={1000}
        eyebrow={<span className="badge badge-blue" style={{ display: "inline-flex" }}>Group E</span>}
        title={<h2 className="section-title gradient-text-blue" style={{ margin: 0 }}>Curaçao&apos;s Matches</h2>}
        subtitle="Three shots at history. Three chances to make the island proud."
      >
        <div className="grid-cards" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" }}>
          {cuwFixtures.map((f) => (
            <MatchCard key={f.id} fixture={f} />
          ))}
        </div>
        <div style={{ marginTop: 32, textAlign: "center" }}>
          <Link href="/group" className="btn-ghost">
            View Full Group E Schedule →
          </Link>
        </div>
      </SectionShell>
      </ScrollReveal>

      {/* ===== Chapter 4 — Group E standings ===== */}
      <ScrollReveal>
      <SectionShell
        id="chapter-standings"
        spacing="xl"
        maxWidth={800}
        eyebrow={<span className="badge badge-blue" style={{ display: "inline-flex" }}>As it stands</span>}
        title={<h2 className="section-title gradient-text-blue" style={{ margin: 0 }}>Group E Standings</h2>}
        subtitle="Top 2 teams advance to the Round of 32"
      >
        <StandingsTable standings={GROUP_E_STANDINGS} />
        <div style={{ marginTop: 16, textAlign: "center", fontSize: "0.75rem", color: "var(--text-muted)" }}>
          Standings update once matches begin · June 14, 2026
        </div>
      </SectionShell>
      </ScrollReveal>

      {/* ===== Feature grid (unchanged content) ===== */}
      <ScrollReveal>
      <SectionShell
        id="chapter-explore"
        spacing="xl"
        maxWidth={1000}
        headerAlign="center"
        eyebrow={<span className="badge badge-gold" style={{ display: "inline-flex" }}>Explore</span>}
        title={<h2 className="section-title" style={{ margin: 0 }}>Everything You Need</h2>}
        subtitle="Your complete hub for Curaçao&apos;s World Cup journey"
      >
        <div className="grid-cards">
          {[
            { href: "/formations", icon: <SoccerBall size={32} weight="fill" color="var(--blue-light)" />, title: "Tactical Formations", desc: "Explore Curaçao's lineup in 6 different formations with interactive player cards", badge: "New" },
            { href: "/squad", icon: <Users size={32} weight="fill" color="var(--gold)" />, title: "Full Squad Roster", desc: "Meet all 26 players — stats, clubs, and positions for every member", badge: null },
            { href: "/news", icon: <Newspaper size={32} weight="fill" color="var(--blue-glow)" />, title: "Latest News", desc: "Live updates from vigilantekorsou.news — the island's football voice", badge: "Live" },
            { href: "/fan-hub", icon: <ChatCircle size={32} weight="fill" color="var(--gold)" />, title: "Fan Hub", desc: "Blue Wave info, Adidas kit, match predictions and fan chat", badge: null },
            { href: "/group", icon: <ListNumbers size={32} weight="fill" color="var(--blue-light)" />, title: "Group E Hub", desc: "All fixtures, standings, and results for Group E in real time", badge: null },
            { href: "/admin", icon: <ShieldCheck size={32} weight="fill" color="white" />, title: "Mod Dashboard", desc: "Post approvals, pinned announcements, and poll management", badge: null },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="glass glass-hover"
              style={{ padding: 28, textDecoration: "none", display: "block" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div>{card.icon}</div>
                {card.badge && (
                  <span className={`badge ${card.badge === "Live" ? "badge-gold" : "badge-blue"}`}>
                    {card.badge}
                  </span>
                )}
              </div>
              <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "var(--text-primary)", marginBottom: 8 }}>
                {card.title}
              </h3>
              <p style={{ fontSize: "0.825rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                {card.desc}
              </p>
            </Link>
          ))}
        </div>
      </SectionShell>
      </ScrollReveal>

      {/* ===== Footer ===== */}
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          background: "var(--dark-900)",
          padding: "40px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 12 }}>
          <SoccerBall size={24} weight="fill" color="var(--blue-light)" />
          <Trophy size={24} weight="fill" color="var(--gold)" />
        </div>
        <div style={{ fontWeight: 700, color: "var(--text-secondary)", marginBottom: 8 }}>
          Blue Wave Hub
        </div>
        <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", maxWidth: 500, margin: "0 auto" }}>
          Unofficial fan hub for Curaçao&apos;s 2026 FIFA World Cup journey. News sourced from{" "}
          <a href="https://vigilantekorsou.news" target="_blank" rel="noopener noreferrer" style={{ color: "var(--blue-light)" }}>
            vigilantekorsou.news
          </a>
          . Not affiliated with FIFA or FFK.
        </div>
      </footer>
    </div>
  );
}
