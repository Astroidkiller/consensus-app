import type { DecisionStatus, ConfidenceLevel } from "@/lib/types"
import { cn } from "@/lib/utils"

interface StatusBadgeProps {
  status: DecisionStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = {
    open: {
      label: "Open",
      className: "bg-status-open/15 text-status-open border-status-open/30",
    },
    "in-review": {
      label: "In Review",
      className: "bg-status-review/15 text-status-review border-status-review/30",
    },
    finalized: {
      label: "Finalized",
      className: "bg-status-finalized/15 text-status-finalized border-status-finalized/30",
    },
  }

  const { label, className: statusClassName } = config[status]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        statusClassName,
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  )
}

interface ConfidenceBadgeProps {
  level: ConfidenceLevel
  className?: string
}

export function ConfidenceBadge({ level, className }: ConfidenceBadgeProps) {
  const config = {
    low: {
      label: "Low Confidence",
      className: "bg-status-low/15 text-status-low border-status-low/30",
    },
    medium: {
      label: "Medium Confidence",
      className: "bg-status-medium/15 text-status-medium border-status-medium/30",
    },
    high: {
      label: "High Confidence",
      className: "bg-status-high/15 text-status-high border-status-high/30",
    },
  }

  const { label, className: confidenceClassName } = config[level]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        confidenceClassName,
        className
      )}
    >
      {label}
    </span>
  )
}
