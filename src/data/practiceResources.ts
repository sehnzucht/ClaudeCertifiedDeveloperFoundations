export type PracticeResourceId =
  | 'pbhackz'
  | 'examtopics'
  | 'szymon'
  | 'youraidept'
  | 'artifact'
  | 'prep-course'
  | 'exam-guide'
  | 'platform-docs'

export interface PracticeResource {
  id: PracticeResourceId
  label: string
  url: string
}

export const PRACTICE_RESOURCES: PracticeResource[] = [
  {
    id: 'pbhackz',
    label: 'Interactive Foundations quiz',
    url: 'https://pbhackzccdvfpractice.pages.dev/',
  },
  {
    id: 'examtopics',
    label: 'Community Q&A archive',
    url: 'https://www.examtopics.com/exams/anthropic/ccdv-f/view/',
  },
  {
    id: 'szymon',
    label: 'Foundations question walkthrough',
    url: 'https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions',
  },
  {
    id: 'youraidept',
    label: 'Supplementary assessment',
    url: 'https://youraidept.com/network/ccdv-f-practice-exam',
  },
  {
    id: 'artifact',
    label: 'Claude learning artifact',
    url: 'https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8',
  },
  {
    id: 'prep-course',
    label: 'Anthropic Foundations prep course',
    url: 'https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations',
  },
  {
    id: 'exam-guide',
    label: 'Official exam guide (PDF)',
    url: 'https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf',
  },
  {
    id: 'platform-docs',
    label: 'Claude platform documentation',
    url: 'https://platform.claude.com/docs',
  },
]

export const practiceResourceById = Object.fromEntries(
  PRACTICE_RESOURCES.map((resource) => [resource.id, resource]),
) as Record<PracticeResourceId, PracticeResource>