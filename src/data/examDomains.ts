export type ExamDomainId =
  | 'applications-integration'
  | 'model-selection'
  | 'agents-workflows'
  | 'prompt-context'
  | 'tools-mcps'
  | 'security-safety'
  | 'claude-code'
  | 'evals-debugging'

export interface ExamDomain {
  focus: string
  id: ExamDomainId
  label: string
  questionCount: number
  shortLabel: string
  weightPercent: number
}

const TOTAL_QUESTIONS = 300

function allocateQuestions(weightPercent: number): number {
  return Math.round((TOTAL_QUESTIONS * weightPercent) / 100)
}

const DOMAIN_DEFINITIONS = [
  {
    id: 'applications-integration',
    label: 'Applications and Integration',
    shortLabel: 'Apps & integration',
    weightPercent: 33.1,
    focus:
      'API integration, requirements, streaming, batches, caching, errors, and deployment decisions',
  },
  {
    id: 'model-selection',
    label: 'Model Selection and Optimization',
    shortLabel: 'Model selection',
    weightPercent: 16.8,
    focus: 'Choosing a model and balancing quality, cost, latency, and context limits',
  },
  {
    id: 'agents-workflows',
    label: 'Agents and Workflows',
    shortLabel: 'Agents',
    weightPercent: 14.7,
    focus: 'Agent loops, tools, subagents, memory, and agent vs fixed workflow',
  },
  {
    id: 'prompt-context',
    label: 'Prompt and Context Engineering',
    shortLabel: 'Prompt & context',
    weightPercent: 11.0,
    focus:
      'Prompt structure, examples, context management, structured output, defensive parsing',
  },
  {
    id: 'tools-mcps',
    label: 'Tools and MCPs',
    shortLabel: 'Tools & MCP',
    weightPercent: 10.6,
    focus: 'Tool calls, tool errors, MCP servers, tools vs Skills vs MCP',
  },
  {
    id: 'security-safety',
    label: 'Security and Safety',
    shortLabel: 'Security',
    weightPercent: 8.1,
    focus: 'Prompt injection, untrusted content, permissions, secrets, guardrails',
  },
  {
    id: 'claude-code',
    label: 'Claude Code',
    shortLabel: 'Claude Code',
    weightPercent: 3.1,
    focus: 'Rules, Skills, agents, memory, commands, settings, session features',
  },
  {
    id: 'evals-debugging',
    label: 'Evals, Testing, and Debugging',
    shortLabel: 'Evals & debug',
    weightPercent: 2.6,
    focus: 'Testing behavior, evaluating quality, troubleshooting',
  },
] as const satisfies readonly Omit<ExamDomain, 'questionCount'>[]

export const EXAM_DOMAINS: ExamDomain[] = DOMAIN_DEFINITIONS.map((domain) => ({
  ...domain,
  questionCount: allocateQuestions(domain.weightPercent),
}))

const countSum = EXAM_DOMAINS.reduce(
  (sum, domain) => sum + domain.questionCount,
  0,
)

if (countSum !== TOTAL_QUESTIONS) {
  const apps = EXAM_DOMAINS.find(
    (domain) => domain.id === 'applications-integration',
  )
  if (apps) {
    apps.questionCount += TOTAL_QUESTIONS - countSum
  }
}

export const examDomainById = Object.fromEntries(
  EXAM_DOMAINS.map((domain) => [domain.id, domain]),
) as Record<ExamDomainId, ExamDomain>

export const TOTAL_MCQ_COUNT = TOTAL_QUESTIONS