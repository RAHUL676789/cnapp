import { Trash2 } from 'lucide-react'
import { useReducer, useState } from 'react'
import {
  dashboardReducer,
  dashboardSaved,
  widgetAdded,
  widgetDeleted,
  widgetVisibilityChanged,
} from '../store/dashboardSlice'
import { useAppDispatch, useAppSelector } from '../store/store'
import { emptyWidgetForm, isWidgetFormEmpty, parseWidgetForm } from '../utils/widgetForm'
import { CategoryTabs } from './CategoryTabs'
import { Drawer } from './Drawer'
import { WidgetFormFields } from './WidgetFormFields'

interface AddWidgetDrawerProps {
  initialCategoryId: string
  onClose: () => void
}

export function AddWidgetDrawer({ initialCategoryId, onClose }: AddWidgetDrawerProps) {
  const dispatch = useAppDispatch()
  const savedDashboard = useAppSelector((state) => state.dashboard)
  // Edit a local copy with the store's own reducer. Cancel then only has to drop the copy.
  const [draft, dispatchDraft] = useReducer(dashboardReducer, savedDashboard)

  const [activeId, setActiveId] = useState(initialCategoryId)
  const [form, setForm] = useState(emptyWidgetForm)
  const [error, setError] = useState('')

  const category = draft.categories.find((c) => c.id === activeId)!

  function handleTabChange(categoryId: string) {
    setActiveId(categoryId)
    setError('')
  }

  function handleSubmit() {
    // An empty form means that the user only changed the checkboxes.
    if (isWidgetFormEmpty(form)) {
      dispatch(dashboardSaved(draft))
      onClose()
      return
    }

    const result = parseWidgetForm(form, { takenNames: category.widgets.map((w) => w.name) })
    if (result.error !== undefined) {
      setError(result.error)
      return
    }

    const newWidget = widgetAdded({
      categoryId: activeId,
      name: result.name,
      content: result.content,
    })
    dispatch(dashboardSaved(dashboardReducer(draft, newWidget)))
    onClose()
  }

  return (
    <Drawer title="Add Widget" submitLabel="Confirm" onSubmit={handleSubmit} onClose={onClose}>
      <p className="mb-3 text-sm">Personalise your dashboard by adding the following widget</p>

      <CategoryTabs categories={draft.categories} activeId={activeId} onChange={handleTabChange} />

      <div role="tabpanel" id="widget-panel" aria-labelledby={`tab-${activeId}`}>
        <ul className="space-y-2 py-4">
          {category.widgets.map((widget) => (
            <li
              key={widget.id}
              className="flex items-center gap-2 rounded-md border border-slate-200 pr-2 text-sm"
            >
              <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 px-3 py-2.5">
                <input
                  type="checkbox"
                  name={widget.id}
                  checked={widget.visible}
                  onChange={(event) =>
                    dispatchDraft(
                      widgetVisibilityChanged({
                        widgetId: widget.id,
                        visible: event.target.checked,
                      }),
                    )
                  }
                  className="size-4 shrink-0 accent-ink"
                />
                <span className="min-w-0 break-words">{widget.name}</span>
              </label>
              {widget.custom && (
                <button
                  type="button"
                  onClick={() => dispatchDraft(widgetDeleted(widget.id))}
                  aria-label={`Delete ${widget.name}`}
                  data-tooltip="Delete"
                  className="rounded p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 size={16} aria-hidden />
                </button>
              )}
            </li>
          ))}
        </ul>

        <fieldset className="space-y-3 border-t border-slate-200 pt-4">
          <legend className="float-left text-sm font-semibold">
            Create a new {category.tabLabel} widget
          </legend>
          <WidgetFormFields form={form} error={error} onChange={setForm} />
        </fieldset>
      </div>
    </Drawer>
  )
}
