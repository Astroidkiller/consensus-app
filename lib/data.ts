// lib/data.ts
import type { Decision, DecisionStatus, InputType, TeamInput, ActivityEvent } from "@/lib/types"

const KEY = "consensus:decisions"

function safeParse<T>(value: string | null, fallback: T): T {
  try {
    return value ? (JSON.parse(value) as T) : fallback
  } catch {
    return fallback
  }
}

export function getDecisions(): Decision[] {
  const raw = safeParse<any[]>(typeof window !== "undefined" ? localStorage.getItem(KEY) : null, [])
  // Convert date strings back to Date objects
  return raw.map((d) => ({
    ...d,
    createdAt: new Date(d.createdAt),
    inputs: (d.inputs ?? []).map((i: any) => ({ ...i, timestamp: new Date(i.timestamp) })),
    activity: (d.activity ?? []).map((a: any) => ({ ...a, timestamp: new Date(a.timestamp) })),
  }))
}

export function saveDecisions(decisions: Decision[]) {
  localStorage.setItem(KEY, JSON.stringify(decisions))
}

export function addDecision(data: { title: string; description: string }) {
  const decisions = getDecisions()
  const now = new Date()

  const newDecision: Decision = {
    id: String(Date.now()),
    title: data.title,
    description: data.description,
    status: "open",
    createdAt: now,
    inputs: [],
    activity: [
      {
        id: String(Date.now()) + "-activity",
        action: "Decision created",
        user: "You",
        timestamp: now,
      },
    ],
    // If your type expects finalDecision:
    finalDecision: null as any, // remove if your type doesn't have this
  }

  const updated = [newDecision, ...decisions]
  saveDecisions(updated)
  return newDecision
}

export function getDecisionById(id?: string) {
  if (!id) return undefined
  return getDecisions().find((d) => d.id === id)
}

export function addInputToDecision(
  id: string,
  input: { type: InputType; text: string }
) {
  const decisions = getDecisions()
  const idx = decisions.findIndex((d) => d.id === id)
  if (idx === -1) return

  const now = new Date()

  const newInput: TeamInput = {
    id: String(Date.now()),
    type: input.type,
    text: input.text,
    author: "You",
    timestamp: now,
  }

  const newActivity: ActivityEvent = {
    id: String(Date.now()) + "-activity",
    action: "Input added",
    user: "You",
    timestamp: now,
  }

  const d = decisions[idx]
  decisions[idx] = {
    ...d,
    inputs: [...(d.inputs ?? []), newInput],
    activity: [...(d.activity ?? []), newActivity],
  }

  saveDecisions(decisions)
}
