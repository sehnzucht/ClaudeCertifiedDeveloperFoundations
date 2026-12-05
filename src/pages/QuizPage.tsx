import { CheckCircle2, XCircle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { NOTES_SECTION_BY_DOMAIN } from '@/data/domainNotesSections'
import {
  EXAM_DOMAINS,
  TOTAL_MCQ_COUNT,
  examDomainById,
  type ExamDomainId,
} from '@/data/examDomains'
import { practiceResourceById } from '@/data/practiceResources'
import { MOCK_EXAM_QUESTION_COUNT } from '@/data/mockExams'
import {
  mockExams,
  questionsForDomain,
  questionsForMockExam,
  shuffleQuestions,
  type QuizQuestion,
} from '@/data/questions'
import {
  clearQuizProgress,
  loadQuizProgress,
  recordQuestionAttempt,
  summarizeBankProgress,
  type QuizProgressStore,
} from '@/lib/quizProgress'
import { cn } from '@/lib/utils'

type QuizPhase = 'setup' | 'active' | 'summary'

type QuizSelection =
  | { kind: 'domain'; domain: ExamDomainId | 'all' }
  | { kind: 'mock'; examId: string }

interface AnswerRecord {
  correct: boolean
  questionId: string
  selectedIndex: number
}

function isExamDomainId(value: string): value is ExamDomainId {
  return EXAM_DOMAINS.some((domain) => domain.id === value)
}

function readInitialSelection(): QuizSelection {
  if (typeof window === 'undefined') {
    return { kind: 'domain', domain: 'all' }
  }
  const params = new URLSearchParams(window.location.search)
  const examId = params.get('exam')
  if (examId && mockExams.some((exam) => exam.id === examId)) {
    return { kind: 'mock', examId }
  }
  const domain = params.get('domain')
  if (domain && domain !== 'all' && isExamDomainId(domain)) {
    return { kind: 'domain', domain }
  }
  return { kind: 'mock', examId: 'mock-1' }
}

function getOptionClasses(
  revealed: boolean,
  isSelected: boolean,
  isCorrectOption: boolean,
): string {
  if (!revealed) {
    return isSelected ? 'border-teal bg-aqua/20' : 'border-teal/20'
  }
  if (isCorrectOption) {
    return 'border-quiz-correct bg-quiz-correct-bg ring-1 ring-quiz-correct/40'
  }
  if (isSelected && !isCorrectOption) {
    return 'border-quiz-wrong bg-quiz-wrong-bg ring-1 ring-quiz-wrong/40'
  }
  return 'border-teal/15 opacity-70'
}

function AnswerExplanation({ question }: { question: QuizQuestion }) {
  const resource = practiceResourceById[question.resourceId]
  const notesSectionId =
    question.notesSectionId ?? NOTES_SECTION_BY_DOMAIN[question.domainId]

  return (
    <div className="space-y-4 text-sm leading-relaxed">
      <div className="rounded-md border border-teal/20 bg-white p-4">
        <p className="mb-1 font-semibold text-navy">Explanation</p>
        <p className="text-navy/90">{question.explanation}</p>
      </div>

      <div className="rounded-md border border-teal/20 bg-aqua/20 p-4">
        <p className="mb-1 font-semibold text-teal">From the study notes</p>
        <p className="mb-3 text-navy/90">{question.hint}</p>
        <Button asChild size="sm" variant="outline">
          <Link to={`/notes/${notesSectionId}`}>Open related notes section</Link>
        </Button>
      </div>

      <div className="rounded-md border border-teal/20 bg-aqua/10 p-4">
        <p className="mb-2 font-semibold text-teal">External resources</p>
        <ul className="list-inside list-disc space-y-1 text-navy/90">
          <li>
            <a
              className="font-medium text-teal underline underline-offset-2"
              href={question.resourceUrl}
              rel="noreferrer"
              target="_blank"
            >
              {resource?.label ?? 'Practice source'}
            </a>
            {question.sourceId ? (
              <span className="text-navy/60"> ({question.source}: {question.sourceId})</span>
            ) : null}
          </li>
          {question.docUrl && question.docUrl !== question.resourceUrl ? (
            <li>
              <a
                className="font-medium text-teal underline underline-offset-2"
                href={question.docUrl}
                rel="noreferrer"
                target="_blank"
              >
                Anthropic / source documentation
              </a>
            </li>
          ) : null}
          <li>
            <Link
              className="font-medium text-teal underline underline-offset-2"
              to="/notes/resources"
            >
              Full resources list in notes
            </Link>
          </li>
        </ul>
      </div>
    </div>
  )
}

export function QuizPage() {
  const [phase, setPhase] = useState<QuizPhase>('setup')
  const [selection, setSelection] = useState<QuizSelection>(readInitialSelection)
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [hintVisible, setHintVisible] = useState(false)
  const [bankProgress, setBankProgress] = useState<QuizProgressStore>(() => loadQuizProgress())

  const currentQuestion = questions[currentIndex]
  const lastAnswer = answers[answers.length - 1]

  const sessionScore = useMemo(() => {
    const correct = answers.filter((answer) => answer.correct).length
    return {
      correct,
      total: answers.length,
      percent: answers.length ? Math.round((correct / answers.length) * 100) : 0,
    }
  }, [answers])

  const bankStats = useMemo(
    () => summarizeBankProgress(bankProgress),
    [bankProgress],
  )

  const progressValue =
    questions.length > 0
      ? ((currentIndex + (revealed ? 1 : 0)) / questions.length) * 100
      : 0

  const domainBreakdown = useMemo(() => {
    if (phase !== 'summary') {
      return []
    }
    const byDomain = new Map<ExamDomainId, { correct: number; total: number }>()
    questions.forEach((question, index) => {
      const answer = answers[index]
      if (!answer) {
        return
      }
      const current = byDomain.get(question.domainId) ?? { correct: 0, total: 0 }
      current.total += 1
      if (answer.correct) {
        current.correct += 1
      }
      byDomain.set(question.domainId, current)
    })
    return [...byDomain.entries()].map(([domainId, stats]) => ({
      domainId,
      label: examDomainById[domainId].shortLabel,
      ...stats,
    }))
  }, [answers, phase, questions])

  const activeMockExam =
    selection.kind === 'mock' ? mockExams.find((exam) => exam.id === selection.examId) : null

  function startQuiz() {
    const pool =
      selection.kind === 'mock'
        ? questionsForMockExam(selection.examId)
        : shuffleQuestions(questionsForDomain(selection.domain))
    setQuestions(pool)
    setCurrentIndex(0)
    setAnswers([])
    setSelectedIndex(null)
    setRevealed(false)
    setHintVisible(false)
    setPhase('active')
  }

  function submitAnswer() {
    if (!currentQuestion || selectedIndex === null) {
      return
    }
    const correct = selectedIndex === currentQuestion.correctIndex
    setAnswers((previous) => [
      ...previous,
      {
        correct,
        questionId: currentQuestion.id,
        selectedIndex,
      },
    ])
    setBankProgress(
      recordQuestionAttempt(currentQuestion.id, correct, selectedIndex),
    )
    setRevealed(true)
  }

  function goNext() {
    if (currentIndex + 1 >= questions.length) {
      setPhase('summary')
      return
    }
    setCurrentIndex((index) => index + 1)
    setSelectedIndex(null)
    setRevealed(false)
    setHintVisible(false)
  }

  function resetQuiz() {
    setPhase('setup')
    setQuestions([])
    setAnswers([])
    setCurrentIndex(0)
    setSelectedIndex(null)
    setRevealed(false)
    setHintVisible(false)
  }

  function handleClearBankProgress() {
    clearQuizProgress()
    setBankProgress({})
  }

  if (phase === 'setup') {
    return (
      <div className="px-4 py-8 sm:px-6">
        <h1 className="font-heading mb-2 text-2xl font-semibold text-navy">Quizzes</h1>
        <p className="mb-6 text-navy/80">
          {TOTAL_MCQ_COUNT} questions organized by exam domain. After each answer you get
          green or red feedback, an explanation, study-note guidance, and external links.
        </p>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Your progress across all {TOTAL_MCQ_COUNT} questions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-teal/20 bg-white px-4 py-3 text-center">
                <p className="text-2xl font-semibold text-teal">
                  {bankStats.correct}/{bankStats.total}
                </p>
                <p className="text-sm text-navy/70">Correct (latest attempt)</p>
              </div>
              <div className="rounded-lg border border-teal/20 bg-white px-4 py-3 text-center">
                <p className="text-2xl font-semibold text-navy">
                  {bankStats.answered}/{bankStats.total}
                </p>
                <p className="text-sm text-navy/70">Questions attempted</p>
              </div>
              <div className="rounded-lg border border-teal/20 bg-white px-4 py-3 text-center">
                <p className="text-2xl font-semibold text-navy">
                  {bankStats.answered
                    ? Math.round((bankStats.correct / bankStats.answered) * 100)
                    : 0}
                  %
                </p>
                <p className="text-sm text-navy/70">Accuracy on attempted</p>
              </div>
            </div>
            <Progress
              value={bankStats.total ? (bankStats.answered / bankStats.total) * 100 : 0}
            />
            <Button
              disabled={bankStats.answered === 0}
              type="button"
              variant="ghost"
              onClick={handleClearBankProgress}
            >
              Reset bank progress
            </Button>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Mock exams ({MOCK_EXAM_QUESTION_COUNT} questions each)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-navy/80">
              Five full-length sets matching the official exam length and domain weights. No overlap
              between exams. A {mockExams.find((exam) => exam.type === 'supplement')?.questionCount ?? 0}
              -question supplemental set covers the rest of the bank.
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {mockExams.map((exam) => (
                <button
                  key={exam.id}
                  className={cn(
                    'rounded-md border px-4 py-3 text-left text-sm transition-colors',
                    selection.kind === 'mock' && selection.examId === exam.id
                      ? 'border-teal bg-teal/10 font-medium'
                      : 'border-teal/20 hover:bg-aqua/30',
                  )}
                  type="button"
                  onClick={() => setSelection({ kind: 'mock', examId: exam.id })}
                >
                  {exam.title}
                  <span className="mt-1 block text-navy/70">
                    {exam.questionCount} questions
                    {exam.type === 'full' ? ' · blueprint weights' : ''}
                  </span>
                </button>
              ))}
            </div>
            <Button
              className="w-full"
              disabled={selection.kind !== 'mock'}
              type="button"
              onClick={startQuiz}
            >
              Start selected mock exam
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Practice by domain</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <button
                className={cn(
                  'rounded-md border px-4 py-3 text-left text-sm transition-colors',
                  selection.kind === 'domain' && selection.domain === 'all'
                    ? 'border-teal bg-teal/10 font-medium'
                    : 'border-teal/20 hover:bg-aqua/30',
                )}
                type="button"
                onClick={() => setSelection({ kind: 'domain', domain: 'all' })}
              >
                All domains ({questionsForDomain('all').length} questions, shuffled)
              </button>
              {EXAM_DOMAINS.map((domain) => (
                <button
                  key={domain.id}
                  className={cn(
                    'rounded-md border px-4 py-3 text-left text-sm transition-colors',
                    selection.kind === 'domain' && selection.domain === domain.id
                      ? 'border-teal bg-teal/10 font-medium'
                      : 'border-teal/20 hover:bg-aqua/30',
                  )}
                  type="button"
                  onClick={() => setSelection({ kind: 'domain', domain: domain.id })}
                >
                  {domain.label} ({questionsForDomain(domain.id).length}) ·{' '}
                  {domain.weightPercent}%
                </button>
              ))}
            </div>
            <Button
              className="w-full"
              disabled={selection.kind !== 'domain'}
              type="button"
              onClick={startQuiz}
            >
              Start domain practice
            </Button>
          </CardContent>
        </Card>
        <Button asChild className="mt-6" variant="ghost">
          <Link to="/">← Domain weights</Link>
        </Button>
      </div>
    )
  }

  if (phase === 'summary') {
    return (
      <div className="px-4 py-8 sm:px-6">
        <Card>
          <CardHeader>
            <CardTitle>Session results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div
              className={cn(
                'rounded-lg px-6 py-8 text-center',
                sessionScore.percent >= 70
                  ? 'bg-quiz-correct-bg border border-quiz-correct/30'
                  : 'bg-quiz-wrong-bg border border-quiz-wrong/30',
              )}
            >
              <p className="text-4xl font-semibold text-navy">
                {sessionScore.correct} / {sessionScore.total} correct
              </p>
              <p className="mt-2 text-lg text-navy/80">{sessionScore.percent}% this session</p>
              <p className="mt-4 text-sm text-navy/70">
                Full bank: {bankStats.correct} correct out of {bankStats.answered} attempted (
                {bankStats.total} total)
              </p>
            </div>

            {domainBreakdown.length > 0 ? (
              <div className="space-y-2">
                <p className="text-sm font-semibold text-navy">By domain (this session)</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {domainBreakdown.map((row) => (
                    <div
                      key={row.domainId}
                      className="rounded-md border border-teal/15 px-3 py-2 text-sm"
                    >
                      <span className="font-medium">{row.label}</span>
                      <span className="text-navy/70">
                        {' '}
                        — {row.correct}/{row.total} correct
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="max-h-[28rem] space-y-4 overflow-y-auto">
              {questions.map((question, index) => {
                const answer = answers[index]
                const isCorrect = answer?.correct ?? false
                return (
                  <SummaryReviewItem
                    correct={isCorrect}
                    key={question.id}
                    question={question}
                  />
                )
              })}
            </div>

            <div className="flex flex-wrap gap-3">
              <Button type="button" onClick={startQuiz}>
                {selection.kind === 'mock' ? 'Retake mock exam' : 'Retake same domain'}
              </Button>
              <Button type="button" variant="outline" onClick={resetQuiz}>
                Change domain
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!currentQuestion) {
    return null
  }

  const sessionAnswerCorrect =
    revealed && lastAnswer?.questionId === currentQuestion.id
      ? lastAnswer.correct
      : null

  return (
    <div className="px-4 py-8 sm:px-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm text-navy/70">
        <span>
          Question {currentIndex + 1} of {questions.length}
        </span>
        <span>
          Session:{' '}
          <strong className="text-quiz-correct">{sessionScore.correct}</strong> /{' '}
          {sessionScore.total} correct
        </span>
        <span>
          Bank:{' '}
          <strong className="text-teal">
            {bankStats.correct}/{TOTAL_MCQ_COUNT}
          </strong>{' '}
          correct ({bankStats.answered} attempted)
        </span>
        <Badge variant="outline">
          {selection.kind === 'mock' && activeMockExam
            ? `${activeMockExam.title} · `
            : null}
          {examDomainById[currentQuestion.domainId].shortLabel}
        </Badge>
      </div>
      <Progress className="mb-6" value={progressValue} />

      <Card>
        <CardHeader>
          <CardTitle className="text-lg leading-snug">{currentQuestion.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {!hintVisible && !revealed ? (
            <Button type="button" variant="secondary" onClick={() => setHintVisible(true)}>
              Show guidance (before answering)
            </Button>
          ) : null}

          {hintVisible && !revealed ? (
            <div className="rounded-md border border-teal/25 bg-aqua/25 p-4 text-sm leading-relaxed">
              <p className="mb-1 font-semibold text-teal">Guidance</p>
              <p className="mb-2">{currentQuestion.hint}</p>
            </div>
          ) : null}

          {sessionAnswerCorrect !== null ? (
            <div
              className={cn(
                'flex items-center gap-3 rounded-lg border px-4 py-3',
                sessionAnswerCorrect
                  ? 'border-quiz-correct bg-quiz-correct-bg text-quiz-correct'
                  : 'border-quiz-wrong bg-quiz-wrong-bg text-quiz-wrong',
              )}
              role="status"
            >
              {sessionAnswerCorrect ? (
                <CheckCircle2 aria-hidden className="h-6 w-6 shrink-0" />
              ) : (
                <XCircle aria-hidden className="h-6 w-6 shrink-0" />
              )}
              <div>
                <p className="font-semibold">
                  {sessionAnswerCorrect ? 'Correct!' : 'Incorrect'}
                </p>
                {!sessionAnswerCorrect ? (
                  <p className="text-sm text-navy/80">
                    Right answer:{' '}
                    <span className="font-medium text-quiz-correct">
                      {currentQuestion.options[currentQuestion.correctIndex]}
                    </span>
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}

          <RadioGroup
            value={selectedIndex?.toString()}
            onValueChange={(value) => {
              if (!revealed) {
                setSelectedIndex(Number(value))
              }
            }}
          >
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedIndex === index
              const isCorrectOption = index === currentQuestion.correctIndex

              return (
                <Label
                  key={option}
                  className={cn(
                    'flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors',
                    getOptionClasses(revealed, isSelected, isCorrectOption),
                    revealed ? 'cursor-default' : 'hover:bg-aqua/20',
                  )}
                >
                  <RadioGroupItem disabled={revealed} value={index.toString()} />
                  <span className="flex-1 text-sm leading-relaxed">{option}</span>
                  {revealed && isCorrectOption ? (
                    <CheckCircle2
                      aria-label="Correct answer"
                      className="h-5 w-5 shrink-0 text-quiz-correct"
                    />
                  ) : null}
                  {revealed && isSelected && !isCorrectOption ? (
                    <XCircle
                      aria-label="Your answer"
                      className="h-5 w-5 shrink-0 text-quiz-wrong"
                    />
                  ) : null}
                </Label>
              )
            })}
          </RadioGroup>

          {revealed ? <AnswerExplanation question={currentQuestion} /> : null}

          <div className="flex flex-wrap gap-3">
            {!revealed ? (
              <Button
                disabled={selectedIndex === null}
                type="button"
                onClick={submitAnswer}
              >
                Check answer
              </Button>
            ) : (
              <Button type="button" onClick={goNext}>
                {currentIndex + 1 >= questions.length ? 'See results' : 'Next question'}
              </Button>
            )}
            <Button type="button" variant="ghost" onClick={resetQuiz}>
              Exit
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function SummaryReviewItem({
  correct,
  question,
}: {
  correct: boolean
  question: QuizQuestion
}) {
  return (
    <div
      className={cn(
        'rounded-md border px-4 py-3',
        correct
          ? 'border-quiz-correct/40 bg-quiz-correct-bg/50'
          : 'border-quiz-wrong/40 bg-quiz-wrong-bg/50',
      )}
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-navy">{question.question}</p>
        <Badge variant={correct ? 'success' : 'wrong'}>
          {correct ? 'Correct' : 'Incorrect'}
        </Badge>
      </div>
      {!correct ? (
        <p className="mb-2 text-sm text-navy/80">
          Correct:{' '}
          <span className="font-medium text-quiz-correct">
            {question.options[question.correctIndex]}
          </span>
        </p>
      ) : null}
      <details className="mt-2 text-sm" open={!correct}>
        <summary className="cursor-pointer font-medium text-teal">
          Explanation, notes &amp; resources
        </summary>
        <div className="mt-3">
          <AnswerExplanation question={question} />
        </div>
      </details>
    </div>
  )
}
