interface BrandFlowerProps {
  tone?: "coral" | "sky";
  className?: string;
}

export function BrandFlower({ tone = "coral", className = "h-5 w-5" }: BrandFlowerProps) {
  const petalClass = tone === "coral" ? "fill-accent-coral" : "fill-accent-sky";

  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <g className="stroke-foreground" strokeWidth="2.2" strokeLinejoin="round">
        <circle cx="16" cy="7.5" r="4.2" className={petalClass} />
        <circle cx="24" cy="13.5" r="4.2" className={petalClass} />
        <circle cx="21" cy="23" r="4.2" className={petalClass} />
        <circle cx="11" cy="23" r="4.2" className={petalClass} />
        <circle cx="8" cy="13.5" r="4.2" className={petalClass} />
        <circle cx="16" cy="16" r="4" className="fill-primary" />
      </g>
    </svg>
  );
}