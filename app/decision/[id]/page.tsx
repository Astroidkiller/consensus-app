"use client"

import { useEffect, useMemo, useState } from "react"
import { Navigation } from "@/components/navigation"
import { DecisionCard } from "@/components/decision-card"
import { EmptyState } from "@/components/empty-state"
import { CreateDecisionModal } from "@/components/create-decision-modal"
import { addDecision, getDecisions } from "@/lib/data"
import type { Decision, DecisionStatus } from "@/lib/types"

export default function DashboardPage() {
  const [decisions, setDecisions] = useState<Decision[]>([])
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [filterStatus, setFilterStatus] = useState<DecisionStatus | "all">("all")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      try {
        const data = await getDecisions()
        setDecisions(data)
      } catch (e: any) {
        alert(e?.message || "Failed to load decisions")
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  const filteredDecisions = useMemo(() => {
    return filterStatus === "all"
      ? decisions
      : decisions.filter((d) => d.status === filterStatus)
  }, [decisions, filterStatus])

  const handleCreateDecision = async (data: { title: string; description: string }) => {
    try {
      const newDecision = await addDecision(data)
      setDecisions((prev) => [newDecision, ...prev])
      setIsCreateModalOpen(false)
    } catch (e: any) {
      alert(e?.message || "Failed to create decision in Supabase")
    }
  }

  const statusCounts = {
    all: decisions.length,
    open: decisions.filter((d) => d.status === "open").length,
    "in-review": decisions.filter((d) => d.status === "in-review").length,
    finalized: decisions.filter((d) => d.status === "finalized").length,
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation onCreateClick={() => setIsCreateModalOpen(true)} />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          <h1 className="mb-1 text-2xl font-semibold text-foreground">Decisions</h1>
          <p className="text-sm text-muted-foreground">
            Track and manage your team decisions in one place.
          </p>
        </div>

        <div className="mb-6 flex items-center gap-1 rounded-lg border border-border bg-card p-1">
          {(["all", "open", "in-review", "finalized"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                filterStatus === status
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span className="capitalize">{status === "in-review" ? "In Review" : status}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-xs ${
                  filterStatus === status
                    ? "bg-muted text-foreground"
                    : "bg-muted/50 text-muted-foreground"
                }`}
              >
                {statusCounts[status]}
              </span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-sm text-muted-foreground">Loading…</div>
        ) : filteredDecisions.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDecisions.map((decision) => (
              <DecisionCard key={decision.id} decision={decision} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No decisions yet"
            description="Create your first decision to start collecting team inputs and reach consensus."
            actionLabel="Create Decision"
            onAction={() => setIsCreateModalOpen(true)}
          />
        )}
      </main>

      <CreateDecisionModal
        open={isCreateModalOpen}
        onOpenChange={setIsCreateModalOpen}
        onSubmit={handleCreateDecision}
      />
    </div>
  )
}
