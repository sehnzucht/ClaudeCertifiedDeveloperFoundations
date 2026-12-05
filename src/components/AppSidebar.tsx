import { BookOpen, FileText, GraduationCap, Scale } from 'lucide-react'
import { NavLink } from 'react-router-dom'

import { BrandLogo } from '@/components/BrandLogo'

import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { noteSections } from '@/data/parseNotes'
import { cn } from '@/lib/utils'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'block rounded-md px-3 py-2 text-sm transition-colors',
    isActive
      ? 'bg-teal text-white'
      : 'text-aqua hover:bg-navy-muted/60 hover:text-white',
  )

const mainNav = [
  { icon: Scale, label: 'Domain weights', to: '/' },
  { icon: GraduationCap, label: 'About the exam', to: '/exam' },
  { icon: FileText, label: 'Notes', to: '/notes' },
  { icon: BookOpen, label: 'Quizzes', to: '/quiz' },
]

export function AppSidebar() {
  return (
    <aside className="flex h-svh w-full flex-col bg-navy text-aqua">
      <div className="border-b border-teal/30 px-4 py-5">
        <div className="flex items-center gap-2 text-white">
          <BrandLogo size={28} />
          <div>
            <p className="text-sm font-semibold leading-tight">CCDV-F Foundations</p>
            <p className="text-xs text-aqua/80">Study guide</p>
          </div>
        </div>
      </div>

      <ScrollArea className="min-h-0 flex-1 px-3 py-4">
        <nav className="mb-4 space-y-1">
          {mainNav.map((item) => (
            <NavLink key={item.to} className={navLinkClass} to={item.to}>
              <span className="flex items-center gap-2">
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </span>
            </NavLink>
          ))}
        </nav>

        <Separator className="my-4 bg-teal/30" />

        <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-aqua/70">
          Note sections
        </p>
        <nav className="space-y-1">
          {noteSections.map((section) => (
            <NavLink
              key={section.id}
              className={navLinkClass}
              to={`/notes/${section.id}`}
            >
              <span className="line-clamp-2">{section.title}</span>
            </NavLink>
          ))}
        </nav>
      </ScrollArea>
    </aside>
  )
}