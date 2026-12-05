import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.dirname(fileURLToPath(import.meta.url))
const notesPath = path.join(ROOT, '../src/content/notes.md')
const markdown = fs.readFileSync(notesPath, 'utf8')

const BOUNDARIES = [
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

function findStart(pattern) {
  const match = pattern.exec(markdown)
  if (!match?.index && match?.index !== 0) throw new Error(`Missing: ${pattern}`)
  return match.index
}

const positions = BOUNDARIES.map((b) => ({ ...b, start: findStart(b.pattern) })).sort(
  (a, b) => a.start - b.start,
)

const sections = []
for (let i = 0; i < positions.length; i += 1) {
  const end = i + 1 < positions.length ? positions[i + 1].start : markdown.length
  sections.push({ id: positions[i].id, content: markdown.slice(positions[i].start, end).trim() })
}

const foundationsSplit = markdown.match(/^---\s*\n\s*claude code certificate/m)
const exam = sections.find((s) => s.id === 'exam-blueprint')
if (exam && foundationsSplit?.index !== undefined) {
  exam.content = markdown.slice(0, foundationsSplit.index).trim()
}

const coveredChars = new Set()
for (const section of sections) {
  for (let i = 0; i < section.content.length; i += 1) {
    coveredChars.add(section.content[i] + i) // weak - better line based
  }
}

const lines = markdown.split('\n')
const covered = new Array(lines.length).fill(false)

function markLines(text) {
  let from = 0
  while (from < markdown.length) {
    const idx = markdown.indexOf(text.slice(0, 80), from)
    if (idx === -1) break
    const startLine = markdown.slice(0, idx).split('\n').length - 1
    const lineCount = text.split('\n').length
    for (let L = startLine; L < startLine + lineCount && L < lines.length; L++) {
      covered[L] = true
    }
    from = idx + 1
  }
}

for (const section of sections) {
  markLines(section.content)
}

const uncovered = lines
  .map((line, i) => ({ line, i }))
  .filter(({ line, i }) => line.trim() && !covered[i])

console.log('Sections:', sections.map((s) => `${s.id} (${s.content.length} chars)`).join('\n  '))

const significant = uncovered.filter(({ line }) => line.trim().length > 3)
console.log('\nUncovered non-empty lines:', significant.length)
for (const { line, i } of significant.slice(0, 30)) {
  console.log(`  L${i + 1}: ${line.slice(0, 120)}`)
}

const joined = sections.map((s) => s.content).join('\n\n')
const norm = (t) => t.replace(/\s+/g, ' ').trim()
const ratio = norm(joined).length / norm(markdown).length
console.log('\nNormalized content ratio (joined/full):', ratio.toFixed(4))
if (significant.length > 5) process.exitCode = 1