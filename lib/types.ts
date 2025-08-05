export interface Project {
  id: string // Will map from 'slno'
  domain: string // Maps from 'Domain'
  shortName: string // Maps from 'Short Name'
  paperTitle: string // Maps from 'Paper Title'
  paperDescription: string // Maps from 'Paper Description'
  learningOutcomes?: string // Maps from 'Learning outcomes', optional
  mentorName: string // Maps from 'Mentor'
  researchPaperLink: string // Maps from 'Research Paper Link'
  githubCodeLink: string // Maps from 'Github/Code link'
  slideDeck?: string | null // Maps from 'Slide Deck', optional
  additionalComments?: string | null // Maps from 'Additional Comments', optional
}
