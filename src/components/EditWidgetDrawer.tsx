import { useState } from 'react'
import { widgetUpdated } from '../store/dashboardSlice'
import { useAppDispatch, useAppSelector } from '../store/store'
import type { Widget } from '../types'
import { parseWidgetForm, toWidgetForm } from '../utils/widgetForm'
import { Drawer } from './Drawer'
import { WidgetFormFields } from './WidgetFormFields'

export function EditWidgetDrawer({ widget, onClose }: { widget: Widget; onClose: () => void }) {
  const dispatch = useAppDispatch()
  const categories = useAppSelector((state) => state.dashboard.categories)
  const [form, setForm] = useState(() => toWidgetForm(widget))
  const [error, setError] = useState('')

  function handleSubmit() {
    const category = categories.find((c) => c.widgets.some((w) => w.id === widget.id))
    const otherWidgets = category?.widgets.filter((w) => w.id !== widget.id) ?? []
    const result = parseWidgetForm(form, {
      takenNames: otherWidgets.map((w) => w.name),
      // A chart that has no data yet can still be renamed.
      allowNoSegments: widget.type !== 'text' && widget.segments.length === 0,
    })
    if (result.error !== undefined) {
      setError(result.error)
      return
    }
    dispatch(widgetUpdated({ widgetId: widget.id, name: result.name, content: result.content }))
    onClose()
  }

  return (
    <Drawer title="Edit Widget" submitLabel="Save" onSubmit={handleSubmit} onClose={onClose}>
      <div className="space-y-3">
        <WidgetFormFields form={form} error={error} onChange={setForm} />
      </div>
    </Drawer>
  )
}
