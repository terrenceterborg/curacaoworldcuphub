import { FormationPitch } from "@/components/FormationPitch";

export const metadata = {
  title: "Tactical Formations | Blue Wave Hub",
  description: "Explore Curaçao's tactical formations for the 2026 World Cup. Interactive pitch with all 26 squad members.",
};

export default function FormationsPage() {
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
            Tactical Analysis
          </span>
          <h1 className="section-title gradient-text-blue">Tactical Formations</h1>
          <p style={{ color: "var(--text-secondary)", marginTop: 8, maxWidth: 600 }}>
            Explore how Coach Fred Rutten could set up Curaçao against Germany, Ecuador, and Ivory Coast.
            Click any player for their stats.
          </p>
        </div>
      </div>

      <div className="section" style={{ paddingTop: 40 }}>
        {/* Tactical Context Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 16,
            marginBottom: 40,
          }}
        >
          {[
            {
              match: "vs 🇩🇪 Germany",
              date: "Jun 14",
              rec: "5-3-2",
              desc: "Compact, defend deep, hit on the counter",
              color: "rgba(239,68,68,0.1)",
              border: "rgba(239,68,68,0.25)",
            },
            {
              match: "vs 🇪🇨 Ecuador",
              date: "Jun 20",
              rec: "4-3-3",
              desc: "Press high, exploit wide areas, attack",
              color: "rgba(247,183,49,0.08)",
              border: "rgba(247,183,49,0.25)",
            },
            {
              match: "vs 🇨🇮 Ivory Coast",
              date: "Jun 25",
              rec: "4-2-3-1",
              desc: "Balanced — a win needed to qualify",
              color: "rgba(0,61,165,0.12)",
              border: "rgba(107,159,255,0.3)",
            },
          ].map((card) => (
            <div
              key={card.match}
              className="glass"
              style={{
                padding: 20,
                background: card.color,
                borderColor: card.border,
              }}
            >
              <div style={{ fontWeight: 700, fontSize: "0.95rem", marginBottom: 6 }}>{card.match}</div>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginBottom: 10 }}>{card.date}</div>
              <div style={{
                display: "inline-block",
                padding: "3px 10px",
                borderRadius: 6,
                background: "rgba(107,159,255,0.15)",
                color: "var(--blue-glow)",
                fontWeight: 700,
                fontSize: "0.8rem",
                marginBottom: 8,
              }}>
                Recommended: {card.rec}
              </div>
              <div style={{ fontSize: "0.775rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                {card.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Pitch */}
        <FormationPitch />

        {/* Coach notes */}
        <div className="glass" style={{ marginTop: 32, padding: 24 }}>
          <div style={{ display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
            <div style={{
              width: 52,
              height: 52,
              borderRadius: "50%",
              background: "linear-gradient(135deg, var(--dark-400), var(--dark-500))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.5rem",
              flexShrink: 0,
            }}>
              🎯
            </div>
            <div>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>Coach Fred Rutten — Tactical Philosophy</div>
              <p style={{ fontSize: "0.825rem", color: "var(--text-secondary)", lineHeight: 1.7, maxWidth: 700 }}>
                Rutten favors a disciplined block combined with rapid transitions. Against Germany, 
                expect a deep 5-3-2 with Locadia leading the line. Against Ecuador and Ivory Coast, 
                the 4-3-3 with Tahith Chong and the Bacuna brothers in midfield should unlock space. 
                Leandro Bacuna (C) is the engine — his set-piece delivery is Curaçao&apos;s biggest threat.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
