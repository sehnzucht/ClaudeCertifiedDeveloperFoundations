/**
 * Audits generatedQuestions against study notes scope rules.
 * Run: npm run verify:mcq
 */
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { assessQuestionScope } from './mcq-note-scope.mjs'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')

async function main() {
  const { quizQuestions } = await import(
    path.join(ROOT, 'src/data/generatedQuestions.ts')
  )

  const failures = []
  for (const question of quizQuestions) {
    const result = assessQuestionScope({
      domainId: question.domainId,
      explanation: question.explanation,
      hint: question.hint,
      options: question.options,
      question: question.question,
      source: question.source,
    })
    if (!result.inScope) {
      failures.push({
        id: question.id,
        reason: result.reason,
        question: question.question.slice(0, 90),
      })
    }
  }

  if (failures.length > 0) {
    console.error(`Out of scope: ${failures.length}/${quizQuestions.length}`)
    for (const failure of failures.slice(0, 20)) {
      console.error(`- ${failure.id}: ${failure.reason}\n  ${failure.question}`)
    }
    process.exit(1)
  }

  console.log(`All ${quizQuestions.length} questions passed notes/CCDV-F scope checks.`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})