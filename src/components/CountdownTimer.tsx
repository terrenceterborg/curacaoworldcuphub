"use client";
import React, { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const KICKOFF = new Date("2026-06-14T21:00:00-05:00"); // 9pm CT, Germany vs Curaçao

const Unit = React.memo(function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div style={{ textAlign: "center", minWidth: 80 }}>
      <div
        key={value} // triggers animation on value change
        style={{
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          fontWeight: 900,
          fontFamily: "'Outfit', sans-serif",
          lineHeight: 1,
          fontVariantNumeric: "tabular-nums",
          background: "linear-gradient(180deg, #fff 0%, var(--blue-glow) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          animation: "time-update 0.15s ease-out",
        }}
      >
        {String(value).padStart(2, "0")}
      </div>
      <div
        style={{
          fontSize: "0.75rem",
          fontWeight: 600,
          color: "var(--text-muted)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginTop: 6,
        }}
      >
        {label}
      </div>
    </div>
  );
});

function CountdownTimerInner() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const calc = () => {
      const diff = KICKOFF.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, []);

  if (!mounted) return null;

  return (
    <div className="animate-mount" style={{ display: "flex", alignItems: "center", gap: "clamp(8px, 2vw, 24px)", justifyContent: "center", flexWrap: "wrap" }}>
      <Unit value={timeLeft.days} label="Days" />
      <Unit value={timeLeft.hours} label="Hours" />
      <Unit value={timeLeft.minutes} label="Minutes" />
      <Unit value={timeLeft.seconds} label="Seconds" />
      
      <style>{`
        @keyframes time-update {
          0% { opacity: 0.85; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export const CountdownTimer = React.memo(CountdownTimerInner);