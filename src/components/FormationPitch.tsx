"use client";
import { useState } from "react";
import { SQUAD, Player } from "@/lib/data/squad";
import { HandTap } from "@phosphor-icons/react";

type FormationName = "4-3-3" | "4-4-2" | "4-2-3-1" | "3-5-2" | "5-3-2" | "4-1-4-1";

interface FormationLayout {
  name: FormationName;
  label: string;
  lines: number[]; // from GK → FWD
  defaultPlayers: number[]; // shirt numbers
}

const FORMATIONS: FormationLayout[] = [
  {
    name: "4-3-3",
    label: "4-3-3 Attacking",
    lines: [1, 4, 3, 3],
    defaultPlayers: [1, 2, 4, 3, 5, 8, 20, 18, 11, 9, 7],
  },
  {
    name: "4-2-3-1",
    label: "4-2-3-1 Press",
    lines: [1, 4, 2, 3, 1],
    defaultPlayers: [1, 2, 4, 3, 5, 8, 10, 7, 18, 11, 9],
  },
  {
    name: "4-4-2",
    label: "4-4-2 Classic",
    lines: [1, 4, 4, 2],
    defaultPlayers: [1, 2, 4, 3, 5, 8, 10, 18, 11, 9, 13],
  },
  {
    name: "3-5-2",
    label: "3-5-2 Wing Play",
    lines: [1, 3, 5, 2],
    defaultPlayers: [1, 4, 3, 5, 2, 8, 10, 18, 11, 9, 13],
  },
  {
    name: "5-3-2",
    label: "5-3-2 Defensive",
    lines: [1, 5, 3, 2],
    defaultPlayers: [1, 2, 4, 3, 5, 17, 8, 10, 18, 9, 13],
  },
  {
    name: "4-1-4-1",
    label: "4-1-4-1 Counter",
    lines: [1, 4, 1, 4, 1],
    defaultPlayers: [1, 2, 4, 3, 5, 10, 8, 18, 7, 11, 9],
  },
];

// Look up player by shirt number
const getPlayer = (num: number): Player | undefined =>
  SQUAD.find((p) => p.number === num);

interface PlayerNodeProps {
  player: Player;
  onClick: () => void;
  selected: boolean;
}

function PlayerNode({ player, onClick, selected }: PlayerNodeProps) {
  return (
    <div
      onClick={onClick}
      className={`player-node ${selected ? "active" : ""}`}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        cursor: "pointer",
        transition: "transform 0.15s ease-out",
        transform: selected ? "translateY(-2px)" : "translateY(0)",
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: "50%",
          background: selected
            ? "linear-gradient(135deg, var(--gold-dark), var(--gold))"
            : "linear-gradient(135deg, var(--blue-wave), var(--blue-mid))",
          border: `2px solid ${player.isCaptain ? "var(--gold)" : "rgba(255,255,255,0.5)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 800,
          fontSize: "0.8rem",
          color: "white",
          position: "relative",
          zIndex: 1,
          boxShadow: selected
            ? "0 0 16px rgba(247,183,49,0.6)"
            : player.isCaptain
            ? "0 0 12px rgba(247,183,49,0.5)"
            : "0 4px 12px rgba(0,0,0,0.5)",
        }}
      >
        {player.number}
      </div>
      <div
        style={{
          fontSize: "0.6rem",
          fontWeight: 700,
          color: "white",
          textShadow: "0 1px 4px rgba(0,0,0,0.9)",
          background: "rgba(0,0,0,0.55)",
          padding: "2px 6px",
          borderRadius: 4,
          whiteSpace: "nowrap",
          maxWidth: 70,
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {player.name.split(" ").pop()}
        {player.isCaptain ? " (C)" : ""}
      </div>
    </div>
  );
}

export function FormationPitch() {
  const [selectedFormation, setSelectedFormation] = useState<FormationLayout>(FORMATIONS[0]);
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [lineup, setLineup] = useState<number[]>(FORMATIONS[0].defaultPlayers);

  const handleFormationChange = (f: FormationLayout) => {
    setSelectedFormation(f);
    setLineup(f.defaultPlayers);
    setSelectedPlayer(null);
  };

  // Build rows of players from lineup
  const buildRows = () => {
    const lines = selectedFormation.lines;
    const rows: Player[][] = [];
    let idx = 0;
    for (const count of lines) {
      const row: Player[] = [];
      for (let i = 0; i < count; i++) {
        const num = lineup[idx++];
        const p = getPlayer(num);
        if (p) row.push(p);
      }
      rows.push(row);
    }
    return rows.reverse(); // GK at bottom visually
  };

  const rows = buildRows();
  const totalPlayers = lineup.length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Formation Selector */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {FORMATIONS.map((f) => (
          <button
            key={f.name}
            onClick={() => handleFormationChange(f)}
            style={{
              padding: "8px 16px",
              borderRadius: 10,
              border: selectedFormation.name === f.name
                ? "1px solid var(--blue-light)"
                : "1px solid var(--border)",
              background: selectedFormation.name === f.name
                ? "rgba(0,61,165,0.35)"
                : "var(--dark-600)",
              color: selectedFormation.name === f.name ? "var(--blue-glow)" : "var(--text-secondary)",
              fontWeight: 600,
              fontSize: "0.8rem",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            {f.name}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24, alignItems: "start", flexWrap: "wrap" }}>
        {/* Pitch */}
        <div
          style={{
            background: "linear-gradient(180deg, #1a4730 0%, #1d5236 16.66%, #1a4730 33.33%, #1d5236 50%, #1a4730 66.66%, #1d5236 83.33%, #1a4730 100%)",
            borderRadius: 16,
            border: "2px solid rgba(255,255,255,0.12)",
            position: "relative",
            padding: "20px 12px",
            minHeight: 480,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 12,
            overflow: "hidden",
          }}
        >
          {/* Pitch markings */}
          {/* Center circle */}
          <div style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: 90,
            height: 90,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.15)",
            pointerEvents: "none",
          }} />
          {/* Center line */}
          <div style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "50%",
            height: 1,
            background: "rgba(255,255,255,0.15)",
            pointerEvents: "none",
          }} />
          {/* Opponent goal area (top) */}
          <div style={{
            position: "absolute",
            left: "25%",
            top: 0,
            width: "50%",
            height: "18%",
            border: "1px solid rgba(255,255,255,0.1)",
            borderTop: "none",
            pointerEvents: "none",
          }} />
          {/* Our goal area (bottom) */}
          <div style={{
            position: "absolute",
            left: "25%",
            bottom: 0,
            width: "50%",
            height: "18%",
            border: "1px solid rgba(255,255,255,0.1)",
            borderBottom: "none",
            pointerEvents: "none",
          }} />

          {/* Label at top */}
          <div style={{ textAlign: "center", zIndex: 2, position: "relative" }}>
            <div style={{
              display: "inline-block",
              padding: "3px 12px",
              background: "rgba(0,0,0,0.4)",
              borderRadius: 6,
              fontSize: "0.65rem",
              color: "rgba(255,255,255,0.5)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}>
              Opponent
            </div>
          </div>

          {/* Player Rows */}
          {rows.map((row, ri) => (
            <div
              key={ri}
              className="stagger-list"
              style={{
                display: "flex",
                justifyContent: "space-evenly",
                alignItems: "center",
                zIndex: 2,
                position: "relative",
              }}
            >
              {row.map((player) => (
                <PlayerNode
                  key={player.id}
                  player={player}
                  onClick={() => setSelectedPlayer(selectedPlayer?.id === player.id ? null : player)}
                  selected={selectedPlayer?.id === player.id}
                />
              ))}
            </div>
          ))}

          {/* Label at bottom */}
          <div style={{ textAlign: "center", zIndex: 2, position: "relative" }}>
            <div style={{
              display: "inline-block",
              padding: "3px 12px",
              background: "rgba(0,0,50,0.5)",
              borderRadius: 6,
              fontSize: "0.65rem",
              color: "var(--blue-glow)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: 700,
            }}>
              🇨🇼 Curaçao ({selectedFormation.label})
            </div>
          </div>
        </div>

        {/* Player Info Panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Selected player card */}
          {selectedPlayer ? (
            <div className="glass animate-mount" style={{ padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
                <div style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--blue-wave), var(--blue-mid))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.4rem",
                  fontWeight: 900,
                  color: "white",
                  border: selectedPlayer.isCaptain ? "2px solid var(--gold)" : "2px solid var(--blue-light)",
                  boxShadow: selectedPlayer.isCaptain ? "0 0 16px rgba(247,183,49,0.4)" : "var(--glow-blue)",
                  flexShrink: 0,
                }}>
                  {selectedPlayer.number}
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "1rem", color: "var(--text-primary)" }}>
                    {selectedPlayer.name}
                    {selectedPlayer.isCaptain && (
                      <span style={{ marginLeft: 8, color: "var(--gold)", fontSize: "0.8rem" }}>(C)</span>
                    )}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 2 }}>
                    {selectedPlayer.position} · #{selectedPlayer.number}
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { label: "Club", value: selectedPlayer.club },
                  { label: "League", value: selectedPlayer.clubLeague || "—" },
                  { label: "Caps", value: `${selectedPlayer.caps}` },
                  { label: "Goals", value: `${selectedPlayer.goals}` },
                  { label: "Born", value: `${selectedPlayer.birthYear}` },
                  { label: "Age", value: `${2026 - selectedPlayer.birthYear}` },
                ].map(({ label, value }) => (
                  <div key={label} style={{
                    background: "var(--dark-600)",
                    borderRadius: 8,
                    padding: "10px 12px",
                  }}>
                    <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>{label}</div>
                    <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--text-primary)" }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="glass animate-mount" style={{ padding: 24, textAlign: "center" }}>
              <div style={{ marginBottom: 12, display: "flex", justifyContent: "center" }}>
                <HandTap size={48} weight="duotone" color="var(--blue-glow)" />
              </div>
              <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                Click a player on the pitch to see their stats
              </div>
            </div>
          )}

          {/* Formation Stats */}
          <div className="glass" style={{ padding: 20 }}>
            <div style={{ fontWeight: 700, fontSize: "0.9rem", marginBottom: 16, color: "var(--text-primary)" }}>
              Starting XI — {selectedFormation.label}
            </div>
            <div className="stagger-list" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {lineup.map((num) => {
                const p = getPlayer(num);
                if (!p) return null;
                return (
                  <div
                    key={num}
                    onClick={() => setSelectedPlayer(selectedPlayer?.id === p.id ? null : p)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "8px 10px",
                      borderRadius: 8,
                      cursor: "pointer",
                      background: selectedPlayer?.id === p.id ? "rgba(0,61,165,0.2)" : "var(--dark-600)",
                      border: selectedPlayer?.id === p.id ? "1px solid var(--blue-light)" : "1px solid transparent",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <span style={{
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      background: "var(--dark-500)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      color: "var(--blue-glow)",
                      flexShrink: 0,
                    }}>
                      {p.number}
                    </span>
                    <span style={{ flex: 1, fontSize: "0.8rem", fontWeight: 500, color: "var(--text-primary)" }}>
                      {p.name}
                      {p.isCaptain && <span style={{ color: "var(--gold)", marginLeft: 4 }}>(C)</span>}
                    </span>
                    <span style={{
                      fontSize: "0.65rem",
                      padding: "2px 6px",
                      borderRadius: 4,
                      background: p.position === "GK" ? "rgba(239,68,68,0.15)" :
                        p.position === "DEF" ? "rgba(34,197,94,0.12)" :
                        p.position === "MID" ? "rgba(0,61,165,0.2)" : "rgba(247,183,49,0.15)",
                      color: p.position === "GK" ? "#FCA5A5" :
                        p.position === "DEF" ? "#86EFAC" :
                        p.position === "MID" ? "var(--blue-glow)" : "var(--gold)",
                      fontWeight: 700,
                    }}>
                      {p.position}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .formation-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
