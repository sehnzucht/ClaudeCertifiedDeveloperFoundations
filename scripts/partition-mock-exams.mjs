/**
 * Splits the 300-question bank into five non-overlapping 53-question mock exams
 * (official CCDV-F length) plus one supplemental exam with the remainder.
 */

export const MOCK_EXAM_QUESTION_COUNT = 53
export const FULL_MOCK_EXAM_COUNT = 5

const DOMAIN_WEIGHTS = [
  ['applications-integration', 33.1],
  ['model-selection', 16.8],
  ['agents-workflows', 14.7],
  ['prompt-context', 11.0],
  ['tools-mcps', 10.6],
  ['security-safety', 8.1],
  ['claude-code', 3.1],
  ['evals-debugging', 2.6],
]

function quotasForExamSize(size) {
  const rows = DOMAIN_WEIGHTS.map(([domainId, weightPercent]) => ({
    domainId,
    count: Math.round((size * weightPercent) / 100),
  }))
  let total = rows.reduce((sum, row) => sum + row.count, 0)
  let index = 0
  while (total > size) {
    rows[index % rows.length].count -= 1
    total -= 1
    index += 1
  }
  while (total < size) {
    rows[index % rows.length].count += 1
    total += 1
    index += 1
  }
  return Object.fromEntries(rows.map((row) => [row.domainId, row.count]))
}

function mulberry32(seed) {
  let value = seed
  return () => {
    value += 0x6d2b79f5
    let t = value
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffleIds(ids, seed) {
  const random = mulberry32(seed)
  const copy = [...ids]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1))
    ;[copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]]
  }
  return copy
}

/**
 * @param {Array<{ id: string, domainId: string }>} questions
 */
export function partitionMockExams(questions) {
  const byDomain = {}
  for (const question of questions) {
    ;(byDomain[question.domainId] ||= []).push(question)
  }
  for (const domainId of Object.keys(byDomain)) {
    byDomain[domainId].sort((left, right) => left.id.localeCompare(right.id))
  }

  const perExamQuotas = quotasForExamSize(MOCK_EXAM_QUESTION_COUNT)
  const cursors = Object.fromEntries(
    DOMAIN_WEIGHTS.map(([domainId]) => [domainId, 0]),
  )
  const used = new Set()
  const exams = []

  for (let examIndex = 0; examIndex < FULL_MOCK_EXAM_COUNT; examIndex += 1) {
    const questionIds = []
    for (const [domainId, need] of Object.entries(perExamQuotas)) {
      const pool = byDomain[domainId] ?? []
      let taken = 0
      while (taken < need && cursors[domainId] < pool.length) {
        const question = pool[cursors[domainId]]
        cursors[domainId] += 1
        if (!used.has(question.id)) {
          questionIds.push(question.id)
          used.add(question.id)
          taken += 1
        }
      }
    }

    if (questionIds.length < MOCK_EXAM_QUESTION_COUNT) {
      for (const question of questions) {
        if (questionIds.length >= MOCK_EXAM_QUESTION_COUNT) {
          break
        }
        if (used.has(question.id) || questionIds.includes(question.id)) {
          continue
        }
        questionIds.push(question.id)
        used.add(question.id)
      }
    }

    const shuffled = shuffleIds(questionIds, 1000 + examIndex)
    exams.push({
      id: `mock-${examIndex + 1}`,
      questionCount: shuffled.length,
      questionIds: shuffled,
      title: `Mock exam ${examIndex + 1}`,
      type: 'full',
    })
  }

  const remainder = questions
    .filter((question) => !used.has(question.id))
    .map((question) => question.id)

  if (remainder.length > 0) {
    exams.push({
      id: 'mock-supplement',
      questionCount: remainder.length,
      questionIds: shuffleIds(remainder, 9999),
      title: `Supplemental set (${remainder.length} questions)`,
      type: 'supplement',
    })
  }

  return exams
}

export function mockExamsToTypeScript(exams) {
  return `/* Generated with npm run generate:mcq — do not edit by hand */
export interface MockExam {
  id: string
  questionCount: number
  questionIds: string[]
  title: string
  type: 'full' | 'supplement'
}

export const MOCK_EXAM_QUESTION_COUNT = ${MOCK_EXAM_QUESTION_COUNT}
export const FULL_MOCK_EXAM_COUNT = ${FULL_MOCK_EXAM_COUNT}

export const mockExams: MockExam[] = ${JSON.stringify(exams, null, 2)} as MockExam[]

export const mockExamById = Object.fromEntries(
  mockExams.map((exam) => [exam.id, exam]),
) as Record<string, MockExam>
`
}