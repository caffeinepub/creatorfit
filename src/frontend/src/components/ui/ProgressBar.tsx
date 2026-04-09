import { useEffect, useRef, useState } from "react";

interface ProgressBarProps {
  value: number; // 0–100
  label?: string;
  showPercent?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "accent" | "gradient";
  animated?: boolean;
  className?: string;
}

const heightMap = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-4",
};

const variantMap = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  accent: "bg-accent",
  gradient: "bg-gradient-to-r from-primary via-secondary to-accent",
};

export default function ProgressBar({
  value,
  label,
  showPercent = false,
  size = "md",
  variant = "gradient",
  animated = true,
  className = "",
}: ProgressBarProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const clamped = Math.max(0, Math.min(100, value));

  useEffect(() => {
    if (!animated) {
      setDisplayValue(clamped);
      return;
    }
    // Animate when in view
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Slight delay for stagger effect
          const timeout = setTimeout(() => setDisplayValue(clamped), 100);
          observer.disconnect();
          return () => clearTimeout(timeout);
        }
      },
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [clamped, animated]);

  return (
    <div className={`w-full ${className}`} ref={ref} data-ocid="progress-bar">
      {(label || showPercent) && (
        <div className="flex items-center justify-between mb-2">
          {label && (
            <span className="text-sm font-body font-medium text-foreground">
              {label}
            </span>
          )}
          {showPercent && (
            <span className="text-sm font-display font-bold text-primary">
              {clamped}%
            </span>
          )}
        </div>
      )}
      <div
        className={`w-full ${heightMap[size]} bg-muted rounded-full overflow-hidden`}
      >
        <div
          className={`${heightMap[size]} ${variantMap[variant]} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${displayValue}%` }}
          role="progressbar"
          tabIndex={0}
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={label ?? `${clamped}% complete`}
        />
      </div>
    </div>
  );
}
