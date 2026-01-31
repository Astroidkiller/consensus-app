export type DecisionStatus = "open" | "in-review" | "finalized"

export type InputType = "pro" | "con" | "note"

export type ConfidenceLevel = "low" | "medium" | "high"

export interface TeamInput {
  id: string
  type: InputType
  text: string
  author: string
  timestamp: Date
}

export interface FinalDecision {
  text: string
  rationale: string
  nextSteps: string[]
  confidence: ConfidenceLevel
}

export interface ActivityEvent {
  id: string
  action: string
  user: string
  timestamp: Date
}

export interface Decision {
  id: string
  title: string
  description: string
  status: DecisionStatus
  createdAt: Date
  inputs: TeamInput[]
  finalDecision?: FinalDecision
  activity: ActivityEvent[]
}
