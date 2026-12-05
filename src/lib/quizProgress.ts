import { QUIZ_QUESTION_COUNT } from '@/data/generatedQuestions'

const STORAGE_KEY = 'ccdv-f-quiz-progress-v1'

export interface QuestionProgress {
  lastCorrect: boolean
  lastSelectedIndex: number
  updatedAt: number
}

export type QuizProgressStore = Record<string, QuestionProgress>

export function loadQuizProgress(): QuizProgressStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return {}
    }
    const parsed = JSON.parse(raw) as QuizProgressStore
    return typeof parsed === 'object' && parsed !== null ? parsed : {}
  } catch {
    return {}
  }
}

export function saveQuizProgress(store: QuizProgressStore): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
}

export function recordQuestionAttempt(
  questionId: string,
  correct: boolean,
  selectedIndex: number,
): QuizProgressStore {
  const next = {
    ...loadQuizProgress(),
    [questionId]: {
      lastCorrect: correct,
      lastSelectedIndex: selectedIndex,
      updatedAt: Date.now(),
    },
  }
  saveQuizProgress(next)
  return next
}

export function summarizeBankProgress(store: QuizProgressStore): {
  answered: number
  correct: number
  incorrect: number
  total: number
} {
  const entries = Object.values(store)
  const correct = entries.filter((entry) => entry.lastCorrect).length
  return {
    answered: entries.length,
    correct,
    incorrect: entries.length - correct,
    total: QUIZ_QUESTION_COUNT,
  }
}

export function clearQuizProgress(): void {
  localStorage.removeItem(STORAGE_KEY)
}