import { Plus } from 'lucide-react'
import { useRef } from 'react'
import type { Category } from '../types'
import { WidgetCard } from './WidgetCard'
import { WidgetGrid } from './WidgetGrid'

interface CategorySectionProps {
  category: Category
  onAddWidget: () => void
}

export function CategorySection({ category, onAddWidget }: CategorySectionProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  return (
    <WidgetGrid title={category.name} headingRef={headingRef}>
      {category.widgets
        .filter((widget) => widget.visible)
        .map((widget) => (
          <WidgetCard
            key={widget.id}
            widget={widget}
            // The focused button disappears with the card, so move the focus to the heading.
            onRemove={() => headingRef.current?.focus()}
          />
        ))}

      <li className="flex min-h-52 items-center justify-center rounded-xl bg-white/60">
        <button
          type="button"
          onClick={onAddWidget}
          aria-label={`Add widget to ${category.name}`}
          className="flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-600 hover:border-slate-400 hover:text-slate-900"
        >
          <Plus size={14} aria-hidden /> Add Widget
        </button>
      </li>
    </WidgetGrid>
  )
}
