import React from "react"
import type { TeamInput, InputType } from "@/lib/types"
import { ThumbsUp, ThumbsDown, StickyNote } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { cn } from "@/lib/utils"

interface TeamInputCardProps {
  input: TeamInput
}

const inputTypeConfig: Record<
  InputType,
  { icon: React.ElementType; label: string; className: string }
> = {
  pro: {
    icon: ThumbsUp,
    label: "Pro",
    className: "bg-status-finalized/10 text-status-finalized border-status-finalized/20",
  },
  con: {
    icon: ThumbsDown,
    label: "Con",
    className: "bg-status-low/10 text-status-low border-status-low/20",
  },
  note: {
    icon: StickyNote,
    label: "Note",
    className: "bg-status-review/10 text-status-review border-status-review/20",
  },
}

export function TeamInputCard({ input }: TeamInputCardProps) {
  const config = inputTypeConfig[input.type]
  const Icon = config.icon

  return (
    <div className="rounded-lg border border-border bg-card p-4 transition-colors hover:border-border/80">
      <div className="mb-3 flex items-center gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium",
            config.className
          )}
        >
          <Icon className="h-3 w-3" />
          {config.label}
        </span>
      </div>
      <p className="mb-3 text-sm leading-relaxed text-foreground">{input.text}</p>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="font-medium">{input.author}</span>
        <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
        <span>{formatDistanceToNow(input.timestamp, { addSuffix: true })}</span>
      </div>
    </div>
  )
}
