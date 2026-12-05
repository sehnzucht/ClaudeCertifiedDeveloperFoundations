import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Outlet } from 'react-router-dom'

import { AppSidebar } from '@/components/AppSidebar'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-svh bg-surface">
      <div
        className={cn(
          'z-40 w-72 shrink-0 transform transition-transform',
          'fixed inset-y-0 left-0 lg:sticky lg:top-0 lg:h-svh lg:self-start',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
      >
        <AppSidebar />
      </div>

      {mobileOpen ? (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-navy/50 lg:hidden"
          type="button"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      <div className="flex min-h-svh min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-teal/20 bg-white px-4 py-3 lg:hidden">
          <Button
            size="icon"
            type="button"
            variant="outline"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          <p className="text-sm font-semibold text-navy">CCDV-F Foundations</p>
        </header>

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}