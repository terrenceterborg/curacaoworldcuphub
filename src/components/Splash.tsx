"use client";

import Image from "next/image";

export function Splash({ fadeOut }: { fadeOut?: boolean }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "radial-gradient(circle at center, var(--dark-800) 0%, var(--dark-900) 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: fadeOut ? 0 : 1,
        transition: "opacity 0.4s ease-out",
        pointerEvents: fadeOut ? "none" : "auto", // Allow clicks once fading starts
      }}
    >
      <div style={{
        animation: "splashMount 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 32,
        position: "relative",
      }}>
        {/* Subtle center glow */}
        <div style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          width: 200,
          height: 200,
          background: "rgba(107, 159, 255, 0.12)",
          filter: "blur(60px)",
          transform: "translate(-50%, -50%)",
          zIndex: 0,
          borderRadius: "50%",
        }} />

        {/* Logo and Title */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, zIndex: 1 }}>
          <Image
            src="/logobluewave.png"
            alt="Blue Wave Hub"
            width={256}
            height={256}
            priority
            style={{
              width: "clamp(100px, 28vw, 160px)",
              height: "auto",
              objectFit: "contain",
            }}
          />
          <h1 style={{ 
            fontFamily: "'Outfit', sans-serif", 
            fontWeight: 900, 
            fontSize: "2rem", 
            letterSpacing: "-0.02em", 
            color: "var(--text-primary)",
            margin: 0,
            lineHeight: 1
          }}>
            Blue Wave Hub
          </h1>
        </div>

        {/* Loading Indicator */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, zIndex: 1 }}>
          <div style={{ 
            fontSize: "0.75rem", 
            color: "var(--text-muted)", 
            textTransform: "uppercase", 
            letterSpacing: "0.1em", 
            fontWeight: 600 
          }}>
            Loading Match Data
          </div>
          
          <div style={{
            width: 160,
            height: 2,
            background: "rgba(255,255,255,0.06)",
            borderRadius: 2,
            overflow: "hidden",
            position: "relative"
          }}>
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              bottom: 0,
              width: "30%",
              background: "var(--blue-glow)",
              borderRadius: 2,
              animation: "splashProgress 1.4s cubic-bezier(0.4, 0, 0.2, 1) infinite",
            }} />
          </div>
        </div>
      </div>

      {/* Footer Branding */}
      <div style={{
        position: "absolute",
        bottom: 32,
        fontSize: "0.65rem",
        color: "var(--text-muted)",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        opacity: 0.5,
        animation: "splashFadeIn 1s ease-out forwards 0.3s",
      }}>
        Curaçao World Cup 2026
      </div>

      <style>{`
        @keyframes splashMount {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes splashFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes splashProgress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(350%); }
        }
      `}</style>
    </div>
  );
}