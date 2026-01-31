"use client"

import React from "react"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { InputType } from "@/lib/types"
import { ThumbsUp, ThumbsDown, StickyNote } from "lucide-react"
import { cn } from "@/lib/utils"

interface AddInputModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: { type: InputType; text: string }) => void
}

const inputTypes: { type: InputType; icon: React.ElementType; label: string; description: string }[] = [
  { type: "pro", icon: ThumbsUp, label: "Pro", description: "Supporting argument" },
  { type: "con", icon: ThumbsDown, label: "Con", description: "Opposing argument" },
  { type: "note", icon: StickyNote, label: "Note", description: "General observation" },
]

export function AddInputModal({ open, onOpenChange, onSubmit }: AddInputModalProps) {
  const [selectedType, setSelectedType] = useState<InputType>("note")
  const [text, setText] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 500))
    onSubmit({ type: selectedType, text: text.trim() })
    setText("")
    setSelectedType("note")
    setIsSubmitting(false)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add Input</DialogTitle>
            <DialogDescription>
              Share your perspective to help the team make a better decision.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label>Input Type</Label>
              <div className="grid grid-cols-3 gap-2">
                {inputTypes.map(({ type, icon: Icon, label, description }) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={cn(
                      "flex flex-col items-center gap-1.5 rounded-lg border p-3 transition-colors",
                      selectedType === type
                        ? "border-accent bg-accent/10 text-accent"
                        : "border-border bg-card text-muted-foreground hover:border-border/80 hover:text-foreground"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="input-text">Your Input</Label>
              <Textarea
                id="input-text"
                placeholder="Share your thoughts..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={4}
                className="resize-none"
                required
                autoFocus
              />
            </div>
          </div>
          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={!text.trim() || isSubmitting}>
              {isSubmitting ? "Adding..." : "Add Input"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
