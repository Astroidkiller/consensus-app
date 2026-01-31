import type { ActivityEvent } from "@/lib/types"
import { format } from "date-fns"

interface ActivityTimelineProps {
  events: ActivityEvent[]
}

export function ActivityTimeline({ events }: ActivityTimelineProps) {
  if (events.length === 0) {
    return (
      <p className="py-4 text-center text-sm text-muted-foreground">No activity yet.</p>
    )
  }

  const sortedEvents = [...events].sort(
    (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
  )

  return (
    <div className="relative space-y-0">
      {/* Timeline line */}
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />

      {sortedEvents.map((event, index) => (
        <div key={event.id} className="relative flex gap-4 pb-6 last:pb-0">
          {/* Timeline dot */}
          <div className="relative z-10 mt-1.5 h-[15px] w-[15px] shrink-0 rounded-full border-2 border-border bg-card" />

          {/* Content */}
          <div className="flex-1 pt-0.5">
            <p className="text-sm text-foreground">
              <span className="font-medium">{event.action}</span>
            </p>
            <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
              <span>{event.user}</span>
              <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
              <span>{format(event.timestamp, "MMM d, yyyy 'at' h:mm a")}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
