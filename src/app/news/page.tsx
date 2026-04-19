"use client";
import { useState, useEffect, useCallback } from "react";
import { NewsCard } from "@/components/NewsCard";
import { NewsArticle, STATIC_NEWS } from "@/lib/data/news";
import { Newspaper, MagnifyingGlass, Star, CaretLeft, Calendar, User } from "@phosphor-icons/react/dist/ssr";

export default function NewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>(STATIC_NEWS);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [source, setSource] = useState<"live" | "static">("static");
  const [loading, setLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  const fetchNews = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ per_page: "12" });
      if (debouncedSearch) params.set("search", debouncedSearch);
      const res = await fetch(`/api/news?${params}`);
      const data = await res.json();
      setArticles(data.articles || STATIC_NEWS);
      setSource(data.source);
    } catch {
      setArticles(STATIC_NEWS);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch]);

  useEffect(() => { fetchNews(); }, [fetchNews]);

  const [featured, ...rest] = articles;

  if (selectedArticle) {
    return (
      <div style={{ minHeight: "100vh", animation: "fadeIn 0.3s ease" }}>
        {/* Top header navigation */}
        <div style={{ position: "sticky", top: 56, zIndex: 10, background: "rgba(10, 14, 26, 0.9)", backdropFilter: "blur(20px)", padding: "16px 24px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <button 
              onClick={() => setSelectedArticle(null)} 
              style={{ background: "none", border: "none", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 6, fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", padding: "8px 0" }}
            >
              <CaretLeft size={16} weight="bold" /> Back to News
            </button>
          </div>
        </div>

        {/* Article content */}
        <article style={{ maxWidth: 800, margin: "0 auto", padding: "40px 24px 80px" }}>
          <span className="badge badge-blue" style={{ marginBottom: 16, display: "inline-block" }}>{selectedArticle.category}</span>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, fontFamily: "'Outfit', sans-serif", color: "var(--text-primary)", lineHeight: 1.1, marginBottom: 24 }}>
            {selectedArticle.title}
          </h1>
          
          <div style={{ display: "flex", alignItems: "center", gap: 24, paddingBottom: 24, borderBottom: "1px solid var(--border)", marginBottom: 32, color: "var(--text-muted)", fontSize: "0.85rem", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <User size={16} /> {selectedArticle.author}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Calendar size={16} /> {new Date(selectedArticle.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </div>
          </div>

          <div style={{ position: "relative", width: "100%", height: "auto", aspectRatio: "16/9", borderRadius: 16, overflow: "hidden", marginBottom: 40, background: "var(--dark-600)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedArticle.imageUrl}
              alt={selectedArticle.title}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => {
                const el = e.currentTarget;
                if (!el.dataset.fallback) {
                  el.dataset.fallback = "1";
                  el.src = "/stadium.png";
                }
              }}
            />
          </div>

          <div 
            className="prose-content"
            style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "var(--text-secondary)" }}
            dangerouslySetInnerHTML={{ __html: selectedArticle.content || selectedArticle.excerpt }} 
          />

          <div style={{ marginTop: 64, paddingTop: 32, borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
            <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
              Original source: <a href={selectedArticle.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--blue-light)" }}>vigilantekorsou.news</a>
            </div>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="btn-ghost">
              Back to Top
            </button>
          </div>
        </article>
        <style>{`
          .prose-content p { margin-bottom: 1.5em; }
          .prose-content a { color: var(--blue-glow); text-decoration: underline; text-underline-offset: 4px; }
          .prose-content h2, .prose-content h3 { color: var(--text-primary); font-weight: 700; margin: 2em 0 1em; font-family: 'Outfit', sans-serif; }
          .prose-content ul, .prose-content ol { margin-bottom: 1.5em; padding-left: 2em; }
          .prose-content li { margin-bottom: 0.5em; }
          .prose-content blockquote { border-left: 4px solid var(--blue-light); padding-left: 1em; margin-left: 0; font-style: italic; color: var(--text-muted); }
          .prose-content img { max-width: 100%; height: auto; border-radius: 8px; margin: 2em 0; }
        `}</style>
      </div>
    );
  }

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
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14, flexWrap: "wrap" }}>
            <span className="badge badge-blue" style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Newspaper size={16} weight="fill" /> News
            </span>
            {source === "live" ? (
              <span className="badge badge-live">● Live from vigilantekorsou.news</span>
            ) : (
              <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#F59E0B", display: "inline-block" }} />
                Curated articles · Live feed requires WP auth
              </span>
            )}
          </div>
          <h1 className="section-title gradient-text">Latest News</h1>
          <p style={{ color: "var(--text-secondary)", marginTop: 8 }}>
            All the latest on Curaçao&apos;s World Cup journey
          </p>

          {/* Search */}
          <div style={{ marginTop: 24, maxWidth: 480, position: "relative" }}>
            <span style={{
              position: "absolute",
              left: 14,
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-muted)",
              pointerEvents: "none",
            }}>
              <MagnifyingGlass size={20} />
            </span>
            <input
              type="text"
              className="input"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: 40 }}
            />
          </div>
        </div>
      </div>

      <div className="section" style={{ paddingTop: 40 }}>
        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 340, borderRadius: 16 }} />
            ))}
          </div>
        ) : articles.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 24px", color: "var(--text-muted)" }}>
            <div style={{ marginBottom: 16, display: "flex", justifyContent: "center" }}>
              <MagnifyingGlass size={48} weight="duotone" />
            </div>
            <div style={{ fontWeight: 600 }}>No articles found for &quot;{search}&quot;</div>
            <button onClick={() => setSearch("")} className="btn-ghost" style={{ marginTop: 16 }}>
              Clear search
            </button>
          </div>
        ) : (
          <div>
            {/* Featured article */}
            {featured && !search && (
              <div style={{ marginBottom: 40 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.75rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>
                  <Star size={16} weight="fill" color="var(--gold)" /> Featured
                </div>
                <button
                  onClick={() => setSelectedArticle(featured)}
                  className="glass glass-hover"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    textDecoration: "none",
                    overflow: "hidden",
                    minHeight: 280,
                    textAlign: "left",
                    border: "1px solid rgba(255,255,255,0.08)",
                    width: "100%",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  <div style={{ position: "relative", background: "var(--dark-600)", minHeight: 240 }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={featured.imageUrl}
                      alt={featured.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      onError={(e) => {
                        const el = e.currentTarget;
                        if (!el.dataset.fallback) {
                          el.dataset.fallback = "1";
                          el.src = "/stadium.png";
                        }
                      }}
                    />
                  </div>
                  <div style={{ padding: 32, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
                    <span className="badge badge-blue" style={{ alignSelf: "flex-start" }}>{featured.category}</span>
                    <h2 style={{ fontWeight: 800, fontSize: "1.3rem", lineHeight: 1.3, color: "var(--text-primary)" }}>
                      {featured.title}
                    </h2>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.7 }}>
                      {featured.excerpt}
                    </p>
                    <div style={{ display: "flex", gap: 16, fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "auto" }}>
                      <span>{featured.author}</span>
                      <span>{new Date(featured.publishedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </button>
                <style>{`@media (max-width: 640px) { .featured-grid { grid-template-columns: 1fr !important; } }`}</style>
              </div>
            )}

            {/* Grid */}
            <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>
              {search ? `Search Results (${articles.length})` : "More Stories"}
            </div>
            <div className="grid-cards">
              {(search ? articles : rest).map((article) => (
                <NewsCard key={article.id} article={article} onClick={setSelectedArticle} />
              ))}
            </div>

            {/* Source attribution */}
            <div style={{
              marginTop: 48,
              padding: "16px 24px",
              background: "var(--dark-700)",
              borderRadius: 12,
              border: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}>
              <Newspaper size={24} weight="fill" color="var(--blue-wave)" />
              <div>
                <div style={{ fontWeight: 600, fontSize: "0.85rem" }}>News sourced from vigilantekorsou.news</div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                  All articles link back to the original source.{" "}
                  <a href="https://vigilantekorsou.news" target="_blank" rel="noopener noreferrer" style={{ color: "var(--blue-light)" }}>
                    Visit the full site →
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
