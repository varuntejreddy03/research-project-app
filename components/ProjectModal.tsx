"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogOverlay, // Import DialogOverlay
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

interface ProjectModalProps {
  isOpen: boolean
  onClose: () => void
  type: "aiPrompt" | "notes"
  title: string
  content: string // For AI prompt: paper description; For notes: initial notes
  projectId: string // To save notes to localStorage
}

export function ProjectModal({ isOpen, onClose, type, title, content, projectId }: ProjectModalProps) {
  const [textareaValue, setTextareaValue] = useState("")

  useEffect(() => {
    if (type === "aiPrompt") {
      setTextareaValue("Enhance this project idea for real-world impact using latest AI trends.")
    } else if (type === "notes") {
      const savedNotes = localStorage.getItem(`notes-${projectId}`)
      setTextareaValue(savedNotes || "")
    }
  }, [isOpen, type, projectId])

  const handleSaveNotes = () => {
    localStorage.setItem(`notes-${projectId}`, textareaValue)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      {/* Explicitly add DialogOverlay for the dimmed background */}
      <DialogOverlay className="bg-black/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
      <DialogContent className="sm:max-w-[500px] md:max-w-[750px] lg:max-w-[950px] p-8">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-3xl font-bold text-foreground">{title}</DialogTitle>
          <DialogDescription className="text-lg leading-relaxed text-muted-foreground mt-3">
            {type === "aiPrompt" ? content : "Type your personal notes here."}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Textarea
            value={textareaValue}
            onChange={(e) => setTextareaValue(e.target.value)}
            rows={type === "aiPrompt" ? 12 : 15}
            className="min-h-[250px] text-base p-4 leading-relaxed bg-input text-foreground border-border focus:ring-ring focus:border-ring"
            placeholder={type === "aiPrompt" ? "Your AI prompt goes here..." : "Start typing your notes..."}
          />
        </div>
        <DialogFooter className="mt-6 flex justify-end gap-3">
          {type === "notes" && (
            <Button type="button" onClick={handleSaveNotes} size="lg">
              Save Notes
            </Button>
          )}
          <Button type="button" variant="outline" onClick={onClose} size="lg">
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
