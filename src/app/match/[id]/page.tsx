"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { GROUP_E_FIXTURES } from "@/lib/data/fixtures";
import { MOCK_MATCH_DETAILS } from "@/lib/data/mockMatchDetails";
import { TeamFlag } from "@/components/TeamFlag";
import { 
  SoccerBall, Cards, ArrowsLeftRight, Clock, MapPin, CaretLeft, TrendUp 
} from "@phosphor-icons/react";

export default function MatchCenter() {
  const { id } = useParams() as { id: string };
  const [tab, setTab] = useState<"timeline" | "stats">("timeline");

  const fixture = GROUP_E_FIXTURES.find((f) => f.id === id);
  const details = MOCK_MATCH_DETAILS[id] || MOCK_MATCH_DETAILS["ge-1"]; // Fallback for demo purposes

  if (!fixture) {
    return (
      <div style={{ padding: "100px 24px", textAlign: "center" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: 16 }}>Match not found</h1>
        <Link href="/group" className="btn-secondary">Return to Group</Link>
      </div>
    );
  }

  // Force ge-1 to look live for the demo's sake
  const isDemoLive = fixture.id === "ge-1";
  const isLive = fixture.status === "LIVE" || isDemoLive;
  const homeScore = fixture.homeScore ?? (isDemoLive ? 2 : 0);
  const awayScore = fixture.awayScore ?? (isDemoLive ? 1 : 0);
  const statusLabel = isLive && isDemoLive ? details.currentMinute : fixture.status;

  // Render Stats Row dynamically calculating percentages
  const StatRow = ({ label, homeVal, awayVal }: { label: string, homeVal: number, awayVal: number }) => {
    const total = homeVal + awayVal;
    const homePct = total > 0 ? (homeVal / total) * 100 : 50;
    const awayPct = total > 0 ? (awayVal / total) * 100 : 50;

    return (
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.95rem", fontWeight: 700, marginBottom: 8, color: "var(--text-primary)" }}>
          <span>{homeVal}</span>
          <span style={{ color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", fontSize: "0.75rem" }}>{label}</span>
          <span>{awayVal}</span>
        </div>
        <div style={{ display: "flex", width: "100%", height: 8, borderRadius: 4, overflow: "hidden", background: "rgba(255,255,255,0.05)", gap: 4 }}>
          <div className="stat-bar-left" style={{ width: `${homePct}%`, background: "var(--blue-wave)" }} />
          <div className="stat-bar-right" style={{ width: `${awayPct}%`, background: "var(--gold)" }} />
        </div>
      </div>
    );
  };

  const renderEventIcon = (type: string) => {
    switch (type) {
      case "goal": return <SoccerBall size={16} weight="fill" color="#fff" />;
      case "yellow": return <Cards size={16} weight="fill" color="#FACC15" />;
      case "red": return <Cards size={16} weight="fill" color="#EF4444" />;
      case "sub": return <ArrowsLeftRight size={16} weight="bold" color="#fff" />;
      default: return null;
    }
  }

  return (
    <div style={{ paddingBottom: 100 }}>
      {/* Sticky Header */}
      <div style={{ padding: "16px 24px", background: "rgba(10, 14, 26, 0.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--border)", position: "sticky", top: 60, zIndex: 10 }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center" }}>
          <Link href="/group" style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-secondary)", textDecoration: "none", fontSize: "0.875rem", fontWeight: 600 }}>
            <CaretLeft size={16} weight="bold" /> Back
          </Link>
          <div style={{ marginLeft: "auto", fontSize: "0.75rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 6 }}>
            <MapPin size={14} /> {fixture.venue}, {fixture.city}
          </div>
        </div>
      </div>

      {/* Hero Scoreboard */}
      <div style={{ background: "linear-gradient(180deg, rgba(10,14,26,0.6), transparent)", padding: "40px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="glass animate-mount" style={{ padding: "48px 24px", textAlign: "center", position: "relative" }}>
            
            {/* Live Indicator / Status */}
            <div style={{ position: "absolute", top: 20, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.05)", padding: "6px 14px", borderRadius: 20 }}>
              {isLive ? (
                <>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ADE80", boxShadow: "0 0 10px #4ADE80" }} />
                  <span style={{ color: "#4ADE80", fontWeight: 800, fontSize: "0.85rem", letterSpacing: "0.05em" }}>{statusLabel}</span>
                </>
              ) : (
                <span style={{ color: "var(--text-muted)", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                  {statusLabel}
                </span>
              )}
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 24 }}>
              {/* Home */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                <TeamFlag flagCode={fixture.homeTeam.flagCode} fallbackEmoji={fixture.homeTeam.flag} size={84} />
                <div>
                  <div style={{ fontWeight: 900, fontSize: "1.4rem", fontFamily: "'Outfit', sans-serif" }}>{fixture.homeTeam.name}</div>
                  <div style={{ fontSize: "0.85em", color: "var(--text-muted)", fontWeight: 600 }}>{fixture.homeTeam.shortName}</div>
                </div>
              </div>

              {/* Score */}
              <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "0 16px" }}>
                <div style={{ fontSize: "4.5rem", fontWeight: 900, fontFamily: "'Outfit', sans-serif", color: "var(--text-primary)", lineHeight: 1 }}>{homeScore}</div>
                <div style={{ fontSize: "2.5rem", color: "var(--text-muted)", fontWeight: 300 }}>-</div>
                <div style={{ fontSize: "4.5rem", fontWeight: 900, fontFamily: "'Outfit', sans-serif", color: "var(--text-primary)", lineHeight: 1 }}>{awayScore}</div>
              </div>

              {/* Away */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                <TeamFlag flagCode={fixture.awayTeam.flagCode} fallbackEmoji={fixture.awayTeam.flag} size={84} />
                <div>
                  <div style={{ fontWeight: 900, fontSize: "1.4rem", fontFamily: "'Outfit', sans-serif" }}>{fixture.awayTeam.name}</div>
                  <div style={{ fontSize: "0.85em", color: "var(--text-muted)", fontWeight: 600 }}>{fixture.awayTeam.shortName}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>
        {/* Navigation Tabs */}
        <div className="tab-list animate-mount" style={{ marginBottom: 32, animationDelay: "0.1s" }}>
          <button className={`tab-btn ${tab === "timeline" ? "active" : ""}`} onClick={() => setTab("timeline")} style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
            <Clock size={20} /> Timeline
          </button>
          <button className={`tab-btn ${tab === "stats" ? "active" : ""}`} onClick={() => setTab("stats")} style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
            <TrendUp size={20} /> Match Stats
          </button>
        </div>

        {/* Timeline View */}
        {tab === "timeline" && (
          <div className="glass animate-mount" style={{ padding: "40px 32px", animationDelay: "0.2s" }}>
            <div className="stagger-list" style={{ display: "flex", flexDirection: "column", gap: 28, position: "relative" }}>
              {/* Central Spine */}
              <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 2, background: "rgba(255,255,255,0.05)", transform: "translateX(-50%)", zIndex: 1 }} />

              {details.events.sort((a, b) => b.minute - a.minute).map((event) => {
                const isHome = event.team === fixture.homeTeam.code;
                return (
                  <div key={event.id} style={{ display: "flex", alignItems: "center", width: "100%", position: "relative", zIndex: 2 }}>
                    
                    {/* Home Event Side */}
                    <div style={{ flex: 1, textAlign: "right", paddingRight: 32 }}>
                      {isHome && (
                        <div>
                          <div style={{ fontWeight: 800, fontSize: "1.05rem" }}>
                            {event.type === "sub" ? (
                              <span><span style={{ color: "#4ADE80" }}>{event.playerIn}</span> / <span style={{ color: "#FCA5A5" }}>{event.playerOut}</span></span>
                            ) : event.player}
                          </div>
                          {event.description && <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 4 }}>{event.description}</div>}
                        </div>
                      )}
                    </div>

                    {/* Timeline Node */}
                    <div style={{ width: 64, display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <div style={{ fontSize: "0.8rem", fontWeight: 900, color: "var(--text-secondary)", marginBottom: 6 }}>{event.minute}&apos;</div>
                      <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--dark-600)", border: "2px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {renderEventIcon(event.type)}
                      </div>
                    </div>

                    {/* Away Event Side */}
                    <div style={{ flex: 1, textAlign: "left", paddingLeft: 32 }}>
                      {!isHome && (
                        <div>
                          <div style={{ fontWeight: 800, fontSize: "1.05rem" }}>
                             {event.type === "sub" ? (
                              <span><span style={{ color: "#4ADE80" }}>{event.playerIn}</span> / <span style={{ color: "#FCA5A5" }}>{event.playerOut}</span></span>
                            ) : event.player}
                          </div>
                          {event.description && <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 4 }}>{event.description}</div>}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              
              <div style={{ textAlign: "center", marginTop: 24, position: "relative", zIndex: 2 }}>
                <span className="badge badge-blue" style={{ fontSize: "0.75rem", padding: "6px 16px" }}>KICKOFF</span>
              </div>
            </div>
          </div>
        )}

        {/* Stats View */}
        {tab === "stats" && (
          <div className="glass animate-mount" style={{ padding: "40px 32px", animationDelay: "0.2s" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <TeamFlag flagCode={fixture.homeTeam.flagCode} fallbackEmoji={fixture.homeTeam.flag} size={28} />
                <span style={{ fontWeight: 800 }}>{fixture.homeTeam.shortName}</span>
              </div>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                {isLive ? "Live Stats" : "Full Time Stats"}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontWeight: 800 }}>{fixture.awayTeam.shortName}</span>
                <TeamFlag flagCode={fixture.awayTeam.flagCode} fallbackEmoji={fixture.awayTeam.flag} size={28} />
              </div>
            </div>

            <div className="stagger-list" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <StatRow label="Possession (%)" homeVal={details.stats.possession[0]} awayVal={details.stats.possession[1]} />
              <StatRow label="Shots" homeVal={details.stats.shots[0]} awayVal={details.stats.shots[1]} />
              <StatRow label="Shots on Target" homeVal={details.stats.shotsOnTarget[0]} awayVal={details.stats.shotsOnTarget[1]} />
              <StatRow label="Passes" homeVal={details.stats.passes[0]} awayVal={details.stats.passes[1]} />
              <StatRow label="Pass Accuracy (%)" homeVal={details.stats.passAccuracy[0]} awayVal={details.stats.passAccuracy[1]} />
              <StatRow label="Fouls" homeVal={details.stats.fouls[0]} awayVal={details.stats.fouls[1]} />
              <StatRow label="Corners" homeVal={details.stats.corners[0]} awayVal={details.stats.corners[1]} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
