import { Navigate, Route, Routes } from 'react-router-dom'

import { AppLayout } from '@/components/AppLayout'
import { getFirstSectionId } from '@/data/parseNotes'
import { ExamOverviewPage } from '@/pages/ExamOverviewPage'
import { NotesIndexPage } from '@/pages/NotesIndexPage'
import { NotesPage } from '@/pages/NotesPage'
import { QuizPage } from '@/pages/QuizPage'
import { WeightsOverviewPage } from '@/pages/WeightsOverviewPage'

export default function App() {
  const firstSection = getFirstSectionId()

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route element={<WeightsOverviewPage />} path="/" />
        <Route element={<ExamOverviewPage />} path="/exam" />
        <Route element={<NotesIndexPage />} path="/notes" />
        <Route element={<NotesPage />} path="/notes/:sectionId" />
        <Route element={<QuizPage />} path="/quiz" />
        <Route
          element={<Navigate replace to={`/notes/${firstSection}`} />}
          path="/notes-start"
        />
        <Route element={<Navigate replace to="/" />} path="*" />
      </Route>
    </Routes>
  )
}