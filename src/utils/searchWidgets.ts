import type { Category, Widget } from '../types'

function searchableText(category: Category, widget: Widget) {
  const content =
    widget.type === 'text' ? [widget.text] : widget.segments.map((segment) => segment.label)
  return [category.name, category.tabLabel, widget.name, ...content].join('\n').toLowerCase()
}

/** Returns the categories that have matching widgets, with only those widgets. */
export function searchWidgets(categories: Category[], query: string): Category[] {
  const term = query.trim().toLowerCase()
  return categories
    .map((category) => ({
      ...category,
      widgets: category.widgets.filter((w) => searchableText(category, w).includes(term)),
    }))
    .filter((category) => category.widgets.length > 0)
}
