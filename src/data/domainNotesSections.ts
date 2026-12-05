import type { ExamDomainId } from '@/data/examDomains'

/** Primary study-notes section to open for each exam domain */
export const NOTES_SECTION_BY_DOMAIN: Record<ExamDomainId, string> = {
  'agents-workflows': 'production-prompting',
  'applications-integration': 'accelerators-deployment',
  'claude-code': 'skills-mcp',
  'evals-debugging': 'production-evals',
  'model-selection': 'model-selection-context',
  'prompt-context': 'production-prompting',
  'security-safety': 'defense-checklist',
  'tools-mcps': 'skills-mcp',
}