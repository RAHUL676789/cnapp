import { Pencil, Plus, X } from 'lucide-react'
import { useState } from 'react'
import { widgetVisibilityChanged } from '../store/dashboardSlice'
import { useAppDispatch } from '../store/store'
import type { Widget } from '../types'
import { EditWidgetDrawer } from './EditWidgetDrawer'
import { WidgetContent } from './WidgetContent'

interface WidgetCardProps {
  widget: Widget
  onRemove?: () => void
}

const iconButton = 'rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900'

export function WidgetCard({ widget, onRemove }: WidgetCardProps) {
  const dispatch = useAppDispatch()
  const [editing, setEditing] = useState(false)
  const { id, name, visible } = widget

  function setVisible(nextVisible: boolean) {
    dispatch(widgetVisibilityChanged({ widgetId: id, visible: nextVisible }))
  }

  return (
    <li className="flex min-h-52 flex-col rounded-xl bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-start justify-between gap-2">
        <h3 className="min-w-0 text-xs font-semibold break-words">{name}</h3>
        <div className="-m-1 flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setEditing(true)}
            aria-label={`Edit ${name}`}
            data-tooltip="Edit"
            className={iconButton}
          >
            <Pencil size={14} aria-hidden />
          </button>
          {visible ? (
            <button
              type="button"
              onClick={() => {
                setVisible(false)
                onRemove?.()
              }}
              aria-label={`Remove ${name}`}
              data-tooltip="Remove"
              className={iconButton}
            >
              <X size={16} aria-hidden />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setVisible(true)}
              aria-label={`Add ${name} to dashboard`}
              className="flex shrink-0 items-center gap-1 rounded border border-slate-300 px-2 py-1 text-xs font-medium text-navy hover:border-navy"
            >
              <Plus size={12} aria-hidden /> Add
            </button>
          )}
        </div>
      </div>
      <WidgetContent widget={widget} />
      {editing && <EditWidgetDrawer widget={widget} onClose={() => setEditing(false)} />}
    </li>
  )
}
