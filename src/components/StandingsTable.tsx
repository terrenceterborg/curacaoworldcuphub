import { Standing } from "@/lib/data/fixtures";
import { TeamFlag } from "@/components/TeamFlag";

export function StandingsTable({ standings }: { standings: Standing[] }) {
  return (
    <div className="glass" style={{ overflow: "hidden" }}>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 480 }}>
          <thead>
            <tr style={{ background: "rgba(0,0,0,0.2)", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
              {["#", "Team", "P", "W", "D", "L", "GF", "GA", "GD", "Pts"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "12px 16px",
                    textAlign: h === "Team" ? "left" : "center",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--text-muted)",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="stagger-list">
            {standings.map((s, i) => {
              const isCuraçao = s.team.code === "CUW";
              const isQualifying = s.position <= 2;
              return (
                <tr
                  key={s.team.code}
                  className={isCuraçao ? "standing-row-cuw" : ""}
                  style={{
                    borderBottom: i < standings.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                    background: isCuraçao ? "rgba(0,61,165,0.12)" : "transparent",
                    transition: "background 0.2s ease",
                  }}
                >
                  {/* Position */}
                  <td style={{ padding: "14px 16px", textAlign: "center" }}>
                    <div style={{
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      background: isQualifying ? "var(--blue-wave)" : "var(--dark-500)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      color: isQualifying ? "white" : "var(--text-secondary)",
                      margin: "0 auto",
                    }}>
                      {s.position}
                    </div>
                  </td>

                  {/* Team */}
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <TeamFlag flagCode={s.team.flagCode} fallbackEmoji={s.team.flag} size={20} />
                      <div style={{
                        fontWeight: isCuraçao ? 700 : 500,
                        fontSize: "0.875rem",
                        color: isCuraçao ? "var(--blue-glow)" : "var(--text-primary)",
                      }}>
                        {s.team.name}
                      </div>
                    </div>
                  </td>

                  {/* Stats */}
                  {[s.played, s.won, s.drawn, s.lost, s.goalsFor, s.goalsAgainst, s.goalDifference].map((val, vi) => (
                    <td key={vi} style={{
                      padding: "14px 16px",
                      textAlign: "center",
                      fontSize: "0.875rem",
                      color: vi === 6 && val > 0 ? "var(--blue-glow)" : vi === 6 && val < 0 ? "#FCA5A5" : "var(--text-secondary)",
                    }}>
                      {vi === 6 && val > 0 ? `+${val}` : val}
                    </td>
                  ))}

                  {/* Points */}
                  <td style={{ padding: "14px 16px", textAlign: "center" }}>
                    <span style={{
                      fontWeight: 800,
                      fontSize: "1rem",
                      color: isCuraçao ? "var(--gold)" : "var(--text-primary)",
                    }}>
                      {s.points}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div style={{
        padding: "16px",
        background: "rgba(0,0,0,0.2)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        display: "flex",
        gap: 20,
        fontSize: "0.7rem",
        color: "var(--text-muted)",
      }}>
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ display: "inline-block", width: 10, height: 10, borderRadius: "50%", background: "var(--blue-wave)" }} />
          Advances to Round of 32
        </span>
        <span>Top 2 qualify from each group</span>
      </div>
    </div>
  );
}
