import { SQUAD, COACH, Player } from "@/lib/data/squad";
import { 
  TShirt, SoccerBall, Calendar, Users, Target, Shield, HandsClapping
} from "@phosphor-icons/react/dist/ssr";

export const metadata = {
  title: "Squad | Blue Wave Hub — Curaçao World Cup 2026",
  description: "Full 26-man squad for Curaçao at the 2026 FIFA World Cup. Stats, clubs, caps for all players.",
};

const positionOrder: Player["position"][] = ["GK", "DEF", "MID", "FWD"];

import { SquadList } from "./SquadList";

export default function SquadPage() {
  const grouped = positionOrder.map((pos) => ({
    pos,
    players: SQUAD.filter((p) => p.position === pos).sort((a, b) => a.number - b.number),
  }));

  const totals = {
    caps: SQUAD.reduce((s, p) => s + p.caps, 0),
    goals: SQUAD.reduce((s, p) => s + p.goals, 0),
    avgAge: Math.round(SQUAD.reduce((s, p) => s + (2026 - p.birthYear), 0) / SQUAD.length),
  };

  return (
    <div>
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(180deg, rgba(0,26,110,0.4) 0%, transparent 100%)",
          padding: "60px 24px 40px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="badge badge-blue" style={{ marginBottom: 14, display: "inline-flex" }}>🇨🇼 National Team</span>
          <h1 className="section-title gradient-text">Squad Roster</h1>
          <p style={{ color: "var(--text-secondary)", marginTop: 8 }}>
            26 players. One historic mission.
          </p>
        </div>
      </div>

      <div className="section" style={{ paddingTop: 40 }}>
        {/* Squad Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 16,
            marginBottom: 48,
          }}
        >
          {[
            { label: "Total Caps", value: totals.caps, icon: <TShirt size={32} weight="duotone" color="var(--blue-glow)" /> },
            { label: "Total Goals", value: totals.goals, icon: <SoccerBall size={32} weight="duotone" color="var(--gold)" /> },
            { label: "Average Age", value: `${totals.avgAge} yrs`, icon: <Calendar size={32} weight="duotone" color="var(--blue-light)" /> },
            { label: "Players", value: SQUAD.length, icon: <Users size={32} weight="duotone" color="var(--gold)" /> },
            { label: "Head Coach", value: "F. Rutten", icon: <Target size={32} weight="duotone" color="var(--blue-glow)" /> },
          ].map((s) => (
            <div key={s.label} className="glass" style={{ padding: 24, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={{ marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: "1.4rem", color: "var(--text-primary)", lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Coach Card */}
        <div className="glass" style={{ padding: 24, marginBottom: 48, display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: "linear-gradient(135deg, var(--dark-400), var(--dark-500))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            border: "1px solid rgba(255,255,255,0.05)"
          }}>
            <Target size={32} weight="fill" color="var(--gold)" />
          </div>
          <div>
            <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>Head Coach</div>
            <div style={{ fontWeight: 800, fontSize: "1.2rem" }}>{COACH.name}</div>
            <div style={{ fontSize: "0.825rem", color: "var(--text-secondary)", marginTop: 4 }}>
              {COACH.nationality} · In charge since {COACH.since}
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 6 }}>
              Career: {COACH.previousClubs.join(" · ")}
            </div>
          </div>
        </div>

        {/* Players by Position */}
        <SquadList grouped={grouped} />
      </div>
    </div>
  );
}
