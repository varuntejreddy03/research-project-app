import { ProjectList } from "@/components/ProjectList"
import type { Project } from "@/lib/types"
import fs from "fs/promises"
import path from "path"

async function getProjects(): Promise<Project[]> {
  try {
    const filePath = path.join(process.cwd(), "data", "projects.json")
    const jsonData = await fs.readFile(filePath, "utf-8")
    const rawProjects: any[] = JSON.parse(jsonData)

    // Map raw JSON data to the Project interface
    const projects: Project[] = rawProjects.map((raw) => ({
      id: raw.slno.toString(), // Convert slno to string for id
      domain: raw.Domain,
      shortName: raw["Short Name"],
      paperTitle: raw["Paper Title"],
      paperDescription: raw["Paper Description"],
      learningOutcomes: raw["Learning outcomes"],
      mentorName: raw.Mentor,
      researchPaperLink: raw["Research Paper Link"],
      githubCodeLink: raw["Github/Code link"],
      slideDeck: raw["Slide Deck"],
      additionalComments: raw["Additional Comments"],
    }))

    return projects
  } catch (error) {
    console.error("Error reading projects data:", error)
    return [] // Return empty array on error
  }
}

export default async function Home() {
  const projects = await getProjects()

  return <ProjectList projects={projects} />
}
