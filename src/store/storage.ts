import type { Segment, Widget } from '../types'
import { defaultDashboard, type DashboardState } from './dashboardSlice'

// Change the version when the shape of SavedChanges changes.
const STORAGE_KEY = 'cnapp-dashboard:v4'

interface CustomWidget {
  categoryId: string
  widget: Widget
}

/**
 * Only the user's changes are saved, not the whole dashboard.
 * Edits to dashboard.json then show up for users who already have saved changes.
 */
interface SavedChanges {
  visibility: Record<string, boolean>
  customWidgets: CustomWidget[]
  /** Widgets from the JSON that the user edited. */
  editedWidgets: Widget[]
}

function isSegment(value: unknown): value is Segment {
  const segment = value as Segment | null
  return (
    typeof segment?.label === 'string' &&
    typeof segment.value === 'number' &&
    typeof segment.color === 'string'
  )
}

function isWidget(value: unknown): value is Widget {
  const widget = value as Widget | null
  if (
    typeof widget?.id !== 'string' ||
    typeof widget.name !== 'string' ||
    typeof widget.visible !== 'boolean'
  ) {
    return false
  }
  if (widget.type === 'text') return typeof widget.text === 'string'
  return (
    (widget.type === 'donut' || widget.type === 'bar') &&
    typeof widget.totalLabel === 'string' &&
    Array.isArray(widget.segments) &&
    widget.segments.every(isSegment)
  )
}

function readChanges(): SavedChanges {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
    return {
      visibility: saved?.visibility ?? {},
      customWidgets: Array.isArray(saved?.customWidgets)
        ? saved.customWidgets.filter((item: CustomWidget | null) => isWidget(item?.widget))
        : [],
      editedWidgets: Array.isArray(saved?.editedWidgets)
        ? saved.editedWidgets.filter(isWidget)
        : [],
    }
  } catch {
    // Storage is blocked or the value is corrupt: start without changes.
    return { visibility: {}, customWidgets: [], editedWidgets: [] }
  }
}

export function loadDashboard(dashboard = defaultDashboard): DashboardState {
  const { visibility, customWidgets, editedWidgets } = readChanges()

  return {
    categories: dashboard.categories.map((category) => ({
      ...category,
      widgets: [
        ...category.widgets.map((widget) => {
          const edited = editedWidgets.find((w) => w.id === widget.id)
          if (edited) return edited
          const visible = visibility[widget.id]
          return typeof visible === 'boolean' ? { ...widget, visible } : widget
        }),
        ...customWidgets
          .filter((item) => item.categoryId === category.id)
          .map((item) => ({ ...item.widget, custom: true })),
      ],
    })),
  }
}

export function saveDashboard(dashboard: DashboardState) {
  const defaults = new Map(
    defaultDashboard.categories.flatMap((c) => c.widgets.map((w) => [w.id, w.visible])),
  )
  const changes: SavedChanges = { visibility: {}, customWidgets: [], editedWidgets: [] }

  for (const category of dashboard.categories) {
    for (const widget of category.widgets) {
      if (widget.custom) {
        changes.customWidgets.push({ categoryId: category.id, widget })
      } else if (widget.edited) {
        changes.editedWidgets.push(widget)
      } else if (widget.visible !== defaults.get(widget.id)) {
        changes.visibility[widget.id] = widget.visible
      }
    }
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(changes))
  } catch {
    // Storage is full or blocked: the dashboard still works for this session.
  }
}
