import type { KeyboardEvent } from 'react'
import type { Category } from '../types'

interface CategoryTabsProps {
  categories: Category[]
  activeId: string
  onChange: (categoryId: string) => void
}

export function CategoryTabs({ categories, activeId, onChange }: CategoryTabsProps) {
  function handleKeyDown(event: KeyboardEvent) {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (step === 0) return
    const index = categories.findIndex((category) => category.id === activeId)
    const next = categories[(index + step + categories.length) % categories.length]
    onChange(next.id)
    document.getElementById(`tab-${next.id}`)?.focus()
  }

  return (
    <div role="tablist" aria-label="Widget categories" className="flex border-b border-slate-200">
      {categories.map(({ id, tabLabel }) => {
        const active = id === activeId
        return (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={active}
            aria-controls="widget-panel"
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(id)}
            onKeyDown={handleKeyDown}
            className={`-mb-px border-b-2 px-4 py-2 text-xs font-medium ${
              active
                ? 'border-ink text-ink'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            {tabLabel}
          </button>
        )
      })}
    </div>
  )
}
