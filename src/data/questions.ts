import type { ExamDomainId } from '@/data/examDomains'
import {
  quizQuestions,
  QUIZ_QUESTION_COUNT,
  type QuizQuestion,
} from '@/data/generatedQuestions'
import { mockExamById, mockExams } from '@/data/mockExams'

export type { QuizQuestion }
export { mockExams, QUIZ_QUESTION_COUNT, quizQuestions }
export { MOCK_EXAM_QUESTION_COUNT, FULL_MOCK_EXAM_COUNT } from '@/data/mockExams'

export function questionsForDomain(
  domainId: ExamDomainId | 'all',
): QuizQuestion[] {
  if (domainId === 'all') {
    return [...quizQuestions]
  }
  return quizQuestions.filter((question) => question.domainId === domainId)
}

export function questionsForMockExam(examId: string): QuizQuestion[] {
  const exam = mockExamById[examId]
  if (!exam) {
    return []
  }
  const byId = new Map(quizQuestions.map((question) => [question.id, question]))
  return exam.questionIds
    .map((id) => byId.get(id))
    .filter((question): question is QuizQuestion => question !== undefined)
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