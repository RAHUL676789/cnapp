import { Plus, X } from 'lucide-react'
import { useRef } from 'react'
import { createSegmentRow, type SegmentRow, type WidgetForm } from '../utils/widgetForm'

interface WidgetFormFieldsProps {
  form: WidgetForm
  error: string
  onChange: (form: WidgetForm) => void
}

const labelStyle = 'block text-xs font-medium text-slate-700'
const inputStyle =
  'w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-900'

export function WidgetFormFields({ form, error, onChange }: WidgetFormFieldsProps) {
  const addSegmentRef = useRef<HTMLButtonElement>(null)
  const { segments } = form

  function updateSegment(id: string, changes: Partial<SegmentRow>) {
    onChange({
      ...form,
      // A fixed total is out of date when a value changes.
      total: 'value' in changes ? undefined : form.total,
      segments: segments.map((row) => (row.id === id ? { ...row, ...changes } : row)),
    })
  }

  function addSegment() {
    const nextIndex = Math.max(...segments.map((row) => Number(row.id))) + 1
    onChange({
      ...form,
      total: undefined,
      segments: [...segments, createSegmentRow(nextIndex)],
    })
  }

  function removeSegment(id: string) {
    onChange({
      ...form,
      total: undefined,
      segments: segments.filter((row) => row.id !== id),
    })
    // The focused button disappears with the row.
    addSegmentRef.current?.focus()
  }

  return (
    <>
      <label className={`clear-both ${labelStyle}`}>
        Widget name
        <input
          name="name"
          autoComplete="off"
          value={form.name}
          onChange={(event) => onChange({ ...form, name: event.target.value })}
          maxLength={60}
          aria-describedby="widget-error"
          className={`mt-1 ${inputStyle}`}
        />
      </label>

      <label className={labelStyle}>
        Widget type
        <select
          name="type"
          value={form.type}
          onChange={(event) =>
            onChange({ ...form, type: event.target.value as WidgetForm['type'] })
          }
          className={`mt-1 ${inputStyle}`}
        >
          <option value="text">Text</option>
          <option value="donut">Donut chart</option>
          <option value="bar">Bar chart</option>
        </select>
      </label>

      {form.type === 'text' ? (
        <label className={labelStyle}>
          Widget text
          <textarea
            name="text"
            value={form.text}
            onChange={(event) => onChange({ ...form, text: event.target.value })}
            maxLength={300}
            rows={3}
            aria-describedby="widget-error"
            className={`mt-1 ${inputStyle}`}
          />
        </label>
      ) : (
        <div>
          <p className={labelStyle}>Segments</p>
          <ul className="my-1 space-y-2">
            {segments.map((row, index) => (
              <li key={row.id} className="flex items-center gap-2">
                <input
                  type="color"
                  name={`color-${row.id}`}
                  aria-label={`Segment ${index + 1} color`}
                  value={row.color}
                  onChange={(event) => updateSegment(row.id, { color: event.target.value })}
                  className="size-9 shrink-0 cursor-pointer rounded border border-slate-300 bg-white p-1"
                />
                <input
                  name={`label-${row.id}`}
                  autoComplete="off"
                  aria-label={`Segment ${index + 1} label`}
                  placeholder="Label"
                  value={row.label}
                  onChange={(event) => updateSegment(row.id, { label: event.target.value })}
                  maxLength={24}
                  className={inputStyle}
                />
                <div className="w-18 shrink-0 sm:w-28">
                  <input
                    name={`value-${row.id}`}
                    autoComplete="off"
                    inputMode="numeric"
                    aria-label={`Segment ${index + 1} value`}
                    placeholder="Value"
                    value={row.value}
                    onChange={(event) => updateSegment(row.id, { value: event.target.value })}
                    maxLength={9}
                    className={inputStyle}
                  />
                </div>
                {segments.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSegment(row.id)}
                    aria-label={`Remove segment ${index + 1}`}
                    data-tooltip="Remove"
                    className="shrink-0 rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  >
                    <X size={16} aria-hidden />
                  </button>
                )}
              </li>
            ))}
          </ul>
          <button
            ref={addSegmentRef}
            type="button"
            onClick={addSegment}
            className="flex items-center gap-1 rounded px-1 py-1.5 text-xs font-medium text-navy hover:underline"
          >
            <Plus size={14} aria-hidden /> Add segment
          </button>
        </div>
      )}

      <p id="widget-error" role="alert" className="text-xs text-red-700">
        {error}
      </p>
    </>
  )
}
