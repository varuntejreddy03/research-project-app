"use client"

import { Button } from "@/components/ui/button"
import type { Project } from "@/lib/types"
import { jsPDF } from "jspdf"

interface ExportButtonProps {
  selectedProjects: Project[]
}

export function ExportButton({ selectedProjects }: ExportButtonProps) {
  const handleExport = (format: "pdf" | "text") => {
    if (selectedProjects.length === 0) {
      alert("Please select at least one project to export.")
      return
    }

    let content = "Selected Research Projects Summary:\n\n"
    selectedProjects.forEach((project, index) => {
      content += `Project ${index + 1}:\n`
      content += `  Short Name: ${project.shortName}\n`
      content += `  Domain: ${project.domain}\n`
      content += `  Paper Title: ${project.paperTitle}\n`
      content += `  Mentor: ${project.mentorName}\n`
      content += `  Research Paper: ${project.researchPaperLink}\n`
      content += `  GitHub/Code: ${project.githubCodeLink}\n`
      content += `  Description: ${project.paperDescription}\n` // Use paperDescription
      if (project.learningOutcomes) {
        // Include learning outcomes if available
        content += `  Learning Outcomes: ${project.learningOutcomes}\n`
      }
      const notes = localStorage.getItem(`notes-${project.id}`)
      if (notes) {
        content += `  Personal Notes: ${notes}\n`
      }
      content += "\n"
    })

    if (format === "text") {
      const blob = new Blob([content], { type: "text/plain" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "selected_projects_summary.txt"
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } else if (format === "pdf") {
      const doc = new jsPDF()
      const lines = doc.splitTextToSize(content, 180) // Max width 180mm
      doc.text(lines, 10, 10)
      doc.save("selected_projects_summary.pdf")
    }
  }

  return (
    <div className="flex gap-2">
      <Button variant="outline" onClick={() => handleExport("text")} disabled={selectedProjects.length === 0} size="lg">
        {" "}
        {/* Made buttons larger */}
        Export Text
      </Button>
    </div>
  )
}
