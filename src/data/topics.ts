export type TopicId =
  | 'exam-overview'
  | 'fundamentals'
  | 'prompting-tools'
  | 'model-context'
  | 'deployment'
  | 'evals-security'
  | 'claude-code'

export interface Topic {
  id: TopicId
  label: string
  shortLabel: string
}

export const TOPICS: Topic[] = [
  {
    id: 'exam-overview',
    label: 'Exam overview & weights',
    shortLabel: 'Exam blueprint',
  },
  {
    id: 'fundamentals',
    label: 'API fundamentals & models',
    shortLabel: 'Fundamentals',
  },
  {
    id: 'prompting-tools',
    label: 'Prompting, agents & tool use',
    shortLabel: 'Prompting & tools',
  },
  {
    id: 'model-context',
    label: 'Model selection & context',
    shortLabel: 'Context',
  },
  {
    id: 'deployment',
    label: 'Deployment & accelerators',
    shortLabel: 'Deployment',
  },
  {
    id: 'evals-security',
    label: 'Evals, production & security',
    shortLabel: 'Evals & security',
  },
  {
    id: 'claude-code',
    label: 'Claude Code, Skills & MCP',
    shortLabel: 'Claude Code',
  },
]

export const topicById = Object.fromEntries(
  TOPICS.map((topic) => [topic.id, topic]),
) as Record<TopicId, Topic>