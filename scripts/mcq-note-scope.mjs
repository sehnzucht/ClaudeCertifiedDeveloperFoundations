/**
 * CCDV-F scope gate: questions must align with src/content/notes.md sections
 * and official exam domain focus (no generic infra/ML trivia outside notes).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const NOTES_PATH = path.join(__dirname, '../src/content/notes.md')

const SECTION_BOUNDARIES = [
  { id: 'exam-blueprint', pattern: /^# claude code certificate/m },
  { id: 'foundations', pattern: /^claude code certificate\s+\*\*\(CCDV-F\)\*\*/m },
  { id: 'production-prompting', pattern: /^# \*\*Production-Grade Prompting/m },
  { id: 'model-selection-context', pattern: /^# Model selection and keeping multi-turn sessions in budget/m },
  { id: 'accelerators-deployment', pattern: /^## Accelerators: package work for reuse/m },
  { id: 'key-takeaways', pattern: /^# \*\*Key takeaways\*\*/m },
  { id: 'production-evals', pattern: /^\*\*Production Engineering, Evals & Security\*\*/m },
  { id: 'production-evals-deep', pattern: /^## Defining “done”: evals and a calibrated judge/m },
  { id: 'defense-checklist', pattern: /^# \*\*The defense checklist you can keep open while you build\*\*/m },
  { id: 'skills-mcp', pattern: /^## Skills, commands, and plugins/m },
  { id: 'auth-checklist', pattern: /^# \*\*The authentication and integration checklist\*\*/m },
  { id: 'resources', pattern: /^\*Practice set of questions for the exam:\*/m },
]

const DOMAIN_SECTION_IDS = {
  'agents-workflows': [
    'production-prompting',
    'model-selection-context',
    'production-evals',
  ],
  'applications-integration': [
    'foundations',
    'accelerators-deployment',
    'key-takeaways',
    'auth-checklist',
  ],
  'claude-code': ['skills-mcp', 'auth-checklist', 'production-prompting'],
  'evals-debugging': ['production-evals', 'production-evals-deep', 'defense-checklist'],
  'model-selection': ['foundations', 'model-selection-context'],
  'prompt-context': ['foundations', 'production-prompting', 'model-selection-context'],
  'security-safety': ['defense-checklist', 'production-evals', 'key-takeaways'],
  'tools-mcps': ['production-prompting', 'skills-mcp', 'auth-checklist'],
}

const CERTIFICATE_ANCHOR =
  /\b(claude|anthropic|messages api|message batches?|tool_use|tool_result|mcp|prompt caching|context window|token(?:s|ize|izer)?|streaming|structured output|subagent|skills?|hooks?|sonnet|haiku|opus|fable|bedrock|vertex|compaction|pruning|injection|guardrail|permission mode|claude code|claude\.md|evals?|thinking|effort setting|asyncanthropic|count_tokens|server-sent|output_config)\b/i

const OUT_OF_NOTES_BLOCKLIST = [
  /\bkubernetes\b/i,
  /\blanggraph\b/i,
  /\bgithub actions\b/i,
  /\bpytorch\b/i,
  /\btensorflow\b/i,
  /\bgradient descent\b/i,
  /\bneural network\b/i,
  /\bmicroservices? architecture\b/i,
  /\bgraphql federation\b/i,
  /\bpostgres(?:ql)?\b/i,
  /\bmysql\b/i,
  /\bredshift\b/i,
]

const BLOCKED_PBHACKZ_SUBS = new Set([
  'LLM Fundamentals',
  'Technical Fundamentals',
])

const STOP_WORDS = new Set(
  'about after also and are because been before being but can could did does each for from had has have here how into its just like may more most not now one only other our out over same she should some such than that the their them then there these they this those through too under until very was were what when where which while will with would you your'.split(
    ' ',
  ),
)

function splitNoteSections(markdown) {
  const markers = SECTION_BOUNDARIES.map((boundary) => ({
    ...boundary,
    index: boundary.pattern.exec(markdown)?.index ?? -1,
  })).filter((marker) => marker.index >= 0)

  markers.sort((left, right) => left.index - right.index)

  const sections = {}
  for (let index = 0; index < markers.length; index += 1) {
    const start = markers[index].index
    const end = markers[index + 1]?.index ?? markdown.length
    sections[markers[index].id] = markdown.slice(start, end).toLowerCase()
  }
  return sections
}

const NOTE_SECTIONS = splitNoteSections(fs.readFileSync(NOTES_PATH, 'utf8'))

function significantTerms(text) {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9_\s-]/g, ' ')
      .split(/\s+/)
      .filter((word) => word.length >= 5 && !STOP_WORDS.has(word)),
  )
}

function overlapCount(terms, sectionText) {
  let count = 0
  for (const term of terms) {
    if (sectionText.includes(term)) {
      count += 1
    }
  }
  return count
}

/**
 * @param {{ question: string, options: string[], explanation: string, hint?: string, domainId: string, pbhackzSub?: string, source?: string }} input
 */
export function assessQuestionScope(input) {
  const blob = [
    input.question,
    ...input.options,
    input.explanation,
    input.hint ?? '',
  ].join(' ')

  if (!CERTIFICATE_ANCHOR.test(blob)) {
    return { inScope: false, reason: 'missing CCDV-F / Claude API anchor' }
  }

  for (const pattern of OUT_OF_NOTES_BLOCKLIST) {
    if (pattern.test(blob)) {
      return { inScope: false, reason: 'topic not covered in study notes' }
    }
  }

  if (input.pbhackzSub && BLOCKED_PBHACKZ_SUBS.has(input.pbhackzSub)) {
    return { inScope: false, reason: `PBHackz sub-skill out of notes scope (${input.pbhackzSub})` }
  }

  const terms = significantTerms(blob)
  const sectionIds = DOMAIN_SECTION_IDS[input.domainId] ?? []
  let bestSection = sectionIds[0]
  let bestOverlap = 0

  for (const sectionId of sectionIds) {
    const sectionText = NOTE_SECTIONS[sectionId]
    if (!sectionText) {
      continue
    }
    const overlap = overlapCount(terms, sectionText)
    if (overlap > bestOverlap) {
      bestOverlap = overlap
      bestSection = sectionId
    }
  }

  const minOverlap = input.source === 'notes' ? 4 : 6
  if (bestOverlap < minOverlap) {
    return {
      inScope: false,
      reason: `weak overlap with study notes (${bestOverlap} terms, need ${minOverlap})`,
      sectionId: bestSection,
    }
  }

  return { inScope: true, reason: 'aligned', sectionId: bestSection, overlap: bestOverlap }
}

export function getNotesSectionForDomain(domainId) {
  return DOMAIN_SECTION_IDS[domainId]?.[0] ?? 'foundations'
}