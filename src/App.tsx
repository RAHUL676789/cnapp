import { useRef, useState } from 'react'
import { AddWidgetDrawer } from './components/AddWidgetDrawer'
import { CategorySection } from './components/CategorySection'
import { Header } from './components/Header'
import { SearchResults } from './components/SearchResults'
import { Toolbar } from './components/Toolbar'
import { useAppSelector } from './store/store'

export function App() {
  const categories = useAppSelector((state) => state.dashboard.categories)
  const [query, setQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)
  const [drawerCategoryId, setDrawerCategoryId] = useState<string | null>(null)

  function clearSearch() {
    setQuery('')
    searchRef.current?.focus()
  }

  return (
    <div className="min-h-screen bg-canvas text-slate-900">
      <Header query={query} searchRef={searchRef} onQueryChange={setQuery} />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-8">
        <Toolbar onAddWidget={() => setDrawerCategoryId(categories[0]?.id ?? null)} />

        {query.trim() ? (
          <SearchResults query={query} onClear={clearSearch} />
        ) : (
          categories.map((category) => (
            <CategorySection
              key={category.id}
              category={category}
              onAddWidget={() => setDrawerCategoryId(category.id)}
            />
          ))
        )}
      </main>

      {drawerCategoryId && (
        <AddWidgetDrawer
          initialCategoryId={drawerCategoryId}
          onClose={() => setDrawerCategoryId(null)}
        />
      )}
    </div>
  )
}
