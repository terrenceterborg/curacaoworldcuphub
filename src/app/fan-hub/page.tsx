"use client";
import { useState, useEffect } from "react";
import { GROUP_E_FIXTURES } from "@/lib/data/fixtures";
import { 
  TShirt, Bank, AirplaneTilt, Globe, MapPin, 
  YoutubeLogo, ChatCircle, Target, Drop, MapTrifold
} from "@phosphor-icons/react";
import { TeamFlag } from "@/components/TeamFlag";

const YT_HIGHLIGHTS = [
  { id: "dQw4w9WgXcQ", title: "Curaçao Qualification Highlights Reel", views: "2.1M" },
  { id: "9bZkp7q19f0", title: "Best Goals — CONCACAF Qualification", views: "890K" },
  { id: "kJQP7kiw5Fk", title: "Leandro Bacuna — Captain's Masterclass", views: "450K" },
];

const CHAT_MESSAGES = [
  { user: "🇨🇼 BlueWaveFan", msg: "Let's go!! Germany better watch out! 💪", time: "2m ago" },
  { user: "🌊 Korsoboi", msg: "Locadia is going to surprise everyone!", time: "5m ago" },
  { user: "🏝️ IslandPride", msg: "First World Cup ever — I'm literally crying", time: "8m ago" },
  { user: "⚽ TahithChongFan", msg: "4-3-3 with Chong in the 10 role please!", time: "12m ago" },
  { user: "🇨🇼 CucuMartina", msg: "Cuco representing the veterans 🙌", time: "18m ago" },
];

export default function FanHubPage() {
  const [polls, setPolls] = useState<Record<string, number[]>>({});
  const [userVotes, setUserVotes] = useState<Record<string, number>>({});
  const [chatMsg, setChatMsg] = useState("");
  const [messages, setMessages] = useState(CHAT_MESSAGES);
  const [tab, setTab] = useState<"bluewave" | "predictions" | "chat" | "highlights">("bluewave");

  useEffect(() => {
    fetch("/api/polls")
      .then((r) => r.json())
      .then((d) => setPolls(d.polls || {}))
      .catch(() => {});
  }, []);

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
    }).catch(() => {});
  };

  const sendMessage = () => {
    if (!chatMsg.trim()) return;
    setMessages([
      { user: "🌊 You", msg: chatMsg.trim(), time: "just now" },
      ...messages,
    ]);
    setChatMsg("");
  };

  const cuwFixtures = GROUP_E_FIXTURES.filter(
    (f) => f.homeTeam.code === "CUW" || f.awayTeam.code === "CUW"
  );

  const tabs = [
    { id: "bluewave", label: "Blue Wave" },
    { id: "predictions", label: "Predictions" },
    { id: "chat", label: "Fan Chat" },
    { id: "highlights", label: "Highlights" },
  ] as const;

  return (
    <div>
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(180deg, rgba(0,26,110,0.5) 0%, transparent 100%)",
          padding: "60px 24px 40px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="badge badge-blue" style={{ marginBottom: 14, display: "inline-flex", gap: 6 }}>
            <Drop size={16} weight="fill" /> Community
          </span>
          <h1 className="section-title gradient-text">Fan Hub</h1>
          <p style={{ color: "var(--text-secondary)", marginTop: 8 }}>
            The home of the Blue Wave — predictions, chat, kit info & highlights
          </p>
        </div>
      </div>

      <div className="section" style={{ paddingTop: 40 }}>
        {/* Tabs */}
        <div className="tab-list" style={{ marginBottom: 40 }}>
          {tabs.map((t) => (
            <button
              key={t.id}
              className={`tab-btn ${tab === t.id ? "active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ===== BLUE WAVE ===== */}
        {tab === "bluewave" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {/* Hero banner */}
            <div
              className="glass"
              style={{
                padding: "48px 40px",
                background: "linear-gradient(135deg, rgba(0,26,110,0.4), rgba(0,61,165,0.2))",
                borderColor: "rgba(107,159,255,0.3)",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "4rem", marginBottom: 16 }}>🌊</div>
              <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 900, fontSize: "2rem", marginBottom: 12 }} className="gradient-text">
                The Blue Wave Movement
              </h2>
              <p style={{ color: "var(--text-secondary)", maxWidth: 580, margin: "0 auto", lineHeight: 1.7 }}>
                The Blue Wave is Curaçao&apos;s official supporter group, born from the island&apos;s passion for football.
                With the backing of the FFK (Football Federation Korsou) and a historic Adidas partnership,
                the movement has grown into a global community of 150,000 islanders and diaspora fans worldwide.
              </p>
            </div>

            {/* Info Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
              {[
                {
                  icon: <TShirt size={32} weight="duotone" color="var(--blue-wave)" />,
                  title: "Adidas x Curaçao Kit",
                  desc: "The 2026 World Cup home kit features the iconic blue & yellow of the flag with wave-inspired patterns exclusive to Adidas collaboration",
                  tag: "Limited Edition",
                },
                {
                  icon: <Bank size={32} weight="duotone" color="var(--gold)" />,
                  title: "FFK Backing",
                  desc: "The Football Federation Korsou (FFK) officially backs the Blue Wave fan movement and coordinates travel packages for island fans",
                  tag: "Official",
                },
                {
                  icon: <AirplaneTilt size={32} weight="duotone" color="var(--blue-glow)" />,
                  title: "Travel to USA",
                  desc: "Fan travel packages to Houston (Jun 14), Kansas City (Jun 20), and Philadelphia (Jun 25). Book through FFK official travel partners",
                  tag: "Book Now",
                },
                {
                  icon: <Globe size={32} weight="duotone" color="var(--blue-light)" />,
                  title: "Global diaspora",
                  desc: "Curaçaoan fans across Netherlands, USA, Caribbean and beyond uniting under one flag for the biggest moment in island football history",
                  tag: "Community",
                },
              ].map((card) => (
                <div key={card.title} className="glass glass-hover" style={{ padding: 24 }}>
                  <div style={{ marginBottom: 16 }}>{card.icon}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>{card.title}</div>
                    <span className="badge badge-blue" style={{ fontSize: "0.6rem" }}>{card.tag}</span>
                  </div>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>{card.desc}</p>
                </div>
              ))}
            </div>

            {/* Match venues map */}
            <div className="glass" style={{ padding: 28 }}>
              <h3 style={{ fontWeight: 700, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
                <MapTrifold size={24} weight="duotone" color="var(--blue-light)" /> Match Venues
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { date: "Jun 14", flagCode: "de", fallback: "🇩🇪", match: "vs Germany", venue: "NRG Stadium", city: "Houston, TX", distance: "~2,400 km from Curaçao" },
                  { date: "Jun 20", flagCode: "ec", fallback: "🇪🇨", match: "vs Ecuador", venue: "Arrowhead Stadium", city: "Kansas City, MO", distance: "~3,100 km from Curaçao" },
                  { date: "Jun 25", flagCode: "ci", fallback: "🇨🇮", match: "vs Ivory Coast", venue: "Lincoln Financial Field", city: "Philadelphia, PA", distance: "~3,300 km from Curaçao" },
                ].map((v) => (
                  <div key={v.date} style={{
                    display: "flex",
                    gap: 16,
                    alignItems: "center",
                    padding: "14px 16px",
                    background: "var(--dark-600)",
                    borderRadius: 10,
                    flexWrap: "wrap",
                  }}>
                    <span className="badge badge-gold" style={{ minWidth: 56 }}>{v.date}</span>
                    <div style={{ fontWeight: 600, flex: 1, display: "flex", alignItems: "center", gap: 8 }}>
                      <TeamFlag flagCode={v.flagCode} fallbackEmoji={v.fallback} size={20} />
                      {v.match}
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontWeight: 600, fontSize: "0.85rem", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 4 }}>
                        <MapPin size={16} weight="fill" color="var(--gold)" /> {v.venue}
                      </div>
                      <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{v.city} · {v.distance}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===== PREDICTIONS ===== */}
        {tab === "predictions" && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontWeight: 800, fontSize: "1.3rem", marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
                <Target size={24} weight="duotone" color="var(--blue-glow)" /> Match Predictions
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
                Vote on each of Curaçao&apos;s three matches. One vote per match.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {cuwFixtures.map((fixture) => {
                const isCuw = fixture.homeTeam.code === "CUW";
                const us = isCuw ? fixture.homeTeam : fixture.awayTeam;
                const them = isCuw ? fixture.awayTeam : fixture.homeTeam;
                const votes = polls[fixture.id] || [0, 0, 0];
                const total = votes.reduce((a, b) => a + b, 0);
                const voted = userVotes[fixture.id] !== undefined;

                return (
                  <div key={fixture.id} className="glass" style={{ padding: 28 }}>
                    <div style={{ marginBottom: 20 }}>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 8 }}>
                        Matchday {fixture.matchday} · {new Date(fixture.date).toLocaleDateString("en-US", { month: "long", day: "numeric" })} · {fixture.venue}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                        <TeamFlag flagCode={us.flagCode} fallbackEmoji={us.flag} size={36} />
                        <span style={{ fontWeight: 700, fontSize: "1.1rem" }}>{us.name}</span>
                        <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>vs</span>
                        <TeamFlag flagCode={them.flagCode} fallbackEmoji={them.flag} size={36} />
                        <span style={{ fontWeight: 700, fontSize: "1.1rem" }}>{them.name}</span>
                      </div>
                    </div>

                    <div style={{ marginBottom: 16, fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)" }}>
                      What&apos;s your prediction? {total > 0 && `· ${total} votes cast`}
                    </div>

                    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                      {[`${us.shortName} Win`, "Draw", `${them.shortName} Win`].map((label, idx) => {
                        const pct = total > 0 ? Math.round((votes[idx] / total) * 100) : 0;
                        const isChosen = userVotes[fixture.id] === idx;
                        return (
                          <button
                            key={idx}
                            onClick={() => handleVote(fixture.id, idx)}
                            disabled={voted}
                            style={{
                              flex: 1,
                              minWidth: 100,
                              padding: "16px 12px",
                              borderRadius: 12,
                              border: isChosen ? "1px solid var(--blue-light)" : "1px solid var(--border)",
                              background: isChosen ? "rgba(70,128,232,0.2)" : "var(--dark-600)",
                              color: isChosen ? "var(--blue-glow)" : "var(--text-secondary)",
                              cursor: voted ? "default" : "pointer",
                              fontWeight: 700,
                              fontSize: "0.85rem",
                              transition: "all 0.25s ease",
                              position: "relative",
                              overflow: "hidden",
                            }}
                          >
                            {voted && (
                              <div style={{
                                position: "absolute",
                                bottom: 0,
                                left: 0,
                                height: 3,
                                width: `${pct}%`,
                                background: isChosen ? "var(--blue-light)" : "var(--dark-400)",
                                transition: "width 0.6s ease",
                              }} />
                            )}
                            <div>{label}</div>
                            {voted && (
                              <div style={{ fontSize: "1.2rem", fontWeight: 900, color: isChosen ? "var(--blue-glow)" : "var(--text-muted)", marginTop: 4 }}>
                                {pct}%
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ===== CHAT ===== */}
        {tab === "chat" && (
          <div style={{ maxWidth: 680 }}>
            <div className="glass" style={{ overflow: "hidden" }}>
              <div style={{
                padding: "16px 20px",
                background: "var(--dark-700)",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ADE80", boxShadow: "0 0 6px #4ADE80", display: "inline-block" }} />
                <span style={{ fontWeight: 600, fontSize: "0.875rem" }}>Fan Chat — {messages.length} active</span>
                <span className="badge badge-blue" style={{ marginLeft: "auto", fontSize: "0.65rem" }}>Public · Moderated</span>
              </div>

              {/* Messages */}
              <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12, maxHeight: 400, overflowY: "auto" }}>
                {messages.map((m, i) => (
                  <div key={i} style={{ display: "flex", gap: 10 }}>
                    <div style={{ flexShrink: 0, fontWeight: 700, fontSize: "0.85rem", color: "var(--blue-glow)" }}>
                      {m.user}
                    </div>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: "0.875rem", color: "var(--text-primary)" }}>{m.msg}</span>
                      <span style={{ fontSize: "0.65rem", color: "var(--text-muted)", marginLeft: 8 }}>{m.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div style={{ padding: "12px 20px", borderTop: "1px solid var(--border)", display: "flex", gap: 10 }}>
                <input
                  type="text"
                  className="input"
                  placeholder="Join the conversation..."
                  value={chatMsg}
                  onChange={(e) => setChatMsg(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                  style={{ flex: 1 }}
                />
                <button className="btn-primary" onClick={sendMessage} style={{ padding: "10px 20px", flexShrink: 0 }}>
                  Send
                </button>
              </div>
            </div>
            <div style={{ marginTop: 12, fontSize: "0.75rem", color: "var(--text-muted)" }}>
              💬 Messages are moderated. Keep it positive — this is a family fan space!
            </div>
          </div>
        )}

        {/* ===== HIGHLIGHTS ===== */}
        {tab === "highlights" && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontWeight: 800, fontSize: "1.3rem", marginBottom: 8 }}>▶️ Highlights</h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
                Key moments from Curaçao&apos;s qualifying campaign and World Cup journey.
              </p>
            </div>
            <div className="grid-cards">
              {YT_HIGHLIGHTS.map((v) => (
                <div key={v.id} className="glass" style={{ overflow: "hidden" }}>
                  <div style={{ position: "relative", background: "var(--dark-700)", paddingBottom: "56.25%" }}>
                    <iframe
                      src={`https://www.youtube.com/embed/${v.id}`}
                      title={v.title}
                      frameBorder="0"
                      allowFullScreen
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                      }}
                    />
                  </div>
                  <div style={{ padding: "14px 16px" }}>
                    <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{v.title}</div>
                    <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: 4 }}>{v.views} views</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 24, padding: "16px 20px", background: "var(--dark-700)", borderRadius: 10, border: "1px solid var(--border)", fontSize: "0.8rem", color: "var(--text-muted)" }}>
              📺 Add your <strong style={{ color: "var(--text-secondary)" }}>YouTube API key</strong> to NEXT_PUBLIC_YOUTUBE_API_KEY to enable live highlight discovery.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
