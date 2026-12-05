import { Link } from 'react-router-dom'

import { MarkdownContent } from '@/components/MarkdownContent'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getFirstSectionId } from '@/data/parseNotes'
import { PRACTICE_RESOURCES } from '@/data/practiceResources'

const examOverviewMarkdown = `
# Claude Certified Developer – Foundations (CCDV-F)

The **Claude Certified Developer – Foundations** certificate validates that you can integrate Claude responsibly: API patterns, prompting, tools and MCP, model choice, deployment, evals, and security boundaries.

## Exam format

- **Scenario-based multiple-choice questions** are described in the official exam guide.
- Objectives include model versioning, configuration, security boundaries, and least privilege.
- Hands-on judgment matters: choose platforms, fixes, and controls that match the scenario.

## Blueprint timing

- Anthropic may publish updated exam guides; use the blueprint that matches your scheduled exam date.
- Domain weights include **Applications and Integration (33.1%)**, **Model Selection and Optimization (16.8%)**, and six additional domains.

## Seven-phase application lifecycle

1. **Requirements** — functional behavior and infrastructure constraints  
2. **Design** — platform, model, trust boundaries  
3. **Build** — agent, tools, prompts  
4. **Test** — evals and unit/integration/end-to-end checks  
5. **Deploy** — pin versions; gate on evals  
6. **Operate** — monitor cost, latency, errors; guardrails  
7. **Iterate** — production learnings update requirements  

**Gates** block moving forward without checks (residency confirmed before build, eval baseline before promotion, and similar).

## What to master

- Choose sync vs streaming vs batches for a business scenario  
- Pin models and platforms for regulated customers  
- Preserve tool-use and thinking blocks correctly  
- Treat untrusted content as data, not instructions  
- Define measurable eval criteria and calibrate judges  

Work through the **notes**, then use the **quizzes** to rehearse by domain.
`

export function ExamOverviewPage() {
  const firstNote = getFirstSectionId()

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-semibold text-navy sm:text-3xl">
        About the exam
      </h1>

      <MarkdownContent content={examOverviewMarkdown.trim()} />

      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="text-base">Official resources</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            {PRACTICE_RESOURCES.map((resource) => (
              <li key={resource.id}>
                <a
                  className="text-teal underline underline-offset-2"
                  href={resource.url}
                  rel="noreferrer"
                  target="_blank"
                >
                  {resource.label}
                </a>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild variant="outline">
          <Link to="/">Domain weights</Link>
        </Button>
        <Button asChild>
          <Link to={`/notes/${firstNote}`}>Open notes</Link>
        </Button>
      </div>
    </div>
  )
}