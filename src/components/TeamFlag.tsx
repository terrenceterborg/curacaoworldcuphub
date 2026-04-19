import Image from "next/image";

interface TeamFlagProps {
  flagCode?: string;
  fallbackEmoji: string;
  size?: number;
  className?: string;
}

export function TeamFlag({ flagCode, fallbackEmoji, size = 24, className = "" }: TeamFlagProps) {
  if (flagCode) {
    return (
      <div 
        className={`team-flag ${className}`} 
        style={{ 
          width: size, 
          height: size * 0.75, 
          position: "relative", 
          overflow: "hidden", 
          borderRadius: "4px",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
        }}
        title={`Flag`}
      >
        <Image
          src={`https://flagcdn.com/w80/${flagCode}.png`}
          alt={flagCode}
          fill
          style={{ objectFit: "cover" }}
          sizes={`${size}px`}
        />
      </div>
    );
  }

  return (
    <span 
      className={className} 
      style={{ fontSize: `${size}px`, lineHeight: 1, display: "inline-block" }}
    >
      {fallbackEmoji}
    </span>
  );
}
