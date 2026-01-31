import Link from "next/link"
import type { Decision } from "@/lib/types"
import { StatusBadge } from "@/components/status-badge"
import { Card, CardContent } from "@/components/ui/card"
import { formatDistanceToNow } from "date-fns"

interface DecisionCardProps {
  decision: Decision
}

export function DecisionCard({ decision }: DecisionCardProps) {
  return (
    <Link href={`/decision/${decision.id}`}>
      <Card className="group cursor-pointer transition-all hover:border-border/80 hover:bg-card/80">
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex items-center gap-2">
                <StatusBadge status={decision.status} />
              </div>
              <h3 className="mb-1.5 truncate text-base font-semibold text-foreground group-hover:text-accent">
                {decision.title}
              </h3>
              <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {decision.description}
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
            <span>Created {formatDistanceToNow(decision.createdAt, { addSuffix: true })}</span>
            {decision.inputs.length > 0 && (
              <span className="flex items-center gap-1">
                <span className="h-1 w-1 rounded-full bg-muted-foreground" />
                {decision.inputs.length} input{decision.inputs.length !== 1 ? "s" : ""}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
