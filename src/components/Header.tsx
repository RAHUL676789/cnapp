import { Bell, ChevronRight, CircleUserRound, Search } from 'lucide-react'
import type { Ref } from 'react'

interface HeaderProps {
  query: string
  searchRef: Ref<HTMLInputElement>
  onQueryChange: (query: string) => void
}

export function Header({ query, searchRef, onQueryChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-2 px-4 py-2.5 sm:flex-nowrap sm:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex shrink-0 items-center gap-1.5 text-xs text-slate-500"
        >
          Home
          <ChevronRight size={14} aria-hidden />
          <span aria-current="page" className="font-semibold text-ink">
            Dashboard V2
          </span>
        </nav>

        <label className="relative w-full sm:mx-auto sm:max-w-md">
          <span className="sr-only">Search widgets</span>
          <Search
            size={16}
            aria-hidden
            className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-500"
          />
          <input
            ref={searchRef}
            type="search"
            name="search"
            autoComplete="off"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search widgets..."
            className="w-full rounded-md border border-slate-300 bg-canvas py-2 pr-3 pl-9 text-sm placeholder:text-slate-500"
          />
        </label>

        {/* Shown for the layout only: the assignment has no notifications or accounts. */}
        <div className="hidden shrink-0 items-center gap-4 text-xs text-slate-600 sm:flex">
          <span data-tooltip="Notifications">
            <Bell size={16} aria-hidden />
          </span>
          <span className="flex items-center gap-1.5">
            <CircleUserRound size={18} aria-hidden /> Demo User
          </span>
        </div>
      </div>
    </header>
  )
}
