"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { NewsArticle } from "@/lib/data/news";
import { format, parseISO } from "date-fns";

const NEWS_IMAGE_FALLBACK = "/stadium.png";

interface NewsCardProps {
  article: NewsArticle;
  compact?: boolean;
  onClick?: (article: NewsArticle) => void;
}

export function NewsCard({ article, compact, onClick }: NewsCardProps) {
  const [imgSrc, setImgSrc] = useState(article.imageUrl);
  useEffect(() => {
    setImgSrc(article.imageUrl);
  }, [article.imageUrl]);

  const date = format(parseISO(article.publishedAt), "MMM d, yyyy");
  const isLive = article.sourceUrl?.includes("vigilantekorsou");

  const commonStyle = {
    display: "flex",
    flexDirection: compact ? ("row" as const) : ("column" as const),
    textDecoration: "none",
    overflow: "hidden",
    gap: 0,
    cursor: "pointer",
    textAlign: "left" as const,
    border: "none",
    width: "100%",
  };

  const content = (
    <>
      {/* Image */}
      <div
        style={{
          position: "relative",
          width: compact ? 120 : "100%",
          height: compact ? 90 : 200,
          flexShrink: 0,
          background: "var(--dark-600)",
          overflow: "hidden",
        }}
      >
        <Image
          src={imgSrc}
          alt={article.title}
          fill
          style={{ objectFit: "cover", transition: "transform 0.4s ease" }}
          sizes="(max-width: 768px) 100vw, 400px"
          unoptimized
          onError={() => setImgSrc(NEWS_IMAGE_FALLBACK)}
        />
        {/* Category badge overlay */}
        <div
          style={{
            position: "absolute",
            top: 10,
            left: compact ? "auto" : 10,
            right: compact ? "auto" : "auto",
          }}
        >
          {!compact && (
            <span className="badge badge-blue" style={{ backdropFilter: "blur(8px)" }}>
              {article.category}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: compact ? "16px" : "24px", flex: 1, display: "flex", flexDirection: "column", gap: compact ? 8 : 12 }}>
        {compact && (
          <span className="badge badge-blue" style={{ alignSelf: "flex-start", fontSize: "0.65rem" }}>
            {article.category}
          </span>
        )}

        <h3
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 700,
            fontSize: compact ? "0.85rem" : "1rem",
            color: "var(--text-primary)",
            lineHeight: 1.3,
            display: "-webkit-box",
            WebkitLineClamp: compact ? 2 : 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {article.title}
        </h3>

        {!compact && (
          <p
            style={{
              fontSize: "0.8rem",
              color: "var(--text-secondary)",
              lineHeight: 1.6,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              flex: 1,
            }}
          >
            {article.excerpt}
          </p>
        )}

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "auto",
            paddingTop: compact ? 0 : 16,
            borderTop: compact ? "none" : "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {isLive && (
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#4ADE80",
                  display: "inline-block",
                  boxShadow: "0 0 6px #4ADE80",
                }}
              />
            )}
            <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
              {article.author}
            </span>
          </div>
          <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{date}</span>
        </div>
      </div>
    </>
  );

  if (onClick) {
    return (
      <button 
        onClick={() => onClick(article)} 
        className="glass glass-hover" 
        style={commonStyle}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      href={article.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="glass glass-hover"
      style={commonStyle}
    >
      {content}
    </a>
  );
}
