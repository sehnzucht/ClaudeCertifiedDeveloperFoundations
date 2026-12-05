import notesMarkdown from '@/content/notes.md?raw'
import type { TopicId } from '@/data/topics'

export interface NoteSection {
  content: string
  id: string
  title: string
  topicId: TopicId
}

interface SectionBoundary {
  id: string
  pattern: RegExp
  title: string
  topicId: TopicId
}

const BOUNDARIES: SectionBoundary[] = [
  {
    id: 'exam-blueprint',
    pattern: /^# claude code certificate/m,
    title: 'Exam blueprint & domain weights',
    topicId: 'exam-overview',
  },
  {
    id: 'foundations',
    pattern: /^claude code certificate\s+\*\*\(CCDV-F\)\*\*/m,
    title: 'CCDV-F foundations: prompts, API & models',
    topicId: 'fundamentals',
  },
  {
    id: 'production-prompting',
    pattern: /^# \*\*Production-Grade Prompting/m,
    title: 'Production-grade prompting, agents & tool-use',
    topicId: 'prompting-tools',
  },
  {
    id: 'model-selection-context',
    pattern: /^# Model selection and keeping multi-turn sessions in budget/m,
    title: 'Model selection & session context',
    topicId: 'model-context',
  },
  {
    id: 'accelerators-deployment',
    pattern: /^## Accelerators: package work for reuse/m,
    title: 'Accelerators, lifecycle, platforms & trust boundaries',
    topicId: 'deployment',
  },
  {
    id: 'key-takeaways',
    pattern: /^# \*\*Key takeaways\*\*/m,
    title: 'Key takeaways & the three defects exercise',
    topicId: 'deployment',
  },
  {
    id: 'production-evals',
    pattern: /^\*\*Production Engineering, Evals & Security\*\*/m,
    title: 'Production engineering, evals & security',
    topicId: 'evals-security',
  },
  {
    id: 'production-evals-deep',
    pattern: /^## Defining “done”: evals and a calibrated judge/m,
    title: 'Evals, testing, tracing & production operations',
    topicId: 'evals-security',
  },
  {
    id: 'defense-checklist',
    pattern: /^# \*\*The defense checklist you can keep open while you build\*\*/m,
    title: 'Defense checklist & permission modes',
    topicId: 'evals-security',
  },
  {
    id: 'skills-mcp',
    pattern: /^## Skills, commands, and plugins/m,
    title: 'Skills, commands, plugins & MCP',
    topicId: 'claude-code',
  },
  {
    id: 'auth-checklist',
    pattern: /^# \*\*The authentication and integration checklist\*\*/m,
    title: 'Authentication, integration & exam takeaways',
    topicId: 'claude-code',
  },
  {
    id: 'resources',
    pattern: /^\*Practice set of questions for the exam:\*/m,
    title: 'Practice resources & related links',
    topicId: 'exam-overview',
  },
]

function findMarkerIndex(source: string, pattern: RegExp): number {
  const match = pattern.exec(source)
  if (!match || match.index === undefined) {
    throw new Error(`Notes marker not found: ${pattern}`)
  }
  return match.index
}

export function buildNoteSections(markdown: string = notesMarkdown): NoteSection[] {
  const positions = BOUNDARIES.map((boundary) => ({
    ...boundary,
    start: findMarkerIndex(markdown, boundary.pattern),
  })).sort((left, right) => left.start - right.start)

  const sections: NoteSection[] = []

  for (let index = 0; index < positions.length; index += 1) {
    const current = positions[index]
    const end =
      index + 1 < positions.length ? positions[index + 1].start : markdown.length
    sections.push({
      content: markdown.slice(current.start, end).trim(),
      id: current.id,
      title: current.title,
      topicId: current.topicId,
    })
  }

  const foundationsSplit = markdown.match(/^---\s*\n\s*claude code certificate/m)
  if (foundationsSplit && foundationsSplit.index !== undefined) {
    const examSection = sections.find((section) => section.id === 'exam-blueprint')
    if (examSection) {
      examSection.content = markdown.slice(0, foundationsSplit.index).trim()
    }
  }

  return sections
}

export const noteSections = buildNoteSections()

export function getNoteSection(id: string): NoteSection | undefined {
  return noteSections.find((section) => section.id === id)
}

export function getFirstSectionId(): string {
  return noteSections[0]?.id ?? 'exam-blueprint'
}