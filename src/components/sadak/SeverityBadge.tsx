import type { SeverityLevel } from "@/types/accident";
import { cn } from "@/lib/utils";

const severityConfig: Record<
  SeverityLevel,
  { label: string; className: string; dot: string }
> = {
  minor: {
    label: "Minor",
    className: "severity-minor",
    dot: "bg-green-500",
  },
  moderate: {
    label: "Moderate",
    className: "severity-moderate",
    dot: "bg-yellow-500",
  },
  severe: {
    label: "Severe",
    className: "severity-severe",
    dot: "bg-orange-500",
  },
  critical: {
    label: "Critical",
    className: "severity-critical",
    dot: "bg-red-500",
  },
};

interface SeverityBadgeProps {
  severity: SeverityLevel;
  size?: "sm" | "md";
}

export default function SeverityBadge({ severity, size = "sm" }: SeverityBadgeProps) {
  const config = severityConfig[severity];
  return (
    <span
      className={cn(
        "status-pill",
        config.className,
        size === "sm" ? "text-xs" : "text-sm px-4 py-1.5"
      )}
    >
      <span
        className={cn(
          "rounded-full",
          config.dot,
          size === "sm" ? "h-1.5 w-1.5" : "h-2 w-2"
        )}
      />
      {config.label}
    </span>
  );
}
