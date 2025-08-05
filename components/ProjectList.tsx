"use client"

import { useState, useEffect, useMemo } from "react"
import type { Project } from "@/lib/types"
import { ProjectCard } from "./ProjectCard"
import { SearchBar } from "./SearchBar"
import { DomainFilter } from "./DomainFilter"
import { ExportButton } from "./ExportButton"
import { DarkModeToggle } from "./DarkModeToggle"

interface ProjectListProps {
  projects: Project[]
}

export function ProjectList({ projects: initialProjects }: ProjectListProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDomain, setSelectedDomain] = useState("all")
  const [selectedProjectIds, setSelectedProjectIds] = useState<string[]>([])

  useEffect(() => {
    // Load selected projects from localStorage on mount
    const savedSelection = localStorage.getItem("selectedProjectIds")
    if (savedSelection) {
      setSelectedProjectIds(JSON.parse(savedSelection))
    }
  }, [])

  useEffect(() => {
    // Save selected projects to localStorage whenever it changes
    localStorage.setItem("selectedProjectIds", JSON.stringify(selectedProjectIds))
  }, [selectedProjectIds])

  const uniqueDomains = useMemo(() => {
    const domains = new Set<string>()
    initialProjects.forEach((project) => domains.add(project.domain))
    return Array.from(domains).sort()
  }, [initialProjects])

  const filteredProjects = useMemo(() => {
    return initialProjects.filter((project) => {
      const matchesSearch =
        (project.paperTitle ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (project.domain ?? "").toLowerCase().includes(searchTerm.toLowerCase())

      const matchesDomain = selectedDomain === "all" || project.domain === selectedDomain

      return matchesSearch && matchesDomain
    })
  }, [initialProjects, searchTerm, selectedDomain])

  const handleSelectProject = (id: string) => {
    setSelectedProjectIds((prevSelected) =>
      prevSelected.includes(id) ? prevSelected.filter((projectId) => projectId !== id) : [...prevSelected, id],
    )
  }

  const selectedProjectsData = useMemo(() => {
    return initialProjects.filter((project) => selectedProjectIds.includes(project.id))
  }, [initialProjects, selectedProjectIds])

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-foreground md:text-5xl lg:text-6xl">
        Research Project Showcase
      </h1>

      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
        {" "}
        {/* Increased gap and mb */}
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <DomainFilter domains={uniqueDomains} selectedDomain={selectedDomain} onDomainChange={setSelectedDomain} />
        <div className="flex gap-4">
          <ExportButton selectedProjects={selectedProjectsData} />
          <DarkModeToggle />
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <p className="text-center text-xl text-muted-foreground mt-10">
          {" "}
          {/* Increased font size */}
          No projects found matching your criteria.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {" "}
          {/* Increased gap */}
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isSelected={selectedProjectIds.includes(project.id)}
              onSelect={handleSelectProject}
            />
          ))}
        </div>
      )}
    </div>
  )
}
