import { Fixture } from "@/lib/data/fixtures";
import { format, parseISO } from "date-fns";
import { TeamFlag } from "@/components/TeamFlag";
import Link from "next/link";

interface MatchCardProps {
  fixture: Fixture;
  showPrediction?: boolean;
  onPredict?: (matchId: string, vote: number) => void;
  userVote?: number | null;
  votes?: number[];
}

export function MatchCard({ fixture, showPrediction, onPredict, userVote, votes }: MatchCardProps) {
  const isScheduled = fixture.status === "SCHEDULED";
  const isLive = fixture.status === "LIVE";
  const isCuraçaoMatch =
    fixture.homeTeam.code === "CUW" || fixture.awayTeam.code === "CUW";

  const dateStr = format(parseISO(fixture.date), "EEE, MMM d");
  const totalVotes = votes ? votes.reduce((a, b) => a + b, 0) : 0;

  const VoteBar = ({ idx, label }: { idx: number; label: string }) => {
    const pct = totalVotes > 0 ? Math.round(((votes?.[idx] ?? 0) / totalVotes) * 100) : 0;
    const voted = userVote === idx;
    return (
      <button
        onClick={() => !userVote && onPredict?.(fixture.id, idx)}
        disabled={userVote !== null && userVote !== undefined}
        style={{
          flex: 1,
          padding: "8px 6px",
          borderRadius: 8,
          border: voted ? "1px solid var(--blue-light)" : "1px solid var(--border)",
          background: voted ? "rgba(70,128,232,0.2)" : "rgba(255,255,255,0.03)",
          color: voted ? "var(--blue-glow)" : "var(--text-secondary)",
          fontSize: "0.75rem",
          fontWeight: 600,
          cursor: userVote !== null && userVote !== undefined ? "default" : "pointer",
          transition: "all 0.2s ease",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {userVote !== null && userVote !== undefined && (
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              height: "3px",
              width: `${pct}%`,
              background: voted ? "var(--blue-light)" : "var(--dark-400)",
              transition: "width 0.5s ease",
            }}
          />
        )}
        <div>{label}</div>
        {userVote !== null && userVote !== undefined && (
          <div style={{ fontSize: "0.65rem", opacity: 0.7, marginTop: 2 }}>{pct}%</div>
        )}
      </button>
    );
  };

  return (
    <div
      className={`glass glass-hover card-radial ${isCuraçaoMatch ? "match-cuw" : ""}`}
      style={{
        padding: "24px",
        borderColor: isCuraçaoMatch ? "var(--blue-wave)" : "rgba(255, 255, 255, 0.08)",
        display: "flex",
        flexDirection: "column",
        gap: 20
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
          Matchday {fixture.matchday} <span style={{ opacity: 0.5 }}>·</span> {dateStr}
        </div>
        <div>
          {isLive && <span className="badge badge-live">● LIVE</span>}
          {!isLive && isCuraçaoMatch && (
            <span className="badge badge-blue">Our Match</span>
          )}
        </div>
      </div>

      {/* Teams & Score */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
        {/* Home */}
        <div style={{ flex: 1, textAlign: "center" }}>
          <div style={{ marginBottom: 12 }}>
            <TeamFlag flagCode={fixture.homeTeam.flagCode} fallbackEmoji={fixture.homeTeam.flag} size={48} />
          </div>
          <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--text-primary)" }}>
            {fixture.homeTeam.name}
          </div>
          <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{fixture.homeTeam.shortName}</div>
        </div>

        {/* Score / VS */}
        <div style={{ textAlign: "center", minWidth: 70 }}>
          {isScheduled ? (
            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: "1.8rem", color: "var(--text-muted)" }}>
              VS
            </div>
          ) : (
            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: "2rem", color: "var(--text-primary)" }}>
              {fixture.homeScore ?? 0} – {fixture.awayScore ?? 0}
            </div>
          )}
        </div>

        {/* Away */}
        <div style={{ flex: 1, textAlign: "center" }}>
          <div style={{ marginBottom: 12 }}>
            <TeamFlag flagCode={fixture.awayTeam.flagCode} fallbackEmoji={fixture.awayTeam.flag} size={48} />
          </div>
          <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--text-primary)" }}>
            {fixture.awayTeam.name}
          </div>
          <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{fixture.awayTeam.shortName}</div>
        </div>
      </div>

      {/* Venue */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontSize: "0.75rem", color: "var(--text-muted)", textAlign: "center", background: "rgba(0,0,0,0.2)", padding: "10px", borderRadius: "8px" }}>
        <span>{fixture.time}</span>
        <span style={{ opacity: 0.3 }}>|</span>
        <span>{fixture.venue}, {fixture.city}</span>
      </div>

      {/* Prediction */}
      {showPrediction && onPredict && (
        <div style={{ paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <div style={{ fontSize: "0.75rem", color: "var(--text-primary)", marginBottom: 12, fontWeight: 600 }}>
            Predict the result {totalVotes > 0 && <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>· {totalVotes} votes</span>}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <VoteBar idx={0} label={`${fixture.homeTeam.shortName} Win`} />
            <VoteBar idx={1} label="Draw" />
            <VoteBar idx={2} label={`${fixture.awayTeam.shortName} Win`} />
          </div>
        </div>
      )}

      {/* Match Center Link */}
      <div style={{ textAlign: "center", marginTop: 4 }}>
        <Link href={`/match/${fixture.id}`} className="btn-secondary" style={{ width: "100%", justifyContent: "center" }}>
          Match Center →
        </Link>
      </div>
    </div>
  );
}
