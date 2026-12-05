/**
 * Builds src/data/generatedQuestions.ts from practice sources filtered against
 * src/content/notes.md (CCDV-F scope), then fills gaps with note-aligned templates.
 *
 * Run: npm run generate:mcq
 */
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'

import { assessQuestionScope, getNotesSectionForDomain } from './mcq-note-scope.mjs'
import {
  MOCK_EXAM_QUESTION_COUNT,
  mockExamsToTypeScript,
  partitionMockExams,
} from './partition-mock-exams.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const POOL_JSON = path.join(__dirname, '.note-mcq-pool.json')

const PBHACKZ_JS_URL = 'https://pbhackzccdvfpractice.pages.dev/questions.js'
const PBHACKZ_PAGE = 'https://pbhackzccdvfpractice.pages.dev/'
const SZYMON_URL =
  'https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions'

const DOMAIN_QUOTAS = {
  'applications-integration': 100,
  'model-selection': 50,
  'agents-workflows': 44,
  'prompt-context': 33,
  'tools-mcps': 32,
  'security-safety': 24,
  'claude-code': 9,
  'evals-debugging': 8,
}

const D_TO_DOMAIN = {
  D1: 'agents-workflows',
  D2: 'applications-integration',
  D3: 'claude-code',
  D4: 'evals-debugging',
  D5: 'model-selection',
  D6: 'prompt-context',
  D7: 'security-safety',
  D8: 'tools-mcps',
}

function normalizeQuestionKey(text) {
  return text
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[^\w\s?]/g, '')
    .trim()
}

function hashKey(text) {
  return createHash('sha256').update(normalizeQuestionKey(text)).digest('hex').slice(0, 16)
}

async function fetchText(url) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`)
  }
  return response.text()
}

function loadPbHackz(text) {
  const jsonText = text.replace(/^window\.QUIZ\s*=\s*/, '').replace(/;?\s*$/, '')
  const quiz = JSON.parse(jsonText)
  return quiz.questions.map((item) => {
    const domainId = D_TO_DOMAIN[item.d]
    if (!domainId) {
      throw new Error(`Unknown PBHackz domain ${item.d}`)
    }
    const docUrl = item.src || 'https://platform.claude.com/docs'
    return {
      source: 'pbhackz',
      sourceId: item.id,
      pbhackzSub: item.sub,
      domainId,
      question: item.q.trim(),
      options: item.o.map((option) => option.trim()),
      correctIndex: item.a,
      explanation: `${item.why.trim()} Documentation: ${docUrl}`,
      hint: `See the study notes section on ${getNotesSectionForDomain(domainId).replace(/-/g, ' ')}.`,
      resourceId: 'pbhackz',
      resourceUrl: PBHACKZ_PAGE,
      docUrl,
      notesSectionId: null,
    }
  })
}

function parseSzymonOptions(block) {
  const options = []
  const optionRegex = /^- ([A-Z])\.\s+(.+)$/gm
  let match = optionRegex.exec(block)
  while (match) {
    options.push({ letter: match[1], text: match[2].trim() })
    match = optionRegex.exec(block)
  }
  return options
}

function parseSzymonAnswer(sectionAfterOptions) {
  const multi = sectionAfterOptions.match(
    /Correct answers?:\s*([A-Z](?:,\s*[A-Z])*)\./i,
  )
  const single = sectionAfterOptions.match(/Correct answer:\s*([A-Z])\./i)
  const expMatch = sectionAfterOptions.match(
    /Correct answers?:\s*(?:[A-Z](?:,\s*[A-Z])*|[A-Z])\.\s*(.+?)(?=\n#{2,}|\n### Question|\n## |$)/is,
  )
  const explanation = (expMatch?.[1] ?? '').trim().replace(/\s+/g, ' ')

  if (multi) {
    const letters = multi[1].split(',').map((letter) => letter.trim())
    return { letters, explanation, multi: letters.length > 1 }
  }
  if (single) {
    return { letters: [single[1]], explanation, multi: false }
  }
  return null
}

function parseSzymonMarkdown(markdown) {
  const parts = markdown.split(/### Question \d+ · (D\d) · [^\n]+\n/)
  const questions = []

  for (let index = 1; index < parts.length; index += 2) {
    const domainCode = parts[index]
    const body = parts[index + 1]
    if (!body) {
      continue
    }

    const scenarioMatch = body.match(/^Scenario:\s*([^\n]+)\n+/m)
    const scenario = scenarioMatch?.[1]?.trim()

    const beforeOptions = body.split(/\n- [A-Z]\./)[0]
    const stemLines = beforeOptions
      .replace(/^Scenario:\s*[^\n]+\n+/m, '')
      .trim()
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
    const stem = stemLines.join(' ').trim()
    if (!stem) {
      continue
    }

    const options = parseSzymonOptions(body)
    if (options.length < 2) {
      continue
    }

    const afterShow = body.split(/Show the answer\s*\n+/i)[1] ?? ''
    const parsed = parseSzymonAnswer(afterShow)
    if (!parsed || parsed.multi) {
      continue
    }

    const letter = parsed.letters[0]
    const correctIndex = options.findIndex((option) => option.letter === letter)
    if (correctIndex < 0) {
      continue
    }

    const domainId = D_TO_DOMAIN[domainCode]
    if (!domainId) {
      continue
    }

    const questionText = scenario ? `${scenario}: ${stem}` : stem
    questions.push({
      source: 'szymon',
      sourceId: `szymon-${questions.length + 1}`,
      domainId,
      question: questionText,
      options: options.map((option) => option.text),
      correctIndex,
      explanation: parsed.explanation || 'See Szymon Paluch practice walkthrough.',
      hint: 'Cross-check with the matching section in the study notes.',
      resourceId: 'szymon',
      resourceUrl: SZYMON_URL,
      docUrl: SZYMON_URL,
      notesSectionId: null,
    })
  }

  return questions
}

function filterInScope(candidates, label) {
  const accepted = []
  const rejected = []
  for (const candidate of candidates) {
    const assessment = assessQuestionScope({
      domainId: candidate.domainId,
      explanation: candidate.explanation,
      hint: candidate.hint,
      options: candidate.options,
      pbhackzSub: candidate.pbhackzSub,
      question: candidate.question,
      source: candidate.source,
    })
    if (assessment.inScope) {
      accepted.push({
        ...candidate,
        notesSectionId: assessment.sectionId ?? getNotesSectionForDomain(candidate.domainId),
      })
    } else {
      rejected.push({ id: candidate.sourceId, reason: assessment.reason })
    }
  }
  console.log(`${label}: kept ${accepted.length}, rejected ${rejected.length}`)
  if (rejected.length > 0) {
    console.log('Sample rejects:', rejected.slice(0, 8))
  }
  return accepted
}

function dedupeQuestions(items) {
  const seen = new Map()
  const unique = []
  for (const item of items) {
    const key = hashKey(item.question)
    if (seen.has(key)) {
      continue
    }
    seen.set(key, item.sourceId)
    unique.push(item)
  }
  return unique
}

function loadNotePool() {
  execFileSync(
    process.execPath,
    [path.join(__dirname, 'generate-mcq.mjs')],
    {
      cwd: ROOT,
      env: {
        ...process.env,
        MCQ_INCLUDE_VARIANTS: '0',
        MCQ_POOL_ONLY: '1',
        MCQ_JSON_OUT: POOL_JSON,
      },
      stdio: 'inherit',
    },
  )
  const raw = fs.readFileSync(POOL_JSON, 'utf8')
  const pool = JSON.parse(raw)
  return filterInScope(pool, 'Note templates')
}

function selectByDomainQuota(pool) {
  const byDomain = Object.fromEntries(
    Object.keys(DOMAIN_QUOTAS).map((domain) => [domain, []]),
  )
  for (const question of pool) {
    byDomain[question.domainId].push(question)
  }

  const selected = []
  const usedKeys = new Set()

  for (const [domain, quota] of Object.entries(DOMAIN_QUOTAS)) {
    const slice = byDomain[domain].slice(0, quota)
    for (const question of slice) {
      const key = hashKey(question.question)
      if (usedKeys.has(key)) {
        continue
      }
      usedKeys.add(key)
      selected.push(question)
    }
    if (slice.length < quota) {
      console.warn(`Domain ${domain}: ${slice.length}/${quota} after scope filter`)
    }
  }

  if (selected.length < 300) {
    for (const question of pool) {
      if (selected.length >= 300) {
        break
      }
      const key = hashKey(question.question)
      if (usedKeys.has(key)) {
        continue
      }
      usedKeys.add(key)
      selected.push(question)
    }
  }

  return selected.slice(0, 300)
}

async function main() {
  const cacheJs = path.join(__dirname, '.pbhackz-questions.js')
  let pbText
  if (fs.existsSync(cacheJs)) {
    pbText = fs.readFileSync(cacheJs, 'utf8')
  } else {
    pbText = await fetchText(PBHACKZ_JS_URL)
    fs.writeFileSync(cacheJs, pbText)
  }

  const pbQuestions = filterInScope(loadPbHackz(pbText), 'PBHackz')

  let szymonMd
  const cacheMd = path.join(__dirname, '.szymon-questions.md')
  if (fs.existsSync(cacheMd)) {
    szymonMd = fs.readFileSync(cacheMd, 'utf8')
  } else {
    szymonMd = await fetchText(SZYMON_URL)
    fs.writeFileSync(cacheMd, szymonMd)
  }

  const szymonQuestions = filterInScope(parseSzymonMarkdown(szymonMd), 'Szymon')
  const notePool = loadNotePool()

  const merged = dedupeQuestions([...pbQuestions, ...szymonQuestions, ...notePool])
  console.log(`Unique in-scope pool: ${merged.length}`)

  const selected = selectByDomainQuota(merged)
  if (selected.length !== 300) {
    console.error(`Expected 300 questions, got ${selected.length}`)
    process.exit(1)
  }

  const questions = selected.map((item, index) => ({
    id: `mcq-${String(index + 1).padStart(3, '0')}`,
    domainId: item.domainId,
    question: item.question,
    options: item.options,
    correctIndex: item.correctIndex,
    explanation: item.explanation,
    hint: item.hint,
    resourceId: item.resourceId,
    resourceUrl: item.resourceUrl,
    source: item.source,
    sourceId: item.sourceId,
    docUrl: item.docUrl,
    notesSectionId: item.notesSectionId ?? getNotesSectionForDomain(item.domainId),
  }))

  const out = `/* Question bank — regenerate with npm run generate:mcq */
import type { ExamDomainId } from '@/data/examDomains'
import type { PracticeResourceId } from '@/data/practiceResources'

export interface QuizQuestion {
  correctIndex: number
  docUrl: string
  domainId: ExamDomainId
  explanation: string
  hint: string
  id: string
  notesSectionId: string
  options: string[]
  question: string
  resourceId: PracticeResourceId
  resourceUrl: string
  source: 'notes' | 'pbhackz' | 'szymon'
  sourceId: string
}

export const quizQuestions: QuizQuestion[] = ${JSON.stringify(questions, null, 2)} as QuizQuestion[]

export const QUIZ_QUESTION_COUNT = ${questions.length}
`

  fs.writeFileSync(path.join(ROOT, 'src/data/generatedQuestions.ts'), out)

  const mockExams = partitionMockExams(questions)
  fs.writeFileSync(
    path.join(ROOT, 'src/data/mockExams.ts'),
    mockExamsToTypeScript(mockExams),
  )
  console.log(
    `Mock exams: ${mockExams.filter((exam) => exam.type === 'full').length}×${MOCK_EXAM_QUESTION_COUNT}, supplement ${mockExams.find((exam) => exam.type === 'supplement')?.questionCount ?? 0}`,
  )

  console.log(`Wrote ${questions.length} scoped questions to src/data/generatedQuestions.ts`)

  const bySource = {}
  for (const question of questions) {
    bySource[question.source] = (bySource[question.source] ?? 0) + 1
  }
  console.log('Final mix:', bySource)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})