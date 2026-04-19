"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  ShieldCheck, Hourglass, CheckCircle, PushPin, Target, X
} from "@phosphor-icons/react";

const MOCK_POSTS = [
  { id: 1, title: "Curaçao vs Germany Preview", status: "pending", author: "Editor1", date: "2026-04-18" },
  { id: 2, title: "Blue Wave Kit Launch", status: "approved", author: "Editor2", date: "2026-04-17" },
  { id: 3, title: "Squad Announcement March", status: "pending", author: "Editor1", date: "2026-04-16" },
];

export default function AdminPage() {
  const router = useRouter();
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [posts, setPosts] = useState(MOCK_POSTS);
  const [activeTab, setActiveTab] = useState<"posts" | "polls" | "announcements">("posts");
  const [announcement, setAnnouncement] = useState("");
  const [pinned, setPinned] = useState<string[]>([]);

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo auth — replace with Supabase
    if (email === "terrenceterborg@gmail.com" && password === "AlwaysNumber#1") {
      setAuthed(true);
      setError("");
    } else {
      setError("Invalid credentials. Use your vigilantekorsou.news login.");
    }
  };

  const approvePost = (id: number) => {
    setPosts((prev) => prev.map((p) => p.id === id ? { ...p, status: "approved" } : p));
  };

  const rejectPost = (id: number) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const pinAnnouncement = () => {
    if (announcement.trim()) {
      setPinned((prev) => [announcement.trim(), ...prev]);
      setAnnouncement("");
    }
  };

  if (!authed) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <div className="glass" style={{ width: "100%", maxWidth: 440, padding: 40 }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ marginBottom: 12, display: "flex", justifyContent: "center" }}>
              <ShieldCheck size={48} weight="fill" color="var(--gold)" />
            </div>
            <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: "1.5rem", marginBottom: 8 }}>
              Admin Dashboard
            </h1>
            <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
              Sign in with your moderator credentials
            </p>
          </div>

          <form onSubmit={login} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Email
              </label>
              <input
                type="email"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Password
              </label>
              <input
                type="password"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
            {error && (
              <div style={{ padding: "10px 14px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 8, fontSize: "0.8rem", color: "#FCA5A5" }}>
                {error}
              </div>
            )}
            <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
              Sign In
            </button>
          </form>

          <button
            onClick={() => router.push("/")}
            style={{ marginTop: 20, width: "100%", background: "transparent", border: "none", color: "var(--text-muted)", fontSize: "0.8rem", cursor: "pointer" }}
          >
            ← Back to site
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div style={{
        background: "linear-gradient(180deg, rgba(0,26,110,0.4) 0%, transparent 100%)",
        padding: "60px 24px 40px",
        borderBottom: "1px solid var(--border)",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <span className="badge badge-gold" style={{ marginBottom: 14, display: "inline-flex", gap: 6 }}>
              <ShieldCheck size={16} weight="fill" /> Moderator View
            </span>
            <h1 className="section-title">Admin Dashboard</h1>
            <p style={{ color: "var(--text-secondary)", marginTop: 8 }}>Welcome back, Terrence</p>
          </div>
          <button
            onClick={() => setAuthed(false)}
            className="btn-ghost"
          >
            Sign Out
          </button>
        </div>
      </div>

      <div className="section" style={{ paddingTop: 40 }}>
        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 40 }}>
          {[
            { label: "Pending Posts", value: posts.filter((p) => p.status === "pending").length, icon: <Hourglass size={32} weight="duotone" color="var(--gold)" />, color: "var(--gold)" },
            { label: "Approved Posts", value: posts.filter((p) => p.status === "approved").length, icon: <CheckCircle size={32} weight="duotone" color="#4ADE80" />, color: "#4ADE80" },
            { label: "Pinned Notices", value: pinned.length, icon: <PushPin size={32} weight="duotone" color="var(--blue-glow)" />, color: "var(--blue-glow)" },
            { label: "Active Polls", value: 3, icon: <Target size={32} weight="duotone" color="var(--blue-glow)" />, color: "var(--blue-glow)" },
          ].map((s) => (
            <div key={s.label} className="glass" style={{ padding: "24px 16px", textAlign: "center", display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
              <div style={{ marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontWeight: 800, fontSize: "1.8rem", color: s.color, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="tab-list" style={{ marginBottom: 32 }}>
          {[
            { id: "posts", label: "Posts" },
            { id: "announcements", label: "Announcements" },
            { id: "polls", label: "Polls" },
          ].map((t) => (
            <button
              key={t.id}
              className={`tab-btn ${activeTab === t.id ? "active" : ""}`}
              onClick={() => setActiveTab(t.id as typeof activeTab)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Posts Tab */}
        {activeTab === "posts" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {posts.map((post) => (
              <div
                key={post.id}
                className="glass"
                style={{
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  flexWrap: "wrap",
                }}
              >
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{post.title}</div>
                  <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: 4 }}>
                    By {post.author} · {post.date}
                  </div>
                </div>
                <span className={`badge ${post.status === "approved" ? "badge-blue" : "badge-gold"}`}>
                  {post.status === "approved" ? "✓ Approved" : "⏳ Pending"}
                </span>
                {post.status === "pending" && (
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      onClick={() => approvePost(post.id)}
                      style={{
                        padding: "6px 14px",
                        borderRadius: 8,
                        background: "rgba(74,222,128,0.15)",
                        border: "1px solid rgba(74,222,128,0.3)",
                        color: "#4ADE80",
                        fontWeight: 600,
                        fontSize: "0.8rem",
                        cursor: "pointer",
                      }}
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => rejectPost(post.id)}
                      style={{
                        padding: "6px 14px",
                        borderRadius: 8,
                        background: "rgba(239,68,68,0.12)",
                        border: "1px solid rgba(239,68,68,0.3)",
                        color: "#FCA5A5",
                        fontWeight: 600,
                        fontSize: "0.8rem",
                        cursor: "pointer",
                      }}
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Announcements Tab */}
        {activeTab === "announcements" && (
          <div style={{ maxWidth: 600 }}>
            <div className="glass" style={{ padding: 24, marginBottom: 24 }}>
              <h3 style={{ fontWeight: 700, marginBottom: 16 }}>📌 Pin Announcement</h3>
              <textarea
                className="input"
                placeholder="Type an announcement to pin to the site..."
                value={announcement}
                onChange={(e) => setAnnouncement(e.target.value)}
                style={{ minHeight: 100, resize: "vertical", fontFamily: "inherit" }}
              />
              <button onClick={pinAnnouncement} className="btn-primary" style={{ marginTop: 12 }}>
                Pin Announcement
              </button>
            </div>

            {pinned.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>Pinned</div>
                {pinned.map((msg, i) => (
                  <div key={i} className="glass" style={{ padding: "14px 20px", display: "flex", gap: 12, alignItems: "center" }}>
                    <PushPin size={24} weight="fill" color="var(--gold)" />
                    <span style={{ flex: 1, fontSize: "0.875rem" }}>{msg}</span>
                    <button
                      onClick={() => setPinned((prev) => prev.filter((_, j) => j !== i))}
                      style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: "1rem" }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Polls Tab */}
        {activeTab === "polls" && (
          <div style={{ maxWidth: 600 }}>
            <div className="glass" style={{ padding: 24, marginBottom: 20 }}>
              <h3 style={{ fontWeight: 700, marginBottom: 16 }}>🎯 Active Polls</h3>
              {["vs Germany (Jun 14)", "vs Ecuador (Jun 20)", "vs Ivory Coast (Jun 25)"].map((match) => (
                <div key={match} style={{
                  padding: "12px 16px",
                  background: "var(--dark-600)",
                  borderRadius: 8,
                  marginBottom: 10,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}>
                  <span style={{ fontSize: "0.875rem", fontWeight: 600 }}>{match} — Result Prediction</span>
                  <span className="badge badge-blue">Active</span>
                </div>
              ))}
              <div style={{ marginTop: 16, fontSize: "0.8rem", color: "var(--text-muted)" }}>
                Connect Supabase for persistent poll data and user deduplication.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
