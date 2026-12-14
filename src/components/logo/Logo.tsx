type LogoProps = {
  tone?: "forest" | "ivory";
  variant?: "horizontal" | "vertical" | "mark";
  className?: string;
};

/** Square H-house mark. The standalone files live in public/brand. */
const MARK_PATH =
  "M11 51.5 L11 12.2 L19.7 12.2 L19.7 25.6 L32 17.6 L52.7 32.6 L52.7 51.5 L44 51.5 L44 35.2 L32 26.9 L19.7 35.2 L19.7 51.5 Z";

export function Mark({ className = "h-10 w-10", tone = "forest" }: { className?: string; tone?: "forest" | "ivory" }) {
  const square = tone === "ivory" ? "#F5F2EB" : "#172B28";
  const glyph = tone === "ivory" ? "#172B28" : "#F5F2EB";
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="12.4" fill={square} />
      <path fill={glyph} d={MARK_PATH} />
    </svg>
  );
}

export function Logo({ tone = "forest", variant = "horizontal", className = "" }: LogoProps) {
  const color = tone === "ivory" ? "text-ivory" : "text-forest";
  if (variant === "mark") {
    return (
      <span className={`inline-flex ${color} ${className}`}>
        <Mark className="h-14 w-14" tone={tone} />
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-3 ${color} ${variant === "vertical" ? "flex-col text-center" : ""} ${className}`}>
      <Mark className="h-12 w-12 shrink-0" tone={tone} />
      <span className="grid gap-1">
        <span className="display text-[1.35rem] leading-none tracking-[0.18em]">HOGAR YA</span>
        <span className="text-[0.62rem] uppercase tracking-[0.22em] opacity-75">Bienes raíces · Honduras</span>
      </span>
    </span>
  );
}
