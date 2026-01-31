import type { FinalDecision } from "@/lib/types"
import { ConfidenceBadge } from "@/components/status-badge"
import { CheckCircle2, ArrowRight } from "lucide-react"

interface FinalDecisionCardProps {
  decision?: FinalDecision
}

export function FinalDecisionCard({ decision }: FinalDecisionCardProps) {
  if (!decision) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-card/50 p-6 text-center">
        <div className="mb-3 flex justify-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
            <CheckCircle2 className="h-5 w-5 text-muted-foreground" />
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          This decision has not been finalized yet.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-status-finalized/30 bg-status-finalized/5 p-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-status-finalized" />
          <span className="text-sm font-medium text-status-finalized">Final Decision</span>
        </div>
        <ConfidenceBadge level={decision.confidence} />
      </div>

      <h3 className="mb-3 text-lg font-semibold text-foreground">{decision.text}</h3>

      <div className="mb-4">
        <h4 className="mb-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Rationale
        </h4>
        <p className="text-sm leading-relaxed text-foreground/90">{decision.rationale}</p>
      </div>

      {decision.nextSteps.length > 0 && (
        <div>
          <h4 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Next Steps
          </h4>
          <ul className="space-y-2">
            {decision.nextSteps.map((step, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-foreground/90">
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-status-finalized" />
                {step}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
