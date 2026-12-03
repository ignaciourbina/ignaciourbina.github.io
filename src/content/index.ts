// Central content exports
// Edit the JSON files to update site copy without touching component code

import siteContent from './site.json'
import homeContent from './home.json'
import toolsContent from './tools.json'
import aboutContent from './about.json'
import researchContent from './research.json'
import teachingContent from './teaching.json'
import conferencesContent from './conferences.json'
import mathcampContent from './mathcamp.json'
import quiz11 from './quizzes/1-1-logic-and-sets.json'
import quiz12 from './quizzes/1-2-functions.json'
import quiz13 from './quizzes/1-3-limits-and-continuity.json'
import practiceContent from './practice.json'

export interface Presentation {
  slug: string
  title: string
  event: string
  date: string
  description: string
  pdfUrl?: string
}

// Posters live outside the React app, as standalone pages under public/, so a
// poster carries the URL it opens rather than a viewer route.
export interface Poster {
  slug: string
  title: string
  event: string
  date: string
  description: string
  url: string
}

export interface MathCampGraph {
  slug: string
  title: string
  expression: string
  description: string
}

export interface MathCampSlides {
  url: string
  pages: number
}

// A second PDF hanging off a unit: the companion note that carries the proofs
// the slides state but do not prove. Optional -- only unit 4 has one so far.
export interface MathCampCompanion {
  url: string
  pages: number
  title: string
  description: string
}

export interface QuizOption {
  id: string
  text: string
}

export interface QuizQuestion {
  id: number
  section: string
  slide: string
  type: 'single' | 'truefalse' | 'multi'
  prompt: string
  options: QuizOption[]
  answer: string[]
  explanation: string
  core: boolean
}

export interface MathCampQuiz {
  unitId: string
  version: string
  title: string
  subtitle: string
  intro: string
  questions: QuizQuestion[]
  sections: string[]
}

export interface MathCampUnit {
  id: string
  number: string
  title: string
  description: string
  slides: MathCampSlides
  companion?: MathCampCompanion
  note?: string
  graphs: MathCampGraph[]
}

// Teaching: the index lists every course taught as instructor of record, by
// institution; a course with a `to` link opens its own page. Math Camp has a
// dedicated page tree; the other course pages come from `courses`.
export interface TeachingListing {
  code?: string
  title: string
  level?: string
  terms: string
  to?: string
}

export interface TeachingSyllabus {
  term: string
  section: string
  url: string
  pages: number
}

export interface TeachingMaterials {
  title: string
  description: string
  liveDemoUrl: string
  liveDemoLabel: string
  repositoryUrl: string
  repositoryLabel: string
  contents: { label: string; description: string }[]
}

export interface TeachingReadings {
  books: { topic: string; title: string; author?: string; note?: string }[]
  online: { title: string; url: string; description: string }[]
}

// Courses taught in Chile have no course code, and their pages carry no
// description because the syllabi (in Spanish) would need translating.
export interface TeachingCourse {
  slug: string
  code?: string
  title: string
  institution: string
  level: string
  terms: string
  description?: string
  syllabi: TeachingSyllabus[]
  materials?: TeachingMaterials
  readings?: TeachingReadings
}

export const site = siteContent
export const home = homeContent
export const tools = toolsContent
export const about = aboutContent
export const research = researchContent
export const teaching = teachingContent as {
  page: { title: string }
  institutions: { name: string; courses: TeachingListing[] }[]
  courses: TeachingCourse[]
}
export const getTeachingCourse = (slug: string) => teaching.courses.find((c) => c.slug === slug)
export const conferences = conferencesContent as {
  page: typeof conferencesContent.page
  sections: typeof conferencesContent.sections
  presentations: Presentation[]
  posters: Poster[]
}
export const mathcamp = mathcampContent as {
  page: typeof mathcampContent.page
  note: typeof mathcampContent.note
  units: MathCampUnit[]
}

// Type exports for TypeScript support
export type SiteContent = typeof siteContent
export type HomeContent = typeof homeContent
export type ToolsContent = typeof toolsContent
export type AboutContent = typeof aboutContent
export type ResearchContent = typeof researchContent
export type TeachingContent = typeof teachingContent
export type ConferencesContent = typeof conferencesContent
export type MathCampContent = typeof mathcampContent

// Self-assessments, keyed by unit id. Sections are derived from the questions
// so the order on the results page always matches the order they are asked in.
const rawQuizzes = [quiz11, quiz12, quiz13]
export const mathcampQuizzes: Record<string, MathCampQuiz> = Object.fromEntries(
  rawQuizzes.map((quiz) => [
    quiz.unitId,
    {
      ...quiz,
      questions: quiz.questions as QuizQuestion[],
      sections: [...new Set(quiz.questions.map((q) => q.section))],
    },
  ])
)

export const getMathCampQuiz = (unitId: string): MathCampQuiz | undefined => mathcampQuizzes[unitId]

export interface PracticeStep {
  math: string
  note: string | null
}

export interface PracticeExercise {
  id: string
  prompt: string
  rule: string
  steps: PracticeStep[]
}

export interface MathCampPracticeSet {
  title: string
  source: string
  description: string
  exercises: PracticeExercise[]
}

export const mathcampPractice: Record<string, MathCampPracticeSet> = practiceContent as Record<
  string,
  MathCampPracticeSet
>

export const getMathCampPractice = (unitId: string): MathCampPracticeSet | undefined =>
  mathcampPractice[unitId]

// Helper to find a math camp unit by its id
export const getMathCampUnit = (unitId: string) => mathcamp.units.find((unit) => unit.id === unitId)

// Helper to find a graph within a unit, returning the unit alongside it
export const getMathCampGraph = (unitId: string, slug: string) => {
  const unit = getMathCampUnit(unitId)
  const graph = unit?.graphs.find((g) => g.slug === slug)
  return unit && graph ? { unit, graph } : undefined
}

// Helper to get a tool by ID
export const getToolById = (id: string) => {
  const allTools = [...toolsContent.tools.research, ...toolsContent.tools.teaching]
  return allTools.find((tool) => tool.id === id)
}

// Helper to get featured tools
export const getFeaturedTools = () => toolsContent.tools.featured

// Helper to get all research tools
export const getResearchTools = () => toolsContent.tools.research

// Helper to get all teaching tools
export const getTeachingTools = () => toolsContent.tools.teaching
