import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  EXAM_DOMAINS,
  TOTAL_MCQ_COUNT,
  type ExamDomainId,
} from '@/data/examDomains'
import { practiceResourceById } from '@/data/practiceResources'
import {
  questionsForDomain,
  shuffleQuestions,
  type QuizQuestion,
} from '@/data/questions'
import { cn } from '@/lib/utils'

type QuizPhase = 'setup' | 'active' | 'summary'

interface AnswerRecord {
  correct: boolean
  selectedIndex: number
}

function isExamDomainId(value: string): value is ExamDomainId {
  return EXAM_DOMAINS.some((domain) => domain.id === value)
}

export function QuizPage() {
  const [searchParams] = useSearchParams()
  const [phase, setPhase] = useState<QuizPhase>('setup')
  const [domainFilter, setDomainFilter] = useState<ExamDomainId | 'all'>('all')
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [hintVisible, setHintVisible] = useState(false)

  useEffect(() => {
    const fromUrl = searchParams.get('domain')
    if (fromUrl && fromUrl !== 'all' && isExamDomainId(fromUrl)) {
      setDomainFilter(fromUrl)
    }
  }, [searchParams])

  const currentQuestion = questions[currentIndex]
  const progressValue =
    questions.length > 0
      ? ((currentIndex + (revealed ? 1 : 0)) / questions.length) * 100
      : 0

  const scoreSummary = useMemo(() => {
    const correct = answers.filter((answer) => answer.correct).length
    return {
      correct,
      percent: answers.length ? Math.round((correct / answers.length) * 100) : 0,
      total: answers.length,
    }
  }, [answers])

  function startQuiz() {
    const pool = shuffleQuestions(questionsForDomain(domainFilter))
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
    setAnswers((previous) => [...previous, { correct, selectedIndex }])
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

  if (phase === 'setup') {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <h1 className="mb-2 text-2xl font-semibold text-navy">Quizzes</h1>
        <p className="mb-6 text-navy/80">
          {TOTAL_MCQ_COUNT} questions organized by exam domain. Optional guidance is available
          before you submit each answer.
        </p>

        <Card>
          <CardHeader>
            <CardTitle>Exam domain</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <button
                className={cn(
                  'rounded-md border px-4 py-3 text-left text-sm transition-colors',
                  domainFilter === 'all'
                    ? 'border-teal bg-teal/10 font-medium'
                    : 'border-teal/20 hover:bg-aqua/30',
                )}
                type="button"
                onClick={() => setDomainFilter('all')}
              >
                All domains ({questionsForDomain('all').length} questions)
              </button>
              {EXAM_DOMAINS.map((domain) => (
                <button
                  key={domain.id}
                  className={cn(
                    'rounded-md border px-4 py-3 text-left text-sm transition-colors',
                    domainFilter === domain.id
                      ? 'border-teal bg-teal/10 font-medium'
                      : 'border-teal/20 hover:bg-aqua/30',
                  )}
                  type="button"
                  onClick={() => setDomainFilter(domain.id)}
                >
                  {domain.label} ({questionsForDomain(domain.id).length}) ·{' '}
                  {domain.weightPercent}%
                </button>
              ))}
            </div>
            <Button className="w-full" type="button" onClick={startQuiz}>
              Start quiz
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
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <Card>
          <CardHeader>
            <CardTitle>Final score</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-lg bg-aqua/40 px-6 py-8 text-center">
              <p className="text-4xl font-semibold text-teal">{scoreSummary.percent}%</p>
              <p className="mt-2 text-navy">
                {scoreSummary.correct} of {scoreSummary.total} correct
              </p>
            </div>

            <div className="max-h-96 space-y-3 overflow-y-auto">
              {questions.map((question, index) => {
                const answer = answers[index]
                const isCorrect = answer?.correct
                return (
                  <div
                    key={question.id}
                    className="rounded-md border border-teal/15 px-4 py-3 text-sm"
                  >
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <p className="font-medium">{question.question}</p>
                      <Badge variant={isCorrect ? 'success' : 'wrong'}>
                        {isCorrect ? 'Correct' : 'Incorrect'}
                      </Badge>
                    </div>
                    {!isCorrect ? (
                      <p className="text-navy/70">
                        Correct: {question.options[question.correctIndex]}
                      </p>
                    ) : null}
                  </div>
                )
              })}
            </div>

            <div className="flex flex-wrap gap-3">
              <Button type="button" onClick={startQuiz}>
                Retake same domain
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

  const resource = practiceResourceById[currentQuestion.resourceId]

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <div className="mb-4 flex items-center justify-between gap-4 text-sm text-navy/70">
        <span>
          Question {currentIndex + 1} of {questions.length}
        </span>
        <Badge variant="outline">
          {domainFilter === 'all'
            ? 'All domains'
            : EXAM_DOMAINS.find((domain) => domain.id === domainFilter)?.shortLabel}
        </Badge>
      </div>
      <Progress className="mb-6" value={progressValue} />

      <Card>
        <CardHeader>
          <CardTitle className="text-lg leading-snug">{currentQuestion.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {!hintVisible && !revealed ? (
            <Button
              type="button"
              variant="secondary"
              onClick={() => setHintVisible(true)}
            >
              Show guidance
            </Button>
          ) : null}

          {hintVisible && !revealed ? (
            <div className="rounded-md border border-teal/25 bg-aqua/25 p-4 text-sm leading-relaxed">
              <p className="mb-1 font-semibold text-teal">Guidance</p>
              <p className="mb-2">{currentQuestion.hint}</p>
              <p>
                <a
                  className="font-medium text-teal underline underline-offset-2"
                  href={currentQuestion.resourceUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  {resource?.label ?? 'Further reading'}
                </a>
              </p>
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
              const isCorrect = index === currentQuestion.correctIndex
              let borderClass = 'border-teal/20'
              if (revealed && isCorrect) {
                borderClass = 'border-teal bg-teal/10'
              } else if (revealed && isSelected && !isCorrect) {
                borderClass = 'border-red-300 bg-red-50'
              } else if (isSelected) {
                borderClass = 'border-teal bg-aqua/20'
              }

              return (
                <Label
                  key={option}
                  className={cn(
                    'flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors',
                    borderClass,
                    revealed ? 'cursor-default' : 'hover:bg-aqua/20',
                  )}
                >
                  <RadioGroupItem disabled={revealed} value={index.toString()} />
                  <span className="text-sm leading-relaxed">{option}</span>
                </Label>
              )
            })}
          </RadioGroup>

          {revealed ? (
            <div className="rounded-md bg-aqua/30 p-4 text-sm leading-relaxed">
              <p className="mb-1 font-semibold text-teal">Explanation</p>
              <p>{currentQuestion.explanation}</p>
            </div>
          ) : null}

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