import { Link } from 'react-router-dom'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { EXAM_DOMAINS, TOTAL_MCQ_COUNT } from '@/data/examDomains'
import { countByDomain } from '@/data/questions'
import { PRACTICE_RESOURCES } from '@/data/practiceResources'

export function WeightsOverviewPage() {
  const domainCounts = countByDomain()

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-xl bg-navy px-6 py-8 text-white">
        <h1 className="mb-3 text-3xl font-semibold tracking-tight">
          CCDV-F domain weights
        </h1>
        <p className="max-w-2xl text-aqua leading-relaxed">
          {TOTAL_MCQ_COUNT} practice questions are distributed across the eight official
          exam domains to mirror the published blueprint weightings. Use this overview to
          see where to focus before diving into the notes and quizzes.
        </p>
        <p className="mt-6 flex flex-wrap gap-2 text-sm text-aqua">
          <Link className="font-medium text-white underline" to="/exam">
            About the exam
          </Link>
          <span>·</span>
          <Link className="font-medium text-white underline" to="/notes">
            Notes
          </Link>
          <span>·</span>
          <Link className="font-medium text-white underline" to="/quiz">
            Quizzes
          </Link>
        </p>
      </div>

      <h2 className="mb-4 text-lg font-semibold text-navy">Exam domains</h2>
      <div className="mb-8 space-y-4">
        {EXAM_DOMAINS.map((domain) => {
          const mcqCount = domainCounts[domain.id] ?? domain.questionCount
          const barPercent = (domain.weightPercent / 33.1) * 100
          return (
            <Card key={domain.id}>
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <CardTitle className="text-base">{domain.label}</CardTitle>
                  <Badge variant="outline">{domain.weightPercent}%</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-navy/75">{domain.focus}</p>
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span>
                    <strong className="text-teal">{mcqCount}</strong> questions in this
                    topic
                  </span>
                  <Button asChild size="sm" variant="outline">
                    <Link to={`/quiz?domain=${domain.id}`}>Start quiz</Link>
                  </Button>
                </div>
                <Progress value={Math.min(barPercent, 100)} />
              </CardContent>
            </Card>
          )
        })}
      </div>

      <h2 className="mb-4 text-lg font-semibold text-navy">Further reading</h2>
      <ul className="mb-8 space-y-2">
        {PRACTICE_RESOURCES.map((resource) => (
          <li key={resource.id}>
            <a
              className="text-sm text-teal underline underline-offset-2 hover:text-teal/80"
              href={resource.url}
              rel="noreferrer"
              target="_blank"
            >
              {resource.label}
            </a>
          </li>
        ))}
      </ul>

      <Button asChild>
        <Link to="/exam">About the exam →</Link>
      </Button>
    </div>
  )
}