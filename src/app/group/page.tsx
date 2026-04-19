"use client";
import { useState, useEffect, useCallback } from "react";
import { Fixture, Standing, GROUP_E_FIXTURES, GROUP_E_STANDINGS } from "@/lib/data/fixtures";
import { MatchCard } from "@/components/MatchCard";
import { StandingsTable } from "@/components/StandingsTable";
import { TeamFlag } from "@/components/TeamFlag";
import { Calendar, ListNumbers, MapPin } from "@phosphor-icons/react";

export default function GroupPage() {
  const [tab, setTab] = useState<"standings" | "fixtures">("fixtures");
  const [fixtures, setFixtures] = useState<Fixture[]>(GROUP_E_FIXTURES);
  const [standings, setStandings] = useState<Standing[]>(GROUP_E_STANDINGS);
  const [source, setSource] = useState<"live" | "static">("static");
  const [loading, setLoading] = useState(true);
  const [polls, setPolls] = useState<Record<string, number[]>>({});
  const [userVotes, setUserVotes] = useState<Record<string, number>>({});

  const fetchData = useCallback(async () => {
    try {
      const [standingsRes, pollsRes] = await Promise.all([
        fetch("/api/standings"),
        fetch("/api/polls"),
      ]);
      const sd = await standingsRes.json();
      const pd = await pollsRes.json();
      if (sd.fixtures) setFixtures(sd.fixtures);
      if (sd.standings) setStandings(sd.standings);
      setSource(sd.source);
      setPolls(pd.polls || {});
    } catch {
      // use static defaults
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleVote = async (matchId: string, vote: number) => {
    if (userVotes[matchId] !== undefined) return;
    setUserVotes((prev) => ({ ...prev, [matchId]: vote }));
    setPolls((prev) => {
      const updated = [...(prev[matchId] || [0, 0, 0])];
      updated[vote]++;
      return { ...prev, [matchId]: updated };
    });
    await fetch("/api/polls", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ matchId, vote }),
    });
  };

  const cuwFixtures = fixtures.filter(
    (f) => f.homeTeam.code === "CUW" || f.awayTeam.code === "CUW"
  );
  const otherFixtures = fixtures.filter(
    (f) => f.homeTeam.code !== "CUW" && f.awayTeam.code !== "CUW"
  );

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
          <span className="badge badge-blue" style={{ marginBottom: 14, display: "inline-flex" }}>
            FIFA World Cup 2026
          </span>
          <h1 className="section-title gradient-text">Group E</h1>
          <p style={{ color: "var(--text-secondary)", marginTop: 8 }}>
            🇨🇼 Curaçao · 🇩🇪 Germany · 🇨🇮 Côte d&apos;Ivoire · 🇪🇨 Ecuador
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 16 }}>
            {source === "live" ? (
              <span className="badge badge-live">● LIVE DATA</span>
            ) : (
              <span
                style={{
                  fontSize: "0.7rem",
                  color: "var(--text-muted)",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--text-muted)", display: "inline-block" }} />
                {loading ? "Loading..." : "Pre-tournament data · Updates at kickoff"}
              </span>
            )}
            <button
              onClick={fetchData}
              style={{
                background: "transparent",
                border: "none",
                color: "var(--blue-glow)",
                fontSize: "0.75rem",
                cursor: "pointer",
                padding: "4px 8px",
              }}
            >
              ↻ Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="section" style={{ paddingTop: 40 }}>
        {/* Tabs */}
        <div className="tab-list">
          <button className={`tab-btn ${tab === "fixtures" ? "active" : ""}`} onClick={() => setTab("fixtures")} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Calendar size={18} /> Fixtures
          </button>
          <button className={`tab-btn ${tab === "standings" ? "active" : ""}`} onClick={() => setTab("standings")} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <ListNumbers size={18} /> Standings
          </button>
        </div>

        {tab === "fixtures" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            {/* Curaçao's matches */}
            <div>
              <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: 20, color: "var(--blue-glow)", display: "flex", alignItems: "center", gap: 8 }}>
                <MapPin size={24} weight="fill" /> Curaçao&apos;s Matches
              </h2>
              <div className="grid-cards">
                {cuwFixtures.map((f) => (
                  <MatchCard
                    key={f.id}
                    fixture={f}
                    showPrediction
                    onPredict={handleVote}
                    userVote={userVotes[f.id] ?? null}
                    votes={polls[f.id]}
                  />
                ))}
              </div>
            </div>

            <div className="divider" />

            {/* Other matches */}
            <div>
              <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: 20, color: "var(--text-secondary)" }}>
                Other Group E Matches
              </h2>
              <div className="grid-cards">
                {otherFixtures.map((f) => (
                  <MatchCard key={f.id} fixture={f} />
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "standings" && (
          <div style={{ maxWidth: 800 }}>
            <StandingsTable standings={standings} />
            <div
              className="glass"
              style={{ marginTop: 24, padding: "20px 24px", display: "flex", gap: 32, flexWrap: "wrap" }}
            >
              {[
                { icon: "🇩🇪", flagCode: "de", name: "Germany", note: "4× World Champions" },
                { icon: "🇨🇮", flagCode: "ci", name: "Côte d'Ivoire", note: "AFCON winners" },
                { icon: "🇪🇨", flagCode: "ec", name: "Ecuador", note: "South American side" },
                { icon: "🇨🇼", flagCode: "cw", name: "Curaçao", note: "Historic debut · 150K pop." },
              ].map((t) => (
                <div key={t.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <TeamFlag flagCode={t.flagCode} fallbackEmoji={t.icon} size={32} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.85rem" }}>{t.name}</div>
                    <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{t.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
