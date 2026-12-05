import type { ExamDomainId } from '@/data/examDomains'
import {
  quizQuestions,
  QUIZ_QUESTION_COUNT,
  type QuizQuestion,
} from '@/data/generatedQuestions'

export type { QuizQuestion }
export { QUIZ_QUESTION_COUNT, quizQuestions }

export function questionsForDomain(
  domainId: ExamDomainId | 'all',
): QuizQuestion[] {
  if (domainId === 'all') {
    return [...quizQuestions]
  }
  return quizQuestions.filter((question) => question.domainId === domainId)
}

export function shuffleQuestions(questions: QuizQuestion[]): QuizQuestion[] {
  const copy = [...questions]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    const temp = copy[index]
    copy[index] = copy[swapIndex]
    copy[swapIndex] = temp
  }
  return copy
}

export function countByDomain(): Record<ExamDomainId, number> {
  const counts = {} as Record<ExamDomainId, number>
  for (const question of quizQuestions) {
    counts[question.domainId] = (counts[question.domainId] ?? 0) + 1
  }
  return counts
}