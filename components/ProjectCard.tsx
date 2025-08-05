"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Project } from "@/lib/types"
import { ProjectModal } from "./ProjectModal"
import { FileText, Code, MessageSquare, NotebookPen, Check, Book, User } from "lucide-react"

interface ProjectCardProps {
  project: Project
  isSelected: boolean
  onSelect: (id: string) => void
}

export function ProjectCard({ project, isSelected, onSelect }: ProjectCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalType, setModalType] = useState<"aiPrompt" | "notes">("aiPrompt")
  const [modalTitle, setModalTitle] = useState("")
  const [modalContent, setModalContent] = useState("")

  const handleOpenModal = (type: "aiPrompt" | "notes") => {
    setModalType(type)
    if (type === "aiPrompt") {
      setModalTitle("AI Prompt for " + project.shortName)
      setModalContent(project.paperDescription)
    } else {
      setModalTitle("Notes for " + project.shortName)
      setModalContent("")
    }
    setIsModalOpen(true)
  }

  return (
    <>
      <Card
        className={`flex flex-col h-full transition-all duration-200 ease-in-out p-4 ${
          isSelected
            ? "border-2 border-blue-500 shadow-lg"
            : "border shadow-md hover:shadow-xl" /* Stronger hover shadow */
        }`}
      >
        <CardHeader className="pb-3 px-2 pt-2">
          <div className="flex items-start justify-between gap-2 mb-2">
            <CardTitle className="text-xl font-extrabold leading-tight text-foreground">{project.shortName}</CardTitle>
            <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200 whitespace-nowrap">
              <Book className="mr-1 h-3 w-3" />
              {project.domain}
            </span>
          </div>
          <p className="text-lg font-semibold text-foreground line-clamp-2 leading-snug">{project.paperTitle}</p>
        </CardHeader>
        <CardContent className="flex-grow text-base text-muted-foreground px-2 py-2">
          <div className="flex items-center mt-2">
            <User className="mr-2 h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{project.mentorName}</span>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2 pt-4 px-2 pb-2">
          <div className="grid grid-cols-2 gap-2 w-full">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.open(project.researchPaperLink, "_blank")}
              className="justify-start text-base"
            >
              <FileText className="mr-2 h-4 w-4" />
              Paper
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.open(project.githubCodeLink, "_blank")}
              className="justify-start text-base"
            >
              <Code className="mr-2 h-4 w-4" />
              Code
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2 w-full">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleOpenModal("aiPrompt")}
              className="justify-start text-base"
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              AI Prompt
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleOpenModal("notes")}
              className="justify-start text-base"
            >
              <NotebookPen className="mr-2 h-4 w-4" />
              Take Notes
            </Button>
          </div>
          <Button
            className="w-full mt-3 text-base"
            variant={isSelected ? "default" : "secondary"}
            onClick={() => onSelect(project.id)}
            size="lg"
          >
            {isSelected ? (
              <>
                <Check className="mr-2 h-4 w-4" /> Selected
              </>
            ) : (
              "Select"
            )}
          </Button>
        </CardFooter>
      </Card>

      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        type={modalType}
        title={modalTitle}
        content={modalContent}
        projectId={project.id}
      />
    </>
  )
}
