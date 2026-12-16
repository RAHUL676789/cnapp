import { useAppSelector } from '../store/store'
import { searchWidgets } from '../utils/searchWidgets'
import { NoResultsIllustration } from './NoResultsIllustration'
import { WidgetCard } from './WidgetCard'
import { WidgetGrid } from './WidgetGrid'

interface SearchResultsProps {
  query: string
  onClear: () => void
}

/** Searches every widget, including the ones that are not on the dashboard. */
export function SearchResults({ query, onClear }: SearchResultsProps) {
  const categories = useAppSelector((state) => state.dashboard.categories)
  const results = searchWidgets(categories, query)
  const count = results.reduce((total, category) => total + category.widgets.length, 0)
  const isEmpty = count === 0

  return (
    <div className={isEmpty ? 'px-4 py-12 text-center sm:py-20' : undefined}>
      {isEmpty && <NoResultsIllustration />}

      <output
        className={`block break-words ${
          isEmpty ? 'mt-6 text-base font-semibold' : 'mb-4 text-sm text-slate-600'
        }`}
      >
        {isEmpty
          ? `No widgets match "${query.trim()}".`
          : `${count} ${count === 1 ? 'widget matches' : 'widgets match'} "${query.trim()}".`}
      </output>

      {isEmpty && (
        <>
          <p className="mt-1 text-sm text-slate-600">
            Try a widget name, a category or a chart label.
          </p>
          <button
            type="button"
            onClick={onClear}
            className="mt-5 rounded-md bg-ink px-5 py-2 text-sm font-medium text-white hover:bg-navy"
          >
            Clear search
          </button>
        </>
      )}

      {results.map((category) => (
        <WidgetGrid key={category.id} title={category.name}>
          {category.widgets.map((widget) => (
            <WidgetCard key={widget.id} widget={widget} />
          ))}
        </WidgetGrid>
      ))}
    </div>
  )
}
