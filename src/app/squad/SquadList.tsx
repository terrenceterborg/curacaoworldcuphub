"use client";

import { useState } from "react";
import { Player } from "@/lib/data/squad";
import { Shield, SoccerBall, Target, HandsClapping, User } from "@phosphor-icons/react";

const positionLabel: Record<Player["position"], string> = {
  GK: "Goalkeepers",
  DEF: "Defenders",
  MID: "Midfielders",
  FWD: "Forwards",
};
const positionIcon: Record<Player["position"], React.ReactNode> = {
  GK: <HandsClapping size={24} weight="fill" />,
  DEF: <Shield size={24} weight="fill" />,
  MID: <SoccerBall size={24} weight="fill" />,
  FWD: <Target size={24} weight="fill" />,
};
const positionColor: Record<Player["position"], string> = {
  GK: "#FCA5A5",
  DEF: "#86EFAC",
  MID: "var(--blue-glow)",
  FWD: "var(--gold)",
};
const positionBg: Record<Player["position"], string> = {
  GK: "rgba(239,68,68,0.15)",
  DEF: "rgba(34,197,94,0.12)",
  MID: "rgba(0,61,165,0.2)",
  FWD: "rgba(247,183,49,0.12)",
};

function PlayerCard({ player, expanded, onToggle }: { player: Player; expanded: boolean; onToggle: () => void }) {
  return (
    <div
      className={`glass glass-hover card-radial ${expanded ? "active" : ""}`}
      onClick={onToggle}
      style={{
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.35s ease-out",
        background: expanded ? "rgba(10, 14, 26, 0.9)" : undefined,
        borderColor: expanded ? "rgba(107,159,255,0.3)" : undefined,
        boxShadow: expanded ? "0 16px 40px rgba(0,0,0,0.6), 0 0 24px rgba(107,159,255,0.15)" : undefined,
        transform: expanded ? "translateY(-4px)" : undefined,
        zIndex: expanded ? 10 : 1,
      }}
    >
      {/* NUMBER WATERMARK */}
      <div style={{
        position: "absolute",
        right: -8,
        top: -12,
        fontFamily: "'Outfit', sans-serif",
        fontWeight: 900,
        fontSize: "4rem",
        color: "rgba(107,159,255,0.06)",
        lineHeight: 1,
        userSelect: "none",
        pointerEvents: "none",
      }}>
        {player.number}
      </div>

      {/* EXPANDED LAYOUT */}
      <div style={{ display: "grid", gridTemplateRows: expanded ? "1fr" : "0fr", transition: "grid-template-rows 0.35s ease-out" }}>
        <div style={{ overflow: "hidden" }}>
          <div style={{ padding: "24px", opacity: expanded ? 1 : 0, transition: "opacity 0.25s ease-out 0.1s" }}>
             <div style={{ display: "flex", gap: 16 }}>
               {/* LEFT: Image */}
               <div style={{
                 width: 100,
                 height: 120,
                 background: "linear-gradient(135deg, var(--dark-500), var(--dark-600))",
                 borderRadius: 12,
                 display: "flex",
                 alignItems: "flex-end",
                 justifyContent: "center",
                 position: "relative",
                 boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
                 flexShrink: 0,
                 border: "1px solid rgba(255,255,255,0.05)"
               }}>
                 {(player as any).image ? (
                   <img 
                     src={(player as any).image} 
                     alt={player.name} 
                     style={{ 
                       width: "140%", 
                       height: "140%", 
                       objectFit: "contain", 
                       objectPosition: "bottom center",
                       position: "absolute",
                       bottom: 0,
                       filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.6)) drop-shadow(0 0 12px rgba(107,159,255,0.3))",
                       zIndex: 2
                     }} 
                   />
                 ) : (
                   <User size={80} color="rgba(255,255,255,0.1)" weight="fill" style={{ marginBottom: -10, zIndex: 1 }} />
                 )}
                 <div style={{ 
                   position: "absolute", 
                   bottom: 8, 
                   left: 8, 
                   fontSize: "2.5rem", 
                   fontWeight: 900, 
                   color: "rgba(255,255,255,0.08)", 
                   fontFamily: "'Outfit', sans-serif", 
                   zIndex: 0,
                   lineHeight: 0.8
                 }}>
                   {player.number}
                 </div>
               </div>

               {/* RIGHT: Details */}
               <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                 <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
                   <span className="badge badge-blue" style={{ fontSize: "0.6rem" }}>{player.position}</span>
                   {player.isCaptain && <span className="badge badge-gold" style={{ fontSize: "0.6rem" }}>CAPTAIN</span>}
                 </div>
                 <div style={{ fontWeight: 900, fontSize: "1.2rem", color: "var(--text-primary)", fontFamily: "'Outfit', sans-serif", lineHeight: 1.1, marginBottom: 4 }}>
                   {player.name}
                 </div>
                 <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 600 }}>
                   {player.club}
                 </div>
                 <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 2 }}>
                   {player.clubLeague || "Free Agent"}
                 </div>
               </div>
             </div>

             {/* STATS GRID */}
             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 20 }}>
               {[
                 { label: "Caps", value: player.caps },
                 { label: "Goals", value: player.goals },
                 { label: "Age", value: 2026 - player.birthYear },
               ].map(({ label, value }) => (
                 <div key={label} style={{ background: "rgba(0,0,0,0.3)", borderRadius: 8, padding: "8px 10px", border: "1px solid rgba(255,255,255,0.05)" }}>
                   <div style={{ fontSize: "0.6rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>{label}</div>
                   <div style={{ fontWeight: 800, fontSize: "1rem", color: "var(--text-primary)" }}>{value}</div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>

      {/* NORMAL LAYOUT */}
      <div style={{ display: "grid", gridTemplateRows: expanded ? "0fr" : "1fr", transition: "grid-template-rows 0.35s ease-out" }}>
        <div style={{ overflow: "hidden" }}>
          <div style={{ padding: "20px", opacity: expanded ? 0 : 1, transition: "opacity 0.25s ease-out" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
              <div style={{
                width: 50,
                height: 50,
                borderRadius: "50%",
                background: "linear-gradient(135deg, var(--blue-wave), var(--blue-mid))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "1rem",
                color: "white",
                border: player.isCaptain ? "2px solid var(--gold)" : "2px solid rgba(255,255,255,0.2)",
                boxShadow: player.isCaptain ? "0 0 16px rgba(247,183,49,0.4)" : "none",
                flexShrink: 0,
              }}>
                {player.number}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                  {player.name}
                  {player.isCaptain && (
                    <span style={{ color: "var(--gold)", fontSize: "0.65rem", background: "rgba(247,183,49,0.1)", padding: "1px 6px", borderRadius: 4, border: "1px solid rgba(247,183,49,0.3)" }}>
                      CAPTAIN
                    </span>
                  )}
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 2 }}>
                  {player.club} · {player.clubLeague || "Free"}
                </div>
              </div>
              <div style={{
                padding: "3px 8px",
                borderRadius: 6,
                background: positionBg[player.position],
                color: positionColor[player.position],
                fontWeight: 700,
                fontSize: "0.7rem",
                flexShrink: 0,
              }}>
                {player.position}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {[
                { label: "Caps", value: player.caps },
                { label: "Goals", value: player.goals },
                { label: "Age", value: 2026 - player.birthYear },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  style={{
                    background: "var(--dark-600)",
                    borderRadius: 8,
                    padding: "8px 10px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: "1rem", color: "var(--text-primary)" }}>{value}</div>
                  <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SquadList({ grouped }: { grouped: { pos: Player["position"], players: Player[] }[] }) {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <>
      {grouped.map(({ pos, players }) => (
        <div key={pos} style={{ marginBottom: 56 }}>
          <h2 style={{
            fontSize: "1.2rem",
            fontWeight: 700,
            marginBottom: 24,
            color: positionColor[pos],
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}>
            {positionIcon[pos]}
            {positionLabel[pos]}
            <span style={{
              background: positionBg[pos],
              border: `1px solid ${positionColor[pos]}33`,
              color: positionColor[pos],
              borderRadius: 20,
              padding: "2px 10px",
              fontSize: "0.75rem",
              fontWeight: 700,
            }}>
              {players.length}
            </span>
          </h2>
          <div className="grid-cards" style={{ alignItems: "start" }}>
            {players.map((p) => (
              <PlayerCard
                key={p.id}
                player={p}
                expanded={selectedId === p.id}
                onToggle={() => setSelectedId(selectedId === p.id ? null : p.id)}
              />
            ))}
          </div>
        </div>
      ))}
    </>
  );
}