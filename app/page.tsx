import { ProjectList } from "@/components/ProjectList"
import type { Project } from "@/lib/types"
import Papa from "papaparse" // Import papaparse

const CSV_URL =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/KMCE%20PS%283-1%20Sem%29%202025%20-%20Research%20Paper%20-%203-1%20Papers%28KMCE%29%20-D5IOMqBxSLMhzB9ijVHeTwzJMICzKv.csv"

async function getProjects(): Promise<Project[]> {
  try {
    const response = await fetch(CSV_URL)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const csvText = await response.text()

    return new Promise((resolve, reject) => {
      Papa.parse(csvText, {
        header: true, // Treat the first row as headers
        skipEmptyLines: true,
        complete: (results) => {
          const rawProjects: any[] = results.data

          const projects: Project[] = rawProjects.map((raw) => ({
            id: raw.slno ? raw.slno.toString() : Math.random().toString(), // Ensure ID is a string, fallback if missing
            domain: raw.Domain || "N/A", // Fallback for missing domain
            shortName: raw["Short Name"] || "N/A", // Fallback for missing short name
            paperTitle: raw["Paper Title"] || "No Title", // Fallback for missing paper title
            paperDescription: raw["Paper Description"] || "No description available.", // Fallback
            learningOutcomes: raw["Learning outcomes"] || undefined, // Optional field
            mentorName: raw.Mentor || "Unknown Mentor", // Fallback
            researchPaperLink: raw["Research Paper Link"] || "#", // Fallback
            githubCodeLink: raw["Github/Code link"] || "#", // Fallback
            slideDeck: raw["Slide Deck"] || null, // Optional, can be null
            additionalComments: raw["Additional Comments"] || null, // Optional, can be null
          }))
          resolve(projects)
        },
        error: (error) => {
          console.error("Error parsing CSV:", error)
          reject([])
        },
      })
    })
  } catch (error) {
    console.error("Error fetching or parsing projects data:", error)
    return [] // Return empty array on error
  }
}

export default async function Home() {
  const projects = await getProjects()

  return <ProjectList projects={projects} />
}
