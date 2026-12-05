import { Link, useParams } from 'react-router-dom'

import { MarkdownContent } from '@/components/MarkdownContent'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getNoteSection, noteSections } from '@/data/parseNotes'
import { topicById } from '@/data/topics'

export function NotesPage() {
  const { sectionId = '' } = useParams()
  const section = getNoteSection(sectionId)

  if (!section) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <p className="mb-4 text-navy">Section not found.</p>
        <Button asChild>
          <Link to="/">Back to overview</Link>
        </Button>
      </div>
    )
  }

  const index = noteSections.findIndex((item) => item.id === section.id)
  const previous = index > 0 ? noteSections[index - 1] : undefined
  const next = index < noteSections.length - 1 ? noteSections[index + 1] : undefined

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Badge variant="aqua">{topicById[section.topicId].shortLabel}</Badge>
      </div>
      <h1 className="mb-6 text-2xl font-semibold text-navy sm:text-3xl">
        {section.title}
      </h1>

      <MarkdownContent content={section.content} />

      <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-teal/20 pt-6">
        {previous ? (
          <Button asChild variant="outline">
            <Link to={`/notes/${previous.id}`}>← {previous.title}</Link>
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button asChild>
            <Link to={`/notes/${next.id}`}>{next.title} →</Link>
          </Button>
        ) : (
          <Button asChild>
            <Link to="/quiz">Quizzes →</Link>
          </Button>
        )}
      </div>
    </div>
  )
}