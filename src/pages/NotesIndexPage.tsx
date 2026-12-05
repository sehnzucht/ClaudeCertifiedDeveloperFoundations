import { Link } from 'react-router-dom'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { noteSections } from '@/data/parseNotes'
import { topicById } from '@/data/topics'

export function NotesIndexPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-3 text-2xl font-semibold text-navy">Study notes</h1>
      <p className="mb-8 text-navy/80 leading-relaxed">
        Foundation topics for the CCDV-F certificate, organized for quick reference.
      </p>

      <div className="mb-6 space-y-3">
        {noteSections.map((section) => (
          <Card key={section.id}>
            <CardHeader className="pb-2">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-base">{section.title}</CardTitle>
                <Badge variant="aqua">{topicById[section.topicId].shortLabel}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Button asChild size="sm" variant="outline">
                <Link to={`/notes/${section.id}`}>Read section</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button asChild>
        <Link to="/quiz">Go to quizzes →</Link>
      </Button>
    </div>
  )
}